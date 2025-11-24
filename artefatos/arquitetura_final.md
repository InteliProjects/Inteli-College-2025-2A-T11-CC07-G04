# Arquitetura Técnica Final

O objetivo deste artefato é apresentar a infraestrutura técnica da aplicação, com foco na arquitetura distribuída, conteinerização, orquestração e mecanismos de resiliência frente a falhas.

---

## 1. Diagrama de implantação e descrição dos componentes

![Arquitetura AWS](assets/main_tf_infra.png)

### Visão Geral
A solução adota uma arquitetura distribuída sobre AWS composta por:
* Uma VPC pública minimalista com duas subnets públicas (AZ1 e AZ2) para simplificar laboratório e reduzir complexidade inicial.
* Um cluster Kubernetes leve (k3s) composto por 1 nó de controle ("k3s_server") e um Auto Scaling Group (ASG) de nós workers (agents) públicos.
* Application Load Balancer (ALB) público roteando tráfego HTTP para os nós via NodePort exposto (30080) e daí para o Ingress NGINX dentro do cluster.
* Ingress Controller (ingress-nginx) que direciona requisições para três microserviços Go (Users, Events, Notifications) cada um com 3 réplicas (Deployments) para alta disponibilidade básica.
* Bucket S3 servindo o frontend estático (build React/Nginx) e bucket separado para logs do ALB.
* DynamoDB para persistência (tabelas User, Events, Tickets) fornecendo replicação multi-AZ gerenciada.
* Instância Bastion dedicada que agrega ferramentas de observabilidade e testes de carga: k6, Grafana e InfluxDB (persistência local de métricas k6) — facilita testes e tuning.
* SNS Topic + CloudWatch Alarms de CPU dos workers (limiares 25%, 50%, 70%) para notificação antecipada de saturação.

### Componentes e Justificativas Técnicas
| Componente | Origem / Arquivo | Papel | Justificativa |
|------------|------------------|-------|---------------|
| VPC, Subnets, Route Table, IGW | `apps/infra/main.tf` | Camada de rede pública simplificada | Reduz tempo de provisionamento e complexidade (laboratório / protótipo). |
| Security Group "open-all" | `main.tf` | Acesso amplo a todos os nós | Simplificação inicial; recomenda-se endurecer (restrição por portas / CIDRs) em próxima etapa. |
| ALB + Target Group + Listener | `main.tf` | Entrada HTTP única, health check central | Fornece balanceamento cross-AZ e health checking a partir do path `/events/v1/health-check` garantindo somente instâncias saudáveis no TG. |
| EC2 k3s_server | `main.tf` + `templates/user_data_server.sh.tpl` | Control plane Kubernetes (k3s) | k3s reduz footprint operacional e simplifica bootstrap em ambiente de ensino / MVP. |
| ASG Workers + Launch Template | `main.tf` + `templates/user_data_agent.sh.tpl` | Escalabilidade horizontal de execução de Pods | ASG substitui nós defeituosos automaticamente; script de user-data ingressa nó no cluster. |
| Bastion K6 / Grafana / InfluxDB | `main.tf` + `templates/user_data_bastion.sh.tpl` | Testes de carga, armazenamento de métricas e visualização | Centraliza ferramentas de performance sem poluir imagem dos serviços. |
| DynamoDB Tabelas (User, Events, Tickets) | `main.tf` | Persistência gerenciada | Durabilidade, replicação automática entre AZs e escalabilidade sob demanda (PAY_PER_REQUEST). |
| Buckets S3 (frontend & ALB logs) | `main.tf` | Frontend estático e auditoria | S3 website hosting simples + logging para análise posterior. |
| SNS Topic + CloudWatch Alarms | `main.tf` | Observabilidade / alerta de CPU | Antecipação de gargalos; base para políticas de scaling futuras. |
| Kubernetes Deployments & Services | `apps/infra/kub_manifesto.yaml` | Executam microserviços Go em réplicas | Proporcionam rolling updates e auto-recreate em falhas. |
| Ingress NGINX + Regras | `apps/infra/ingress_nginx.yaml` | Roteamento HTTP por path (`/users`, `/events`, `/notify`) | Unifica ponto de entrada interno, simplifica versionamento de APIs. |
| Docker Images Microserviços | Dockerfiles em `apps/backend/*/Dockerfile` | Empacotamento imutável | Multi-stage reduz tamanho e superfície de ataque. |
| Frontend Build & Deploy | `apps/frontend/Dockerfile` + upload via `apply_terraform.sh` | SPA distribuída via S3 | Escalabilidade, custo reduzido e simplicidade de cache/CDN futura. |
| Scripts Bash | `bash_scripts/*.sh` | Automação de IaC, build e health-check | Reduz erro humano e padroniza fluxos de provisioning e validação. |

