# Arquitetura Inicial

**Descrição:**  
O objetivo deste artefato é detalhar a arquitetura da solução proposta, descrevendo os componentes, tecnologias, fluxos e justificativas para decisões arquiteturais adotadas.

**Relatório com os seguintes itens a serem entregues:**  
(a) Diagrama de implantação do sistema.<br/>
(b) Descrição de cada nó, de cada componente de software, e como eles se conectam.  <br/>
(c) Justificativa para a escolha da arquitetura e tecnologias, como o uso de microserviços.  <br/>
(d) Plano de deploy detalhado com recursos da AWS.

---

## (a) Diagrama de implantação do sistema

![Diagrama de Implantação UML](assets/implatacao_uml.png)

---

## (b) Descrição de nós, componentes e conexões

#### Nós de Infraestrutura (UML: *node*)
- **Internet / Route 53 (DNS)**  
  Resolve o domínio público e aponta tráfego HTTP/HTTPS para a camada pública.
- **ALB – Application Load Balancer (público)**  
  Termina TLS (HTTPS), aplica regras (path/host) e encaminha o tráfego para o front-end.
- **EC2 Front-end (público)**  
  Hospeda **Web Application** (Nginx + SPA). Serve UI e pode atuar como proxy para a API.
- **API Gateway (regional)**  
  Camada de borda das APIs. Integra-se à VPC via **VPC Link** quando necessário; aplica autenticação e limites.
- **EC2 Back-end (privado)**  
  Nó de microsserviços com **Docker + Kubernetes (k3s/microk8s)**. Executa:
  - **User Service**, **Events Service**, **Tickets Service**, **Notification Service**, **Payment Service**.
  - **Ingress Controller** para rotear tráfego interno.
- **S3 (Storage)**  
  Armazena assets estáticos e uploads (ex.: comprovantes, banners).
- **DynamoDB (Bancos)**  
  Tabelas: **User**, **Events**, **Tickets** (modo On-Demand; chaves particionadas conforme acesso).
- **Mensageria**  
  **SNS (tópicos)** para fan-out de eventos.  
  **SQS (filas)**: *Notification*, *Payment*, *Order* (buffer/retentativa e desacoplamento).
- **Segurança/Operação**  
  **IAM Roles/Policies** (menor privilégio), **Security Groups**, **CloudWatch** (logs/métricas/alarms).

#### Artefatos de Software (UML: *artifact*)
- **Web Application**  
  SPA (ex.: React/Vite). Consome APIs e S3.
- **Microsserviços** (containers)
  - **User** (cadastro, autenticação, autorização/JWT).
  - **Events** (catálogo e sessões).
  - **Tickets** (estoque, reserva e emissão com locking lógico).
  - **Notification** (e-mail/SMS/push via SNS + SQS).
  - **Payment** (integração PSP/webhook; orquestração de status).
- **Infra-as-Code**  
  Templates (Terraform/CloudFormation) para VPC, ALB, EC2, API GW, S3, DynamoDB, SNS/SQS.

#### Conexões e Fluxos
- Usuário → **Route 53** → **ALB** → **EC2 Front-end** → **API Gateway** → **Microsserviços (EC2 Back-end)**.  
- **Web App** ↔ **S3** (assets e uploads com *presigned URLs*).  
- **Services** ↔ **DynamoDB** (User/Events/Tickets).  
- **Events** publica no **SNS**; **SQS Notification/Order/Payment** recebe e aciona **Notification/Payment**.  
- Observabilidade centralizada em **CloudWatch** (métricas, logs, alarms).

---

## (c) Justificativa de arquitetura e tecnologias

**Contexto do problema.** Estamos desenvolvendo **uma nova aplicação para um site de venda de ingressos online**, sujeita a picos extremos e imprevisíveis de tráfego (ex.: abertura de vendas de grandes shows). O objetivo é **eliminar quedas e lentidões** durante “flash sales”, mantendo **baixa latência, alta disponibilidade, escalabilidade e elasticidade**. A arquitetura proposta privilegia **desacoplamento, autoscaling e backpressure**, garantindo continuidade do negócio mesmo sob sobrecarga, falhas parciais de provedores de pagamento e comportamento agressivo de bots.

- **Microsserviços + Containers**  
  **Motivações:** decompor por domínio (catálogo de eventos, bilheteria/estoque, pagamentos, notificações, usuários) para escalar e evoluir **independentemente**. Contêineres garantem **reprodutibilidade**, **rollback** rápido e **deploys** frequentes.  
  **Benefícios ao cenário de ingressos:**  
  - Escala sob demanda do serviço **Tickets** durante picos sem impactar **Payments** ou **Notifications**.  
  - **Isolamento de falhas**: queda do provedor de pagamento não derruba catálogo/landing.  
  - **Blue/Green/Canary** por serviço, reduzindo risco em janelas críticas.  
  **Riscos & mitigação:** complexidade operacional → **padrões** (12-Factor, health/readiness probes), **Helm/ArgoCD**, contrato de APIs versionado, **SRE** (SLIs/SLOs), **circuit breakers** e **bulkheads**.

