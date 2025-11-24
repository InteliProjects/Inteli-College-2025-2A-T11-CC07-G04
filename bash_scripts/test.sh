#!/bin/bash
set -e

# Get bastion IPs from terraform output
echo "Obtendo IPs das instâncias bastion..."
BASTION_K6_IPS=($(cd apps/infra && terraform output -json bastion_k6_ips | jq -r '.[]'))

if [ ${#BASTION_K6_IPS[@]} -eq 0 ]; then
    echo "Nenhum IP de bastion encontrado. Verifique o output do Terraform."
    exit 1
fi

# The test file to run
TEST_FILE="teste_rnf50k_10min.js"
LOG_FILE="k6_test_output.log"

# SSH into each bastion and run the k6 test in the background
for ip in "${BASTION_K6_IPS[@]}"; do
  echo "Iniciando teste de carga em $ip..."
  ssh -i ~/.ssh/aws-lab-key -o "StrictHostKeyChecking no" "ubuntu@$ip" "nohup run-k6.sh $TEST_FILE > ~/$LOG_FILE 2>&1 &"
done

echo "Testes de carga iniciados em todas as instâncias bastion."
echo "Aguardando a conclusão dos testes... Isso pode levar vários minutos."

# Wait for all k6 processes to finish
for ip in "${BASTION_K6_IPS[@]}"; do
  echo "Monitorando teste em $ip..."
  # Use a more specific pgrep pattern to match only the k6 executable process
  while ssh -i ~/.ssh/aws-lab-key -o "StrictHostKeyChecking no" "ubuntu@$ip" "pgrep -x 'k6' > /dev/null"; do
    sleep 60 # espera 1 min
    echo "Teste ainda em execução em $ip..."
  done
  echo "Teste concluído em $ip."
done

echo "Todos os testes foram concluídos. Copiando logs..."

# SCP logs from each bastion instance
i=1
for ip in "${BASTION_K6_IPS[@]}"; do
  TARGET_LOG_FILE="bastion-${i}.log"
  echo "Copiando log de $ip para $TARGET_LOG_FILE..."
  scp -i ~/.ssh/aws-lab-key -o "StrictHostKeyChecking no" "ubuntu@$ip:~/$LOG_FILE" "./$TARGET_LOG_FILE"
  ((i++))
done

echo "Logs copiados para o diretório raiz do repositório."