### Fluxo de Requisição (HTTP)
1. Usuário acessa URL pública do ALB.
2. ALB faz health check no path configurado (`/events/v1/health-check`) e encaminha tráfego para instâncias (workers) saudáveis na porta NodePort 30080 (Ingress Controller).
3. Ingress NGINX roteia para o Service adequado (`usermicroservice`, `ms-events`, `ms-notifications`).
4. Service faz load balance interno (cluster IP) para Pods (réplicas) do Deployment correspondente.
5. Pod responde; resposta retorna pelo mesmo caminho inverso até o cliente.

### Considerações de Segurança e Evolução
* Security Group permissivo é aceitável apenas em ambiente de laboratório; endurecimento futuro: portas 80/443/22 restritas e NodePort interno.
* Adicionar HTTPS no ALB e WAF para proteção contra OWASP Top 10.
* Introduzir Secrets Manager / SSM Parameter Store para segredos (hoje implícito sem credenciais sensíveis em código). 
* Expandir control plane para alta disponibilidade (múltiplos servers k3s ou migração para EKS) quando maturidade exigir.

---

## 2. Arquivos de Kubernetes, contêineres Docker e relação com o diagrama

### Infraestrutura como Código (Terraform)
Arquivo principal: `apps/infra/main.tf`
* Blocos de rede (VPC, Subnets, Route Table, IGW) ↔ "Virtual Private Cloud" no diagrama.
* `aws_lb`, `aws_lb_target_group`, `aws_lb_listener` ↔ ALB público.
* `aws_instance.k3s_server` ↔ Nó de controle (k3s Server) na AZ1.
* `aws_launch_template.workers_lt` + `aws_autoscaling_group.workers_asg` ↔ Grupo escalável de workers (AZ1 e AZ2).
* `aws_instance.bastion_k6` ↔ Bastion K6 / Grafana EC2.
* `aws_dynamodb_table.*` ↔ Tabelas de dados (User, Events, Tickets) no bloco privado lógico de dados.
* `aws_s3_bucket.s3_frontend_bucket` ↔ Hosting do frontend estático.
* `aws_s3_bucket.alb_logs` ↔ Armazenamento de logs de acesso do ALB.
* `aws_sns_topic.alarms_topic` + `aws_cloudwatch_metric_alarm.*` ↔ Monitoramento e alertas de CPU.

### Templates de Bootstrap (User Data)
Diretório: `apps/infra/templates/`
* `user_data_server.sh.tpl`: Instala k3s server, gera config TLS SAN (IPs público/privado), exporta token para futuros joins.
* `user_data_agent.sh.tpl`: Instala agente k3s usando variáveis (`K3S_SERVER_URL`, `K3S_TOKEN`) injetadas no segundo `terraform apply`.
* `user_data_bastion.sh.tpl`: Provisiona k6, Grafana, InfluxDB e datasource automático (observabilidade + testes de carga).

### Manifests Kubernetes
* `kub_manifesto.yaml`: Define Deployments (cada microserviço com `replicas: 2`) e Services (porta 80 -> containerPort específico). Garante balanceamento interno e recriação automática.
* `ingress_nginx.yaml`: Paths base `/users`, `/events`, `/notify` com rewrite target permitindo encurtar URLs internas; corresponde ao Ingress Controller representado após o ALB.

