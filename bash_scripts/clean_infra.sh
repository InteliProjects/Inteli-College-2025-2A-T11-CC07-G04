#!/bin/bash
set -e

for item in .terraform .terraform.lock.hcl k3s.yaml terraform.tfstate terraform.tfstate.backup terraform.tfvars; do
  if [ -e "apps/infra/$item" ]; then
    rm -rf "apps/infra/$item"
  fi
done