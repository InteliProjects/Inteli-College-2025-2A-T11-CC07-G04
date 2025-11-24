#!/bin/bash
set -euo pipefail
# k3s server bootstrap (idempotent)
# - Usa IMDSv2 para ler IPs
# - Gera /etc/rancher/k3s/config.yaml com tls-san (público/privado)
# - Instala k3s server com traefik desabilitado

# IMDSv2 token (fallback para IMDSv1 se necessário)
IMDS_TOKEN=""
IMDS_TOKEN=$(curl -sS --max-time 2 -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 21600" || true)
get_meta() {
  local path="$1"
  if [ -n "$IMDS_TOKEN" ]; then
    curl -sS --max-time 2 -H "X-aws-ec2-metadata-token: $IMDS_TOKEN" "http://169.254.169.254/latest/meta-data/$path" || true
  else
    curl -sS --max-time 2 "http://169.254.169.254/latest/meta-data/$path" || true
  fi
}

# Aguarda até obter IPs para garantir SAN correto (até ~3 minutos)
PUBLIC_IP=""
PRIVATE_IP=""
for i in $(seq 1 36); do
  PUBLIC_IP=$(get_meta public-ipv4)
  PRIVATE_IP=$(get_meta local-ipv4)
  if [ -n "$PUBLIC_IP" ] && [ -n "$PRIVATE_IP" ]; then
    break
  fi
  sleep 5
done

# Prepara config persistente do k3s com tls-san
sudo mkdir -p /etc/rancher/k3s
{
  echo "write-kubeconfig-mode: \"0644\""
  echo "disable:"
  echo "  - traefik"
  echo "tls-san:"
  [ -n "$PUBLIC_IP" ] && echo "  - $PUBLIC_IP"
  [ -n "$PRIVATE_IP" ] && echo "  - $PRIVATE_IP"
  echo "  - 127.0.0.1"
  echo "  - ::1"
} | sudo tee /etc/rancher/k3s/config.yaml >/dev/null

# Instala/atualiza k3s server (usa config.yaml) 
# NOTE: taint very important to provent pods from runnign on the control plane 
if ! command -v k3s >/dev/null 2>&1; then
  curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC="server --node-taint node-role.kubernetes.io/control-plane=true:NoSchedule" sh -
else
  # Se já instalado, garanta que o serviço está ativo com a config nova
  sudo systemctl restart k3s || true
fi

# Exporta token para futuras leituras via SSH
TOKEN_FILE="/var/lib/rancher/k3s/server/node-token"
if [ -f "$TOKEN_FILE" ]; then
  echo "K3S_NODE_TOKEN=$(cat "$TOKEN_FILE")" | sudo tee /etc/profile.d/k3s_token.sh >/dev/null
fi

# Aguarda o k3s estar pronto
while ! sudo k3s kubectl get nodes > /dev/null 2>&1; do
  echo "Aguardando o cluster K3s ficar pronto..."
  sleep 10
done

# Garante que o Helm e o kubectl usem o kubeconfig correto
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml

# Instala Helm v3
if ! command -v helm > /dev/null 2>&1; then
  echo "Instalando Helm..."
  curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
  chmod 700 get_helm.sh
  ./get_helm.sh
fi

# Adiciona repositório do Prometheus e atualiza
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

# Cria o namespace para monitoramento se não existir
sudo k3s kubectl create namespace monitoring --dry-run=client -o yaml | sudo k3s kubectl apply -f -

# Prepara o arquivo de values para o Helm
cat <<EOF > /tmp/monitoring-values.yaml
${monitoring_values_yaml}
EOF

# Instala ou atualiza o kube-prometheus-stack
# O hostname do ALB é injetado aqui pelo Terraform
helm upgrade --install prometheus prometheus-community/kube-prometheus-stack \
  --namespace monitoring \
  --set grafana.ingress.hosts[0]=${alb_dns_name} \
  -f /tmp/monitoring-values.yaml