### Contêineres / Dockerfiles
Localizações:
* `apps/backend/usermicroservice/Dockerfile` (porta 8081)
* `apps/backend/ms_events/Dockerfile` (porta 8082)
* `apps/backend/ms_notifications/Dockerfile` (porta 8080)
* `apps/frontend/Dockerfile` (build React + Nginx estático 8087 — posteriormente empacotado para S3, o contêiner é opcional em produção atual)

Padrões aplicados:
* Multi-stage (golang:1.23 -> ubuntu:22.04) reduzindo tamanho e removendo toolchain.
* Execução como usuário não-root (`appuser`) nos serviços Go.
* Binários construídos com `-trimpath -ldflags "-s -w"` para reduzir tamanho e remover símbolos de debug.
* Logging simples via script `start-with-logs.sh` (redirecionamento para `/logs`).

### Scripts Bash (Automação)
* `bash_scripts/apply_terraform.sh`: Dois ciclos de `terraform apply`; no segundo injeta `k3s_token` (join seguro), instala ingress-nginx via Helm, builda frontend, sincroniza com S3 e propaga URL do ALB para testes k6 e frontend.
* `bash_scripts/build_docker_images.sh`: Build e push das imagens (tag `v1`) para Docker Hub (`t11m7g4/*`), alimentando o campo `image:` dos Deployments.
* `bash_scripts/cluster_healthcheck.sh`: Inspeção do estado (`kubectl get nodes/pods/ingress`) e chamadas HTTP de health endpoints e swagger URLs — parte operacional do runbook.
* `bash_scripts/clean_infra.sh`: Limpeza local de artefatos Terraform/Kubeconfig para reset controlado.

### Relação Diagrama ↔ Artefatos
| Diagrama | Artefato(s) | Notas |
|----------|-------------|-------|
| Load Balancer Público | `aws_lb.*` + `ingress_nginx.yaml` | ALB → NodePort (30080) → Ingress Controller.
| Bastion K6 / Grafana | `aws_instance.bastion_k6`, `user_data_bastion.sh.tpl` | Geração de métricas de carga + dashboards.
| Workers Auto Scale | `aws_autoscaling_group.workers_asg` | Substituição automática de nós defeituosos.
| Tabelas DynamoDB | `aws_dynamodb_table.*` | Persistência altamente disponível (multi-AZ). |
| Buckets S3 | `aws_s3_bucket.*` | Frontend + logs ALB separados (observabilidade). |
| Alertas CloudWatch | `aws_cloudwatch_metric_alarm.*` + `aws_sns_topic.alarms_topic` | Notificações proativas de saturação. |
| Microserviços | Dockerfiles + `kub_manifesto.yaml` | Empacotamento imutável + replica sets via Deployments. |

---

## 3. Plano de Recuperação de Falhas e Estratégias de Resiliência

### Objetivos Gerais
* Manter disponibilidade dos endpoints principais mesmo durante falha de um Pod ou nó worker.
* Minimizar tempo de indisponibilidade em cenários de perda de nós ou saturação de CPU.
* Possibilitar reconstrução total da infraestrutura de forma determinística (IaC) sem perda de dados persistidos (DynamoDB / S3).

### Estratégias por Camada
1. Infraestrutura (AWS / Terraform)
	* Recriação idempotente via `apply_terraform.sh` (rede, EC2, ALB, S3, DynamoDB). 
	* ASG repõe automaticamente instâncias de workers perdidas.
	* Logs do ALB preservados em S3 para análise pós-incidente.
2. Cluster Kubernetes (k3s)
	* Recuperação de nó worker: ASG inicia nova EC2 → `user_data_agent.sh.tpl` faz join automático usando token presente em `terraform.tfvars`.
	* Perda do control plane (k3s_server): reprovisionamento via novo `terraform apply`; obter novo token e rejoin de workers. (Melhoria futura: múltiplos servers / snapshot etcd / migração para EKS.)