- **Kubernetes em EC2**  
  **Motivações:** atender ao requisito de orquestração “dentro do EC2”, com trilha de evolução para alta disponibilidade. **k3s** inicialmente (simplicidade) e possibilidade de migrar para control plane HA/múltiplas AZs.  
  **Elasticidade & Resiliência:**  
  - **HPA** (Horizontal Pod Autoscaler) por serviço com métricas de CPU/RAM e **custom metrics** (RPS, latência P95, profundidade de filas SQS).  
  - **Cluster Autoscaler/ASG** para adicionar/remover nós EC2; **Warm Pools** e **Scheduled Scaling** em dias de venda anunciada.  
  - **PDBs** (PodDisruptionBudget) e **anti-affinity** por AZ para evitar *single points of failure*.  
  - **Liveness/Readiness/Startup probes**, **resource limits/requests** e **limites por namespace**.  
  - **Service Mesh** (opcional) para *mTLS*, *retries*, *timeouts* e *traffic shifting*.  

- **API Gateway + ALB (e CDN recomendada)**  
  **Papel do ALB:** terminação TLS pública e roteamento para o **front-end**.  
  **Papel do API Gateway:** autenticação/autorização (JWT), **rate limiting**, *API keys/usage plans* e integração via **VPC Link** ao cluster.  
  **Por que isso ajuda no pico:** limita e protege a borda, absorvendo *spikes* e impedindo que requisições maliciosas atinjam o core.  
  **Recomendação adicional:** **CloudFront** como CDN para cache de estáticos e páginas públicas, reduzindo pressão no ALB/EC2 e melhorando latência global; **API caching** no API Gateway para leituras quentes (ex.: vitrine de eventos).

- **DynamoDB**  
  **Motivações:** latência de milissegundos e **escala automática** para padrões “quentes” de leitura/gravação.  
  **Modelagem para bilheteria:**  
  - Partição por `EventId` e *sort key* por `TicketType#SeatId` (ou *bucketization* com sufixos aleatórios) para evitar **hot partitions**.  
  - **Conditional Writes** (`attribute_not_exists`, *optimistic locking*) para **evitar oversell**.  
  - **TransactWrite** quando necessário (atomizar reserva + débito).  
  - **TTL** para reservas temporárias; expirou → **Streams** disparam *release* do estoque.  
  - **GSIs** para consultas por usuário/ordem; **On-Demand** capacity para picos imprevisíveis.  
  **Aceleração opcional:** **DAX** para leituras microsegundo em catálogo muito acessado.

- **SNS/SQS (Event-driven)**  
  **Motivações:** desacoplar serviços e aplicar **backpressure** em picos.  
  **Padrões aplicados:**  
  - **Fan-out** via **SNS** (ex.: “pedido confirmado” → notificação, emissão, analytics).  
  - **Filas SQS** por domínio (**order**, **payment**, **notification**) com **DLQ** e *redrive*.  
  - **Idempotência** (chaves de deduplicação e *outbox pattern*) para garantir *at-least-once* sem efeitos colaterais.  
  - **Autoscaling de consumidores** por profundidade de fila/tempo de espera.

- **S3**  
  **Uso:** assets estáticos, uploads (com **presigned URLs**), *exports* e logs.  
  **Benefícios:** **custo baixo**, alta durabilidade, integração nativa com CloudFront, políticas de **bloqueio público** e **lifecycle** para otimizar custo.

- **Cache e sessão (recomendado)**  
  **ElastiCache/Redis** para:  
  - **Rate limiting**/contagem por IP/device (mitigar bots).  
  - **Sessões**/tokens de reserva com expiração curta.  
  - **Filas leves**/locks distribuídos quando aplicável.

- **Resiliência & Qualidade de serviço**  
  **Mecanismos:** *timeouts*, *retries* com *exponential backoff + jitter*, **circuit breakers**, **fallbacks** e **graceful degradation** (ex.: pausar recomendações/analytics no pico).  
  **Sagas** para orquestrar **pagamento ↔ emissão de ticket**, com compensações claras.  
  **Testes de carga** regulares (padrões de *flash crowd*) e **chaos engineering** focado em provedor de pagamentos, filas e hot partitions.

- **Segurança & Compliance (LGPD)**  
  **IAM** de menor privilégio; **WAF** (regras gerenciadas + *Bot Control*), *rate limit* e *CAPTCHA* nas rotas sensíveis; **KMS** (S3/DynamoDB); **Secrets Manager**; **CloudTrail** e **Config** para auditoria; **tokenização** de dados de pagamento; **segregação** de dados por ambiente/conta.

