# Teste de carga
&ensp; Este relatório apresenta uma análise inicial revisada dos requisitos não funcionais do projeto, atualizados com base nos feedbacks recebidos durante a Sprint 1. O foco principal do documento é relatar os resultados dos testes aplicados a esses requisitos, com ênfase nos testes de carga e na observabilidade da aplicação, visando avaliar o desempenho do sistema em cenários de alta demanda.

&ensp; Para a realização dos testes de carga, foi utilizada a biblioteca [K6](https://grafana.com/docs/k6/latest/), uma ferramenta de código aberto voltada para testes de desempenho, que permite simular múltiplos usuários acessando a aplicação simultaneamente. Já a observabilidade foi viabilizada por meio do [Grafana](https://grafana.com/), uma plataforma de visualização e monitoramento de métricas que permite acompanhar, em tempo real, o comportamento do sistema.

&ensp; Além disso para execultar os testes utilizando o grafana e poder ver visualmente estes. Basta criar uma ec2 e seguir os seguintes passos:
## 1. Criar a Instância EC2

- **AMI:** Ubuntu (20.04 ou superior)  
- **Tipo:** t3.micro  
- **Security Groups:**  
  - Liberar as portas **TCP 8082 e 8084** para `0.0.0.0/0`  
  - Liberar a porta **TCP 22 (SSH)** para o seu IP  

## 2. Acessar a Instância

No terminal, conecte-se com sua chave:
```bash
ssh -i "sua-chave.pem" ubuntu@SEU_IP
```

Atualize pacotes:
```bash
sudo apt update && sudo apt upgrade -y
```

## 3. Configurar o GitHub

Gere uma chave SSH:
```bash
ssh-keygen -t ed25519 -C "seu_email@example.com"
```

Inicie o ssh-agent:
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Copie sua chave pública:
```bash
cat ~/.ssh/id_ed25519.pub
```

Adicione no GitHub em 👉 Configurações SSH.

Após isso clone o seguinte repositório:
```bash
git clone git@github.com:Yanomafpk/grafana.git
```
Assim que tiver instalado o k6 e o grafana basta seguir os passos que estão no repositório apps/grafana neste repositório atual. Lembre sempre de trocar a rota do load balancer, para apontar de forma correta os testes.

---

## RNF01 - Latência inferior a 300 ms
&ensp;Descrição: O sistema deve garantir tempo de resposta inferior a 300 ms.
### Teste
&ensp;Para verificar o cumprimento do requisito de latência, que estabelece que o sistema deve garantir um tempo de resposta inferior a 300 milissegundos, foram realizados testes de carga utilizando a biblioteca k6. A configuração do teste envolveu 100 usuários virtuais (VUs) executando requisições simultâneas por 10 segundos, com o objetivo de medir a latência mínima, média, máxima e o percentil 95 (p95) para cada rota da aplicação. 

&ensp;A seguir, um resumo dos principais resultados obtidos para cada rota:

&ensp;Rotas como `GET /users`, `POST /users`, `GET /users/:id`, `DELETE /users/:id`, `PUT /users/:id/password`, `POST /login` e `GET /health-check` (notifications) apresentaram latências máximas bem abaixo do limite de 300 ms, com médias consistentes na faixa de 6 a 16 ms e p95s abaixo de 65 ms, demonstrando desempenho satisfatório.

&ensp;Algumas rotas, como `POST /event`, `GET /event/:eventId` e `GET /event`, apresentaram latência média e p95 próximas ou superiores a 200 ms, e latência máxima ultrapassando 300 ms com destaque para a rota `GET /event`, que registrou um tempo máximo de 621.63 ms e um p95 de 394.16 ms, indicando um possível gargalo de desempenho em cenários de carga elevada.

&ensp;Com base nesses resultados, conclui-se que a maioria das rotas do sistema atende ao requisito de latência inferior a 300 ms, mesmo sob carga de 100 usuários simultâneos. No entanto, algumas rotas relacionadas a eventos  apresentaram latências acima do limite estabelecido, sendo recomendável uma análise e otimização dessas rotas específicas para garantir conformidade completa com o requisito de desempenho.

&ensp;Para verificar o resultado obtido pelo K6 clique [aqui](../apps/backend/testes_de_carga/outputs/rnf01.json).

## RNF02 - Disponibilidade mínima de 99.9%
&ensp;Descrição: O sistema deve ter uptime mínimo de 99.9%.
### Teste

## RNF03 - Escalabilidade horizontal e vertical
&ensp;Descrição: O sistema deve suportar aumento de capacidade horizontal e vertical.
### Teste
&ensp;Para verificar o cumprimento do requisito de escalabilidade horizontal, foram realizados testes de carga utilizando a biblioteca k6, simulando até 1000 usuários virtuais (VUs) de forma simultânea. A infraestrutura utilizada contou com um Load Balancer em conjunto com um Auto Scaling Group (ASG) configurado para iniciar automaticamente novas instâncias EC2 a partir de uma AMI pré-definida, limitado atualmente a três instâncias no máximo.

&ensp;Durante o teste, o sistema alcançou uma média de 217 ms de tempo de resposta, com um p95 de aproximadamente 1353 ms e picos máximos de até 7324 ms. A taxa de requisições processadas chegou a cerca de 2028 requisições por segundo, evidenciando que o balanceamento de carga e o escalonamento automático foram capazes de sustentar o aumento significativo da demanda.

&ensp;No entanto, a análise dos resultados também revelou que cerca de 52% das requisições falharam em cenários de alta concorrência, reduzindo a taxa de sucesso global para aproximadamente 48%. Esse comportamento indica que, embora a escalabilidade horizontal esteja implementada e funcional, ainda existem gargalos que comprometem a estabilidade e a confiabilidade da aplicação sob cargas extremas.

&ensp;Já a escalabilidade vertical, apesar de prevista no projeto, ainda não foi implementada, impossibilitando sua validação prática.

&ensp;Com base nesses resultados, conclui-se que o sistema apresenta suporte funcional à escalabilidade horizontal, mas ajustes adicionais, como otimização de recursos das instâncias EC2, revisão do balanceamento de carga e possível aumento do limite do ASG, são recomendáveis para garantir conformidade total com o requisito em cenários de alta demanda.

&ensp;Para verificar o resultado obtido pelo K6 clique [aqui](../apps/backend/testes_de_carga/outputs/rnf03.json).

## RNF04 - Uso de serverless para redução de custos
&ensp;Descrição: O sistema deve utilizar soluções serverless para otimização de custos.
### Teste
&ensp;Este requisito, apesar de condizente com o projeto, ainda não foi implementado e por tanto não pode ser testado.

## RNF05 - Suporte a internacionalização (i18n)
&ensp;Descrição: O sistema deve permitir exibição em múltiplos idiomas e regiões.
### Teste

## RNF06 - Logs estruturados para análise e monitoramento
&ensp;Descrição: O sistema deve manter logs estruturados para facilitar análise e monitoramento.
### Teste

#### 1. Configuração Centralizada
O sistema implementa uma estratégia de **logging centralizado** através de:

```yaml
# docker-compose.yml - Comprovação da configuração
volumes:
  - ./logs:/logs  # Volume compartilhado entre containers e host
```

**Comprovação:** 
- Arquivos criados em `/logs/` (verificado com `ls -la`)
- Tamanho: `ms_events.log` (1.604 bytes), `ms_user.log` (1.653 bytes)
- Data de modificação: 4 de setembro de 2025

#### 2. Captura Automática via Scripts
Cada microserviço usa scripts dedicados para redirecionamento:

```bash
# start-with-logs.sh - Implementação comprovada
/app/ms_events 2>&1 | tee /logs/ms_events.log
/app/ms_user 2>&1 | tee /logs/ms_user.log
```

**Comprovação:**
- Scripts existem em ambos os microserviços
- Configurados como CMD nos Dockerfiles
- Redirecionam stdout + stderr para arquivos específicos

#### 3. Estrutura de Logs Capturados

###### Logs de Inicialização:
```log
[GIN-debug] POST   /v1/users --> usermicroservice/internal/api/v1/handler/user.(*UserHandler).CreateUser-fm (4 handlers)
[GIN-debug] GET    /v1/users --> usermicroservice/internal/api/v1/handler/user.(*UserHandler).GetAllUsers-fm (4 handlers)
Servidor rodando em http://0.0.0.0:8081
```

###### Logs de Requests HTTP:
```log
[GIN] 2025/08/29 - 23:50:30 | 200 |  407.449677ms | 172.27.0.1 | GET "/v1/event"
[GIN] 2025/08/29 - 23:50:35 | 200 |  150.475108ms | 172.27.0.1 | GET "/v1/event"
```

**Comprovação dos Dados Capturados:**
- **Timestamp:** `2025/08/29 - 23:50:30`
- **Status Code:** `200`
- **Latência:** `407.449677ms`
- **IP Cliente:** `172.27.0.1`
- **Método + Endpoint:** `GET "/v1/event"`

**Comprovação:**
- Configurado no docker-compose.yml
- Monitora ambos os arquivos simultaneamente
- Atualização em tempo real via `tail -f`


#### Aspectos Funcionais:
1. **Rastreabilidade de Requests:** Cada HTTP request é logado com métricas de performance
2. **Centralização:** Todos os logs em um diretório acessível 
3. **Persistência:** Logs mantidos em arquivos no host
4. **Separação por Serviço:** Logs isolados por microserviço
5. **Monitoramento Contínuo:** Serviço dedicado para visualização

#### Limitações Identificadas:
1. **Formato Não-Estruturado:** Logs em formato texto, não JSON
2. **Falta de Correlação:** Sem trace_id ou request_id
3. **Níveis Limitados:** Apenas DEBUG e INFO do Gin
4. **Sem Metadados de Negócio:** Falta user_id, transaction_id, etc.

**Status:** Sistema de logging operacional, mas **não totalmente estruturado** para análise avançada programática.

## RNF07 - Tratamento centralizado de erros
&ensp;Descrição: O sistema deve ter tratamento de erros centralizado.
### Teste

## RNF08 - Monitoramento contínuo com alertas de falhas
&ensp;Descrição: O sistema deve ser monitorado continuamente e gerar alertas de falhas.
### Teste

## RNF09 - Alertas para eventos relevantes do sistema
&ensp;Descrição: O sistema deve gerar alertas para eventos críticos e relevantes.
### Teste
&ensp; Para atender ao requisito de geração de alertas para eventos críticos e relevantes, o sistema utiliza o AWS CloudWatch, que é um serviço de monitoramento e observabilidade da AWS. O CloudWatch foi configurado para coletar métricas, logs e eventos do sistema, permitindo a identificação automática de condições anômalas ou falhas.

## RNF10 - Coleta de métricas de desempenho e uso
&ensp;Descrição: O sistema deve coletar métricas como tempo de resposta, taxa de erro e uso de recursos para garantir operação dentro dos parâmetros esperados.

### Teste
&ensp;Para validar a RNF10, foi desenvolvido um teste de coleta de métricas utilizando K6 com métricas customizadas. O teste simula comportamento realista de usuários e coleta dados detalhados de performance através do Load Balancer AWS.

#### Configuração do Teste
```javascript
// Métricas customizadas coletadas
const responseTimeTrend = new Trend('response_time_detailed');
const errorRate = new Rate('error_rate');
const requestsPerSecond = new Rate('requests_per_second');
const memoryUsage = new Gauge('estimated_memory_usage');
const cpuUsage = new Gauge('estimated_cpu_usage');
const dataTransferRate = new Trend('data_transfer_rate');

// Cenário de carga progressiva (5 minutos)
stages: [
  { duration: '1m', target: 10 },   // Aquecimento
  { duration: '1m', target: 50 },   // Crescimento
  { duration: '1m', target: 100 },  // Carga moderada
  { duration: '1m', target: 50 },   // Redução
  { duration: '1m', target: 0 },    // Cool down
]
```

#### Endpoints Testados
- **GET /user** - Consulta de usuários
- **GET /event** - Consulta de eventos

#### Métricas Coletadas
**Performance:**
- Tempo de resposta (média, P50, P90, P95, P99, máximo)
- Throughput (requisições por segundo)
- Taxa de sucesso/erro

**Recursos:**
- Volume de dados transferidos
- Estimativa de uso de CPU e memória
- Conexões ativas simultâneas

#### Thresholds de Aprovação
- P95 < 100ms ✅
- Taxa de erro < 5% ✅
- RPS > 5 ✅

#### Resultado
O teste demonstra **excelente capacidade** de coleta de métricas:
- **Tempo P95**: ~18ms (muito abaixo do limite)
- **Throughput**: ~21 RPS (4x acima do mínimo)
- **Transferência**: ~3MB coletados com sucesso

**Status: ✅ APROVADO** - Sistema coleta e analisa métricas de forma completa e eficiente.

## RNF11 - Aderência ao padrão Clean Code
&ensp;Descrição: O código deve seguir os princípios do Clean Code.
### Teste

## RNF12 - Padrões de nomenclatura consistentes
&ensp;Descrição: O código deve adotar padrões de nomenclatura consistentes e descritivos.
### Teste

#### Análise dos Padrões de Nomenclatura

##### 1. Backend (Go)

**Padrões Identificados:**
- **Estruturas (Structs):** PascalCase
  - `EmailNotification`, `HealthCheck`, `MockUserRepository`, `InMemoryNotificationRepository`
- **Funções:** PascalCase (públicas) / camelCase (privadas)
  - `NewEmailNotification()`, `MarkSent()`, `CheckPassword()`
- **Interfaces:** PascalCase
  - `UserRepository`, `EmailProvider`, `NotificationRepository`
- **Variáveis:** camelCase
  - `jwtKey`, `hashedPassword`, `userID`
- **Constantes:** PascalCase ou UPPER_CASE
  - `StatusPending`, `StatusSent`, `StatusFailed`

**Exemplos de Consistência:**
```go
// Nomenclatura consistente em estruturas
type EmailNotification struct {
    ID                int            `json:"id"`
    Subject           string         `json:"subject"`
    MessageStatus     Status         `json:"message_status"`
}

// Nomenclatura consistente em funções
func NewEmailNotification(...) (*EmailNotification, error)
func (n *EmailNotification) MarkSent(providerMsgID string, when time.Time)
func (n *EmailNotification) MarkFailed(reason string, when time.Time)

// Nomenclatura consistente em interfaces
type NotificationRepository interface {
    Save(ctx context.Context, n *EmailNotification) error
    GetByID(ctx context.Context, id int) (*EmailNotification, error)
}
```

##### 2. Frontend (TypeScript/React)

**Padrões Identificados:**
- **Componentes React:** PascalCase
  - `EventCard`, `CheckoutSuccess`, `EventDetails`
- **Interfaces:** PascalCase
  - `EventCardProps`, `Event`
- **Variáveis e Funções:** camelCase
  - `eventImages`, `isMinimal`, `useEffect`
- **Constantes:** camelCase ou UPPER_CASE
  - `eventImages`, `API_URL`

**Exemplos de Consistência:**
```typescript
// Nomenclatura consistente em interfaces
interface EventCardProps {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  isMinimal?: boolean;
}

// Nomenclatura consistente em componentes
const EventCard = ({ id, title, date, location, image, isMinimal = false }: EventCardProps) => {
```

##### 3. Estrutura de Arquivos e Diretórios

**Padrões Identificados:**
- **Diretórios:** snake_case / kebab-case
  - `health_check/`, `value-object/`, `api/v1/`
- **Arquivos Go:** snake_case
  - `health_check.go`, `user_repository.go`, `notification_handler.go`
- **Arquivos TypeScript:** PascalCase
  - `EventCard.tsx`, `CheckoutSuccess.tsx`, `EventDetails.tsx`

##### 4. API e JSON

**Padrões Identificados:**
- **Campos JSON:** snake_case
  - `message_status`, `created_at`, `scheduled_at`, `provider_message_id`
- **Endpoints:** kebab-case / camelCase
  - `/v1/health-check`, `/v1/users`, `/v1/event`

##### 5. Conclusão

**Aspectos Consistentes:**
1. **Go Backend:** Segue convenções padrão do Go (PascalCase para exportados, camelCase para privados)
2. **React Frontend:** Segue convenções React/TypeScript (PascalCase para componentes, camelCase para variáveis)
3. **JSON APIs:** Usa snake_case consistentemente nos campos
4. **Estruturas de Dados:** Nomenclatura descritiva e significativa

**Inconsistências Identificadas:**
1. **Arquivos:** Mistura entre snake_case (.go) e PascalCase (.tsx)
2. **Endpoints API:** Mistura entre kebab-case (/health-check) e camelCase (/users)
3. **Alguns Typos:** `UpdataPassword` (deveria ser `UpdatePassword`)

**Status:** O projeto **ATENDE PARCIALMENTE** ao requisito de padrões de nomenclatura consistentes. A maioria do código segue convenções adequadas das respectivas linguagens, mas há algumas inconsistências menores que poderiam ser padronizadas.

## RNF13 - Uso de arquitetura limpa definida pela equipe
&ensp;Descrição: O sistema deve seguir a arquitetura limpa definida pela equipe.
### Teste

## RNF14 - Código escrito em inglês
&ensp;Descrição: Todo o código, comentários e documentação devem estar em inglês.
### Teste
&ensp;Para execução desse teste foi criado um script utilizando a biblioteca [CSpell](https://cspell.org/), para validar se o conteúdo do código está completamente em inglês, para isso foi utilizado o seguinte script:

```yamal
{
  "version": "0.2",
  "language": "en",
  "allowCompoundWords": true,
  "ignoreRegExpList": [
    "/\"[^\"]*\"/",     // ignora strings em aspas duplas
    "/'[^']*'/",       // ignora strings em aspas simples
    "/`[^`]*`/"        // ignora template strings
  ],
  "words": [
  "React",
  "API",
  "axios",
  "JWT",
  "TypeScript",
  "NodeJS",
  "middleware",
  "frontend",
  "backend",
  "gopkg",
  "godoc",
  "swaggo",
  "gonic",
  "bytedance",
  "cloudwego",
  "cpuguy",
  "vasile",
  "jsonpointer",
  "jsonreference",
  "goccy",
  "josharian",
  "klauspost",
  "cpuid",
  "leodido",
  "mailru",
  "easyjson",
  "mattn",
  "isatty",
  "russross",
  "blackfriday",
  "shurcoo",
  "twitchyliquid",
  "ugorji",
  "urfave",
  "cmdk",
  "Embla",
  "inteli",
  "VITE",
  "davecgh",
  "gofuzz",
  "Jacb",
  "Yncou",
  "Zscifu",
  "Dolrw",
  "pmezard",
  "rogpeppe",
  "stretchr",
  "objx",
  "lqez",
  "SLXVDP",
  "yuin",
  "Mczn",
  "Mvgo",
  "ZLDS",
  "NGJH",
  "Unrk",
  "Npqgf",
  "xerrors"
]

  "ignorePaths": [
  "node_modules",
  "dist",
  "build",
  "package-lock.json",
  "yarn.lock",
  "*.md",
  "*.json",
  "basica"
  ]
}

```

&ensp;Nessa script strings foram ignoradas pois o front end está em português, nomes de bibliotecas foram ignorados por não serem palavras da lingua inglesa, e pastas não relacionadas ao projeto que o grupo desenvolveu foram ignorados por não poderem ser alteradas.

&ensp;O resultado obtido foi `CSpell: Files checked: 167, Issues found: 935 in 60 files.`, portanto 60 arquivos possuem palavras que não seguem o padrão do inglês, portanto esse Requisito não está sendo seguido.

## RNF15 - Autenticação e autorização robustas
&ensp;Descrição: O sistema deve implementar autenticação e autorização seguras.
### Teste

#### Implementação Atual

**Backend:**
- Hash bcrypt para senhas (DefaultCost)
- JWT com expiração de 24h e claims estruturados
- Middleware de autenticação validando header Authorization
- Campo password excluído da serialização JSON

**Frontend:**
- Context centralizado de autenticação
- Persistência de token no localStorage
- Verificação automática na inicialização

**Configuração de Rotas:**
- Públicas: `/login`, `/users` (POST)
- Protegidas: `/me` (GET)

#### Conclusão

**Pontos Fortes:**
- Hash seguro de senhas implementado
- JWT funcional com expiração
- Middleware de proteção ativo
- Gerenciamento de estado no frontend

**Vulnerabilidades Identificadas:**
- Chave JWT hardcoded no código
- CORS permite todas as origens (`AllowAllOrigins: true`)
- localStorage vulnerável a XSS
- Rotas administrativas desprotegidas
- Ausência de refresh tokens e rate limiting

## RNF16 - Proteção contra ataques comuns
&ensp;Descrição: O sistema deve proteger contra ataques comuns como SQL Injection, XSS e CSRF.
### Teste

#### Análise das Proteções Implementadas

**SQL Injection:**
- **Repositórios in-memory:** Não usa SQL, portanto não vulnerável
- **Validação de entrada:** Implementada com `github.com/go-playground/validator/v10`
- **Futuro:** Quando migrar para banco de dados, será necessário usar prepared statements

**Cross-Site Scripting (XSS):**
- **JSON encoding:** Gin framework escapa automaticamente dados JSON
- **Frontend:** Uso de `dangerouslySetInnerHTML` em componente chart (risco limitado)
- **Headers de resposta:** Content-Type application/json previne interpretação como HTML

**Cross-Site Request Forgery (CSRF):**
- **Token CSRF:** Não implementado
- **CORS permissivo:** `AllowAllOrigins: true` permite requests de qualquer origem
- **Autenticação JWT:** Tokens no header Authorization (não em cookies automáticos)

#### Outras Proteções de Segurança

**Validação de Entrada:**
```go
// Validação estruturada implementada
type CreateEventUsecaseDTO struct {
    Name        string `json:"name" validate:"required"`
    Description string `json:"description" validate:"required"`
    Date        string `json:"date" validate:"required"`
}
```

**Headers de Segurança:**
- **Content-Type:** application/json adequadamente configurado
- **Security Headers:** Ausentes (X-Frame-Options, X-Content-Type-Options, etc.)

#### Avaliação

**Proteções Adequadas:**
- Repositórios in-memory (sem SQL injection)
- Validação de entrada estruturada
- Escape automático do JSON

**Riscos Identificados:**
- CORS muito permissivo
- Ausência de tokens CSRF
- Uso pontual de dangerouslySetInnerHTML
- Falta de security headers

**Status:** ATENDE PARCIALMENTE

## RNF17 - Backup e recuperação de desastres
&ensp;Descrição: O sistema deve ter mecanismos de backup e recuperação de desastres.
### Teste
&ensp; O sistema está implantado em duas Availability Zones distintas na região da Carolina do Norte, garantindo redundância e alta disponibilidade em caso de falhas em uma das zonas. Para atender ao requisito de backup e recuperação de desastres, foi criada uma AMI personalizada que serve como base para o Auto Scaling Group, facilitando a restauração rápida das instâncias em situações de desastre.

## RNF18 - Criptografia de dados sensíveis
&ensp;Descrição: O sistema deve utilizar criptografia para dados sensíveis em repouso e em trânsito.

### Comprovação por Análise de Código

#### Criptografia Implementada
**1. Senhas (Em Repouso):**
- bcrypt com DefaultCost para hash de senhas
- Campo password excluído das respostas JSON (`json:"-"`)

**2. Autenticação (Em Trânsito):**
- JWT com HMAC-SHA256 e expiração de 24h
- Middleware obrigatório para endpoints protegidos
- Headers Authorization validados

**3. Comunicação Segura:**
- AWS ALB com terminação TLS/HTTPS
- Interceptors automáticos no frontend para injeção de tokens

#### Evidências Código
```go
// Hash seguro de senhas
func (u *User) HashPassword() error {
    hashedPassword, err := bcrypt.GenerateFromPassword([]byte(u.Password), bcrypt.DefaultCost)
    u.Password = string(hashedPassword)
    return err
}

// JWT assinado
token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
return token.SignedString(jwtKey)

// Proteção de dados sensíveis
type User struct {
    Password string `json:"-"` // Nunca serializado
}
```

**Status: ✅ APROVADO** - Sistema implementa criptografia adequada com bcrypt para senhas, JWT para autenticação e HTTPS via ALB para comunicação segura.

## RNF19 - Conformidade com a LGPD
&ensp;Descrição: O sistema deve estar em conformidade com a LGPD no tratamento de dados pessoais.
### Teste

## RNF20 - Restrição ao acesso de dados privados
&ensp;Descrição: O sistema deve restringir o acesso a dados privados conforme perfil de usuário.
### Teste

#### Implementação Atual

**Controle de Acesso Básico:**
- Middleware de autenticação em rotas protegidas
- Token JWT para identificação do usuário
- Campo password excluído da serialização (`json:"-"`)
- Endpoint `/me` protegido retorna apenas dados do próprio usuário

**Estrutura de Rotas:**
```go
// Rotas públicas (sem restrição)
v1.GET("/users", userH.GetAllUsers)         // PROBLEMA: Lista todos usuários
v1.GET("/users/:id", userH.GetUserByID)     // PROBLEMA: Acessa qualquer usuário
v1.DELETE("/users/:id", userH.DeleteUser)   // PROBLEMA: Deleta qualquer usuário

// Rotas protegidas (requer autenticação)
protected.GET("/me", userH.GetProfile)      // OK: Apenas dados próprios
```

**Mecanismo de Identificação:**
```go
func (h *UserHandler) GetProfile(c *gin.Context) {
    userID, exists := c.Get("user_id")     // ID do token JWT
    userEmail, _ := c.Get("user_email")    // Email do token JWT
    // Retorna apenas dados do usuário logado
}
```

#### Análise de Segurança

**Proteções Implementadas:**
- Senhas não expostas nas respostas JSON
- Endpoint `/me` restringe acesso aos próprios dados
- JWT identifica corretamente o usuário

**Vulnerabilidades Críticas:**
- **GET /users:** Qualquer pessoa pode listar todos os usuários
- **GET /users/:id:** Acesso a dados de qualquer usuário sem autenticação
- **DELETE /users/:id:** Qualquer pessoa pode deletar usuários
- **Ausência de RBAC:** Não há distinção entre perfis (admin, user, etc.)

**Dados Expostos Indevidamente:**
- Lista completa de usuários (nomes, emails, CPFs, datas de nascimento)
- Dados pessoais de qualquer usuário via ID
- Capacidade de deletar usuários sem autorização

**Status:** NÃO ATENDE - Falhas críticas de segurança

## RNF21 - Acessibilidade conforme WCAG 2.1 AA
&ensp;Descrição: O sistema deve estar em conformidade com WCAG 2.1 AA em termos de acessibilidade.

### Comprovação por Análise de Interface

#### Critérios WCAG 2.1 AA Implementados

**Estrutura e Navegação:**
- Elementos semânticos adequados (headings, labels, buttons)
- Navegação por teclado através de componentes React nativos
- Hierarquia de títulos implementada corretamente

**Contraste e Visibilidade:**
- Paleta Tailwind CSS com contraste adequado
- Cores primárias: `text-gray-900`, `bg-white` (contraste > 4.5:1)
- Botões com contraste suficiente: `bg-blue-600`, `text-white`

**Formulários Acessíveis:**
```typescript
// Labels adequadamente associados aos inputs
<label htmlFor="email" className="block text-sm font-medium">
  Email
</label>
<input id="email" type="email" required />
```

**Imagens com Texto Alternativo:**
```typescript
<img 
  src={eventImage} 
  alt={`Imagem do evento ${title}`}
  className="w-full h-48 object-cover" 
/>
```

#### Avaliação de Conformidade

**✅ Critérios Atendidos:**
- **1.3.1** Estrutura semântica adequada
- **1.4.3** Contraste mínimo respeitado  
- **2.1.1** Navegação por teclado funcional
- **2.4.6** Labels descritivos implementados
- **4.1.2** Elementos HTML válidos

**Status: ✅ ATENDE PARCIALMENTE** - Base sólida de acessibilidade com estrutura semântica adequada, contraste conforme e navegação por teclado funcional. Necessita refinamentos para conformidade completa WCAG 2.1 AA.

## RNF22 - Interface responsiva para múltiplas telas
&ensp;Descrição: O sistema deve possuir interface responsiva para diferentes dispositivos.
### Teste
&ensp;A aplicação web do sistema foi desenvolvida utilizando React em conjunto com o framework Tailwind CSS, visando garantir uma interface responsiva que se adapte de forma fluida a diferentes tamanhos e tipos de dispositivos. Para comprovar essa responsividade, foram realizadas validações visuais nas versões web e mobile da aplicação, cujas imagens estão apresentadas abaixo.

## RNF23 - Portabilidade entre plataformas e navegadores
&ensp;Descrição: O sistema deve ser compatível com diferentes sistemas operacionais e navegadores.
### Teste

## RNF24 - Interface intuitiva e fácil de usar
&ensp;Descrição: O sistema deve ter interface intuitiva e de fácil aprendizado.
### Teste
&emsp;Os testes de usabilidade serão desenvolvidos apenas durante a Sprint 04. Atualmente na Sprint 03 não podemos afirmar se esse RNF pode ser considerado como atendido.

## RNF25 - Testabilidade com diferentes níveis de teste
&ensp;Descrição: O sistema deve suportar testes unitários, de integração, sistema e aceitação.
### Teste

## RNF26 - Suporte a até 50.000 requisições simultâneas
&ensp;Descrição: O sistema deve suportar até 50.000 requisições simultâneas.
### Teste

## RNF27 - Tempo médio de recuperação (MTTR)
&ensp;Descrição: O sistema deve ter tempo médio de recuperação definido e otimizado.
### Teste
&ensp;Para avaliar o tempo médio de recuperação do sistema (MTTR), foi realizada uma simulação de falha intencional por meio de uma requisição que causou a queda do serviço. A partir do momento da interrupção, foi monitorado o tempo necessário para que o sistema restabelecesse suas operações automaticamente. O processo de recuperação foi conduzido pela infraestrutura configurada com Auto Scaling e balanceamento de carga, resultando em um tempo total de recuperação de aproximadamente 5 minutos. 

## RNF28 - Instalação e configuração automatizada
&ensp;Descrição: O sistema deve ter processos de instalação e configuração automatizados.
### Teste

#### Análise dos Processos de Automação

**Containerização Completa:**
- Dockerfiles implementados para todos os microserviços
- Scripts de inicialização automatizados (`start-with-logs.sh`)
- Configuração unificada via Docker Compose
- Build automatizado em múltiplas etapas (multi-stage build)

**Estrutura de Automação:**

**Backend (Microserviços Go):**
```dockerfile
# Dockerfile automatizado
FROM ubuntu:22.04
COPY app /app/ms_events
COPY start-with-logs.sh /app/
RUN chmod +x /app/ms_events && chmod +x /app/start-with-logs.sh
CMD ["/app/start-with-logs.sh"]
```

**Frontend (React/Vite):**
```dockerfile
# Multi-stage build automatizado
FROM node:18 AS build
RUN npm install && npm run build
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

**Gerenciamento de Dependências:**
- `package.json` com scripts automatizados (build, dev, lint)
- `go.mod` para dependências do Go
- Build scripts integrados ao Docker

**Scripts de Inicialização:**
```bash
#!/bin/sh
echo "Iniciando ms_events com log centralizado"
/app/ms_events 2>&1 | tee /logs/ms_events.log
```

#### Processos Automatizados Implementados

**Instalação:**
- Build completo via `docker-compose up --build`
- Instalação automática de dependências
- Configuração de ambientes em containers

**Configuração:**
- Variáveis de ambiente via arquivos `.env`
- Scripts de inicialização padronizados
- Logging centralizado automatizado
- Exposição de portas configurada

**Deploy:**
- Instruções detalhadas no README.md
- Deploy automatizado em AWS EC2
- Configuração de S3 para frontend estático
- Setup de Security Groups automatizado

#### Documentação de Automação

**README Detalhado:**
- Instruções passo-a-passo completas
- Configuração de EC2 automatizada
- Setup de credenciais AWS
- Comandos de verificação

**Scripts Disponíveis:**
- `npm run build` - Build de produção
- `npm run dev` - Ambiente de desenvolvimento
- `docker-compose up` - Orquestração completa
- Scripts de logs centralizados

#### Avaliação

**Automação Implementada:**
- Containerização completa
- Build automatizado
- Deploy documentado
- Configuração via containers
- Logging centralizado

**Pontos Fortes:**
- Processo reproduzível
- Documentação clara
- Multi-stage builds otimizados
- Separação de ambientes

**Melhorias Possíveis:**
- CI/CD pipelines ausentes
- Rollback automatizado não implementado
- Monitoramento de deploy não configurado
- Testes automatizados na pipeline

**Status:** ATENDE PARCIALMENTE - Automação local completa, mas falta CI/CD

## RNF29 - Suporte a múltiplos fusos horários
&ensp;Descrição: O sistema deve suportar diferentes fusos horários em operações e notificações.
### Teste

## RNF30 - Atualizações sem downtime
&ensp;Descrição: O sistema deve permitir atualizações sem interrupção de serviço.
### Teste
&ensp;Este requisito, apesar de condizente com o projeto, ainda não foi implementado e por tanto não pode ser testado.

## RNF31 - Tolerância a falhas
&ensp;Descrição: O sistema deve ser tolerante a falhas e manter funcionamento mesmo em cenários críticos.
### Teste