3. Aplicação (Microserviços)
	* Deployments com `replicas: 2` → failover imediato caso um Pod falhe.
	* Recriação automática de Pods (kubelet + ReplicaSet) em crash loops.
	* Health endpoints (`/v1/health-check`) usados pelo ALB e scripts de verificação.
4. Dados
	* DynamoDB é serviço gerenciado altamente disponível e replicado entre AZs (RPO ~0 para operações confirmadas, RTO minutos em falhas regionais). 
	* S3 armazena frontend estático (pode ser re-sync a partir de build local). 
5. Observabilidade & Alertas
	* CloudWatch Alarms de CPU sinalizam saturação precoce (25%, 50%, 70%) — base para auto-scaling futuro (atualmente apenas notificação).
	* k6 + Grafana/InfluxDB permitem testes de carga repetíveis para validar tuning pós-incidente.

### Mecanismos de Failover / Fallback
| Falha | Detecção | Ação Automática | Ação Manual / Runbook |
|-------|----------|-----------------|-----------------------|
| Pod de microserviço crash | ReplicaSet / kubelet | Reinício do contêiner | Verificar logs (`kubectl logs`) e ajustar imagem se necessário. |
| Nó worker indisponível | ALB health degrade + `kubectl get nodes` | ASG substitui instância | Monitorar join do novo nó; validar pods migrando. |
| Saturação de CPU cluster | CloudWatch Alarm | (Notificação via SNS) | Ajustar `asg_desired` (novo apply) ou otimizar código / aumentar recursos. |
| Perda do k3s_server | Falha em `kubectl` / timeouts | — | Reexecutar Terraform (gera novo server), atualizar token e rejoin (workers ao recriar). |
| ALB health check falhando | Métricas ALB / ausência de tráfego | Remove instância do TG | Inspecionar Ingress / Service / Pods; usar `cluster_healthcheck.sh`. |
| Corrupção de artefatos locais Terraform | Erros em `terraform plan` | — | Executar `clean_infra.sh` e reprovisionar. |
| Frontend desatualizado | Erro funcional / versão antiga | — | Rebuild + `aws s3 sync` via `apply_terraform.sh` ou manual. |

### Procedimentos de Recuperação (Resumido)
1. Verificação Inicial: rodar `bash_scripts/cluster_healthcheck.sh` para snapshot de estado.
2. Analisar Alarmes: checar CloudWatch (CPU, status ALB) e logs em S3 se necessário.
3. Escala Temporária: ajustar parâmetros no Terraform (instance types, limites ASG) e reaplicar.
4. Rebuild de Imagens: usar `build_docker_images.sh` para corrigir bugs e disparar novo rollout (alterar tag → atualizar manifest ou versionamento automatizado futuro).
5. Reprovisionamento Total (Disaster): `clean_infra.sh` (se apenas ambiente local corrompido) ou `apply_terraform.sh <novo-bucket>` para ambientar nova infraestrutura. Dados críticos permanecem em DynamoDB (fora do ciclo de destruição se mesma conta/região e mantidos os nomes). 

### Riscos & Mitigações Futuras
* Single Point of Failure do control plane: Adicionar k3s HA (external datastore) ou migrar para EKS.
* Segurança: Restringir SG, adicionar TLS (ACM + HTTPS no ALB), WAF, IAM roles granulares, Secrets externos.
* Auto Scaling baseado em métricas: Vincular Alarmes a policies (increase desired capacity) ou adotar Cluster Autoscaler.
* Probes adicionais: Incluir `readinessProbe`/`livenessProbe` nos Deployments para granularidade além do health check HTTP externo.
* Observabilidade ampliada: Adicionar stack de logs central (Fluent Bit + CloudWatch Logs ou Loki) e tracing distribuído (OTel / Jaeger).