- **Observabilidade & Operação**  
  **OpenTelemetry** para *tracing* distribuído; **CloudWatch/X-Ray** (métricas, logs, *service maps*), *dashboards* por SLO (latência P95/P99, erros 5xx, DLQ, throttling do DynamoDB). **Alarms** acionáveis e runbooks. **Correlation IDs** em todos os serviços.

- **Custo/Operação**  
  **Serverless** (API GW, S3, DynamoDB, SNS/SQS) reduz custo ocioso; **EC2** com ASG e *scheduled scaling*. **Spot** em workloads tolerantes a interrupção; **Savings Plans/RI** para nós críticos. **Lifecycle** no S3 e **On-Demand** no DynamoDB evitam *overprovisioning*.

**Por que essa combinação atende ao objetivo:** o **desacoplamento** por eventos + **autoscaling horizontal** em serviços críticos (bilheteria/pagamentos) + **controle de borda** (rate limit, WAF, CDN) e **consistência otimista** em DynamoDB garantem **elasticidade real** em minutos, mantendo a plataforma estável e responsiva durante picos massivos — sem quedas e com proteção contra oversell e bots.

---

## (d) Plano de deploy detalhado com recursos AWS

![Diagrama AWS](assets/diagrama_aws.png)

**Estratégia geral:** *Infrastructure as Code* + pipelines CI/CD. Ambientes **dev / staging / prod** isolados por contas/OU (AWS Organizations).

**Passo a passo (alto nível):**
1. **Rede (VPC)**  
   Criar VPC com **subnets públicas** (ALB) e **privadas** (EC2 back-end, bancos). Anexar **IGW** e **NAT GW**.  
   Configurar **VPC Endpoints** (S3, DynamoDB) para tráfego privado.
2. **Segurança**  
   **Security Groups** por camada (web, api, db, workers).  
   **IAM Roles** para EC2 e serviços (S3/DynamoDB/SNS/SQS).  
   **KMS keys** para criptografia (S3/DynamoDB/Secrets).  
   **WAF** com regras gerenciadas (OWASP) em **ALB** e **API Gateway**.
3. **Armazenamento e Dados**  
   Buckets **S3** (assets, uploads, logs) com versionamento, *lifecycle* e bloqueio público.  
   Tabelas **DynamoDB**: `User`, `Events`, `Tickets` (On-Demand, GSIs conforme consultas, TTL onde aplicável).
4. **Mensageria**  
   **SNS topics** (ex.: `event-notifications`).  
   **SQS queues**: `notification`, `order`, `payment` + **DLQs** e políticas de *redrive*.
5. **Cálculo/Aplicações**  
   **EC2 Front-end**: AMI Linux, Nginx, artefatos do build da UI (deploy via CodeDeploy/GitHub Actions).  
   **EC2 Back-end**: instalar **Docker + k3s**; provisionar **Ingress Controller**; `Namespace` por domínio; aplicar **Helm Charts** dos serviços.  
   **ECR** para armazenar imagens dos microsserviços.
6. **Borda HTTP**  
   **ALB** (público) com listeners 80/443, certificados ACM, target group → EC2 Front-end.  
   **API Gateway** (REST/HTTP) com **JWT** (Cognito ou authorizer), *throttling* e **VPC Link** para **NLB/ALB privado** do k3s (ingress).
7. **DNS**  
   **Route 53**: zonas hospedadas; `app.pulsestage.com` → ALB; `api.pulsestage.com` → API Gateway *custom domain*.
8. **Observabilidade**  
   **CloudWatch Logs/Metrics/Alarms**, **X-Ray** (tracing) e **CloudTrail** (auditoria).  
   Alarmes: erro 5xx, latência P95, DLQ > 0, consumo de capacidade DynamoDB.
9. **CI/CD**  
   Pipeline (GitHub Actions/CodePipeline):  
   **Build** (lint/test/unit), imagem → **ECR**;  
   **Infra** (Terraform/CloudFormation) `plan/apply`;  
   **Deploy** (Helm/ArgoCD no k3s) com *blue/green* ou *canary*;  
   **Front**: build e upload para EC2 Front-end via CodeDeploy (zero-downtime com Nginx).
10. **Operação & Resiliência**  
    **Auto Recovery** para EC2, **backups** (S3/DB exports), *runbooks* e testes de caos de pico (fila/estoque).

**Critérios de aceite (exemplos):**
- P95 de **latência** < 300 ms em leitura de catálogo;  
- **Zero DLQ** persistente;  
- **Erro 5xx** < 0,5% na janela de abertura de vendas;  
- **RPO = 0** (DynamoDB + S3) e **RTO ≤ 15 min** (recriação dos nós).
