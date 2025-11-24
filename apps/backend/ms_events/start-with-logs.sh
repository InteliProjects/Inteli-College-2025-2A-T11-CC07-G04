#!/bin/sh

# Script para iniciar ms_events e redirecionar logs
echo "Iniciando ms_events com log centralizado"

# Executa o serviço e redireciona os logs para o arquivo
/app/ms_events 2>&1 | tee /logs/ms_events.log
