#!/bin/bash
set -e

# Parâmetro nome do bucket S3
if [ -n "$1" ]; then
    echo "Parâmetro recebido: $1"
else
    echo "Digite um novo nome do bucket S3 do front."
fi

# Chave SSH
set -a
source .env
set +a
# Verificar se as credenciais funcionam
aws sts get-caller-identity
# Remover chaves SSH antigas para evitar o prompt de overwrite
rm -f ~/.ssh/aws-lab-key ~/.ssh/aws-lab-key.pub # f(force) doesnt cause error
# Criar um novo par de chaves SSH
ssh-keygen -t rsa -b 2048 -f ~/.ssh/aws-lab-key -N ""
# deletar chave antiga
aws ec2 delete-key-pair --key-name aws-lab-keypair --region us-east-1
# adicionar nova
aws ec2 import-key-pair \
  --key-name aws-lab-keypair \
  --public-key-material fileb://~/.ssh/aws-lab-key.pub \
  --region us-east-1

# Primeiro apply do terraform
cd apps/infra
terraform init

# Create terraform.tfvars with the bucket name so it persists for the second apply
echo "s3_bucket_name = \"$1\"" > terraform.tfvars

# Read monitoring-values.yaml and create a heredoc entry in terraform.tfvars
cat <<EOT >> terraform.tfvars
monitoring_values_yaml = <<EOF
$(cat monitoring-values.yaml)
EOF
EOT

terraform apply -auto-approve

# Variáveis de ambiente (duranção da sessão do terminal)
export IP_SERVER_K3S="$(terraform output -raw k3s_server_public_ip)"
export DNS_ALB="$(terraform output -raw alb_dns)"
export URL_BUCKET="$(terraform output -raw s3_website_url)"
export NAME_S3_BUCKET="$(terraform output -raw s3_frontend_bucket)"
export BASTION_K6_IPS=($(terraform output -json bastion_k6_ips | jq -r '.[]'))

# Captura o token do servidor e o anexa (>>) ao arquivo terraform.tfvars
echo "Waiting for k3s server to be ready..."
until ssh -i ~/.ssh/aws-lab-key -o "StrictHostKeyChecking no" -o "ConnectionAttempts=10" ubuntu@$IP_SERVER_K3S "sudo cat /var/lib/rancher/k3s/server/node-token" &> /dev/null
do
  echo "k3s token not available yet, retrying in 10 seconds..."
  sleep 10
done
ssh -i ~/.ssh/aws-lab-key ubuntu@$IP_SERVER_K3S "sudo cat /var/lib/rancher/k3s/server/node-token" | xargs -I {} echo "k3s_token = \"{}\"" >> terraform.tfvars

# Segundo apply (agora o bootstrap .tpl dos workers tbm tem o token)
terraform apply -auto-approve

# Copia o k3s.yaml do servidor para o diretório local (IP do server/manager do cluster)
ssh -i ~/.ssh/aws-lab-key ubuntu@$IP_SERVER_K3S "sudo cat /etc/rancher/k3s/k3s.yaml" > k3s.yaml
sed -i "s|server: https://.*:6443|server: https://$IP_SERVER_K3S:6443|g" k3s.yaml

# Pode rodar comandos kubectl localmente para gerenciar o cluster
export KUBECONFIG=./k3s.yaml

# Aguardar os nós do cluster ficarem prontos
echo "Waiting for Kubernetes nodes to be ready..."
kubectl wait --for=condition=ready node --all --timeout=300s

# envia instruções para o k3s_server (controler)
kubectl create namespace apps 
kubectl apply -f kub_manifesto.yaml -n apps # aplica as modificações

# Instale o ingress-nginx (controlador) no cluster (NodePort 30080): 
# helm usa o kubectl
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm repo update
helm install ingress-nginx ingress-nginx/ingress-nginx -n ingress-nginx --create-namespace \
  --set controller.service.type=NodePort \
  --set controller.service.nodePorts.http=30080 \
  --set controller.service.nodePorts.https=30443

# Aguardar o webhook do Ingress Controller ficar pronto
echo "Waiting for Ingress controller webhook to be ready..."
kubectl wait --namespace ingress-nginx \
  --for=condition=ready pod \
  --selector=app.kubernetes.io/component=controller \
  --timeout=120s

# Aplicar manifesto das rotas
kubectl apply -f ingress_nginx.yaml

# FRONTEND
cd ..
cd frontend

# Colocar DNS do ALB no front antes de buildar
sed -i "s|const baseUrl = \".*\";|const baseUrl = \"http://$DNS_ALB\";|" "src/utils/apiConfig.ts"
npm install
npm run build # fazer binário do front
aws s3 sync dist/ s3://$NAME_S3_BUCKET/ --delete # upload dist pro S3 e deleta o que tinha dentro do bucket

cd ..
cd ..

# Bastion K6 (testes de carga)
TESTS_DIR="apps/backend/testes_de_carga"
# Loop through all .js files in the directory and update the BASE_URL
for file in "$TESTS_DIR"/teste_rnf*.js; do
  if [ -f "$file" ]; then
    sed -i "s|const BASE_URL = .*|const BASE_URL = \"http://$DNS_ALB\";|" "$file"
  fi
done

# copie todos os testes existentes (-o trust host automatically, no prompting for confirmation)
for ip in "${BASTION_K6_IPS[@]}"; do
  echo "Copiando arquivos de teste para $ip"
  scp -i ~/.ssh/aws-lab-key -o "StrictHostKeyChecking no" apps/backend/testes_de_carga/teste_rnf*.js "ubuntu@$ip:~/"
done
