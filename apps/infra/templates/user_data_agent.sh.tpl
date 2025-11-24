#!/bin/bash
set -euo pipefail
# k3s agent bootstrap - requer variáveis K3S_TOKEN e K3S_SERVER_URL fornecidas via templatefile() no terraform
# As variáveis são injetadas pelo Terraform como literais abaixo:
K3S_SERVER_URL="${K3S_SERVER_URL}"
K3S_TOKEN="${K3S_TOKEN}"

if [ -z "$K3S_TOKEN" ] || [ -z "$K3S_SERVER_URL" ]; then
  echo "K3S_TOKEN/K3S_SERVER_URL não definidos" >&2
  exit 1
fi
curl -sfL https://get.k3s.io | K3S_URL="$K3S_SERVER_URL" K3S_TOKEN="$K3S_TOKEN" sh -s - agent

