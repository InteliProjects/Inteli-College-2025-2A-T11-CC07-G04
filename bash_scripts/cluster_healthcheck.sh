#!/bin/bash
set -e

cd apps/infra

export KUBECONFIG=./k3s.yaml
export DNS_ALB="$(terraform output -raw alb_dns)"
export URL_BUCKET="$(terraform output -raw s3_website_url)"
export BASTION_K6_IPS=($(terraform output -json bastion_k6_ips | jq -r '.[]'))

kubectl get nodes -o wide # comando para ver todos os nodes do cluster
echo # empty line
kubectl get pods -o wide --all-namespaces # comando para ver vários dados dos pods (ex. qual node estão)
echo # empty line
kubectl get ingress -n apps
echo # empty line

# ms_events – health
echo -e "\033[1m--- ms_events\033[0m"
curl -sf http://$DNS_ALB/event/v1/health-check
echo 

# ms_notifications – health
echo -e "\033[1m--- ms_notifications\033[0m"
curl -sf http://$DNS_ALB/notification/v1/health-check
echo 

# ms_user – health
echo -e "\033[1m--- ms_user\033[0m"
curl -sf http://$DNS_ALB/user/v1/health
echo 

# Abrir Swagger UI de cada microserviço no navegador padrão: (mudar para dentro de v1/ no back???)
echo "-------------------------------------------------------------"
echo "SWAGGER ms events: http://$DNS_ALB/event/v1/swagger/index.html"
echo "-------------------------------------------------------------"
echo "SWAGGER ms notification: http://$DNS_ALB/notification/v1/swagger/index.html"
echo "-------------------------------------------------------------"
echo "SWAGGER ms user: http://$DNS_ALB/user/swagger-ui/index.html"
echo "-------------------------------------------------------------"
echo "Frontend: http://$URL_BUCKET"
echo "-------------------------------------------------------------"
for ip in "${BASTION_K6_IPS[@]}"; do
  echo "Grafana do Bastion (k6 tests): http://$ip:3000"
done
echo "-------------------------------------------------------------"
echo "Grafana do Cluster (métricas de nós/pods): http://$DNS_ALB/grafana/"
echo "-------------------------------------------------------------"
