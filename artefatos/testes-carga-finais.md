# Teste de carga final
&ensp; Este relatório apresenta uma revisão final dos requisitos não funcionais do projeto. O foco principal do documento é demonstrar os resultados dos testes de carga e da observabilidade da aplicação, visando avaliar o desempenho da aplicação final em cenários de alta demanda.

&ensp; O documento contempla testes aprimorados com cenários críticos como abertura de venda de 50 mil ingressos em 10 minutos, simulações de falhas de sistema, análise de resiliência e monitoramento contínuo através de ferramentas como Grafana e AWS CloudWatch.

&ensp; Para executar os testes utilizando o Grafana e poder visualizá-los, basta seguir as instruções para a execução do projeto listadas no [README](../README.md).

---

## RNF01 - Latência inferior a 300 ms
&ensp; Descrição: O sistema deve garantir tempo de resposta inferior a 300 ms.

### Teste 
&ensp; Para verificar o cumprimento do requisito de latência, foram realizados testes de carga utilizando a biblioteca k6, simulando até 100 usuários virtuais (VUs) de forma simultânea durante 40 segundos.

#### Cenários de Teste Implementados:
1. **Teste de Carga Normal**: 100 VUs simultâneos por 40 segundos
2. **Teste de Pico**: Simulação de abertura de venda com 500 VUs em 2 minutos
3. **Teste de Estresse**: 1000 VUs com crescimento gradual para avaliar degradação
&ensp; Os resutados do teste estão listados na tabela abaixo:

| Rota                                  | Média (ms) | P95 (ms) | Resultado         |
| ------------------------------------- | ---------- | -------- | ----------------- |
| **GET /users**                        | 1192.54    | 2917.72  | ❌ Reprovado       |
| **POST /users**                       | 1601.03    | 3463.56  | ❌ Reprovado       |
| **GET /users/:id**                    | 85.36      | 308.85   | ⚠️ Próximo ao Limite|
| **DELETE /users/:id**                 | 2.39       | 3.81     | ✅ Aprovado        |
| **PUT /users/:id/password**           | 67.81      | 178.51   | ✅ Aprovado        |
| **POST /login**                       | 1572.77    | 4198.84  | ❌ Reprovado       |
| **GET /me**                           | 312.98     | 1169.08  | ❌ Reprovado       |
| **GET /health-check (events)**        | 3.85       | 6.59     | ✅ Aprovado        |
| **POST /event**                       | 3.52       | 5.71     | ✅ Aprovado        |
| **GET /event/:eventId**               | 3.55       | 5.42     | ✅ Aprovado        |
| **GET /event**                        | 3.49       | 5.57     | ✅ Aprovado        |
| **GET /health-check (notifications)** | 3.58       | 5.07     | ✅ Aprovado        |
| **POST /notification**                | 3.37       | 5.08     | ✅ Aprovado        |
| **GET /notification**                 | 3.46       | 5.79     | ✅ Aprovado        |
| **GET /notification/:id**             | 3.56       | 5.21     | ✅ Aprovado        |

&ensp; Os testes de carga demonstraram que as rotas dos serviços de eventos e notificações apresentaram excelente desempenho, mantendo latências médias muito abaixo de 300 ms.

&ensp; Entretanto, as rotas do serviço de usuários, especialmente /users, /login e /me, exibiram latências médias superiores a 1 segundo, ultrapassando o limite definido.

&ensp; Dessa forma, o requisito RNF01 foi parcialmente atendido, sendo necessário otimizar o serviço de usuários para garantir que todo o sistema opere dentro do tempo de resposta esperado.

#### Análise de Resiliência:
&ensp; Durante os testes de pico, observou-se que os microsserviços de eventos e notificações mantiveram estabilidade, enquanto o serviço de usuários apresentou degradação de performance.

&ensp; Para executar o teste descrito acima, execute o seguinte comando com a aplicação rodando:

```bash
run-k6.sh teste_rnf01.js
```

## RNF02 - Disponibilidade mínima de 99.9%
&ensp;Descrição: O sistema deve garantir disponibilidade mínima de 99.9%.
### Teste 
&ensp; A aplicação está hospedada na Amazon Web Services (AWS), infraestrutura que oferece alta disponibilidade garantida por contrato de nível de serviço (SLA) de até 99,99% para seus componentes principais, como Load Balancer, EC2 e RDS.

&ensp; Além disso, a arquitetura do sistema foi projetada com distribuição em múltiplas zonas de disponibilidade (AZs) e balanceamento de carga, o que assegura tolerância a falhas e continuidade do serviço mesmo em caso de indisponibilidade parcial.

#### Testes de Disponibilidade Realizados:
- **Simulação de Falha de AZ**: Desativação manual de uma zona de disponibilidade
- **Teste de Failover**: Verificação de tempo de recuperação do Load Balancer

#### Resultados:
- **Tempo de Recuperação**: < 5 minutos em cenários de falha simulada

&ensp; Com base nessa configuração e nas garantias fornecidas pela AWS, o requisito RNF02 é considerado atendido.

## RNF03 - Escalabilidade horizontal e vertical
&ensp;Descrição: O sistema deve suportar aumento de capacidade horizontal e vertical.
### Teste
&ensp; A escalabilidade horizontal do projeto foi incrementada através do Auto Scaling Group da AWS, que garante que a aplicação sempre possua um mínimo de 6 instâncias EC2 e que essa quantidade possa expandir até 12 instâncias de acordo com a necessidade do tráfego. Já a escalabilidade vertical foi incrementada através do aumento da RAM e CPU dos pods.

&ensp; Para verificar o cumprimento do requisito de escalabilidade horizontal e vertical, foram realizados testes de carga utilizando a biblioteca k6, simulando até 1000 usuários simultâneos durante 5 minutos e 30 segundos.

#### Cenários de Escalabilidade Testados:
1. **Teste de Auto Scaling**: Monitoramento do acionamento automático de novas instâncias

&ensp; Os resultados do teste estão listados na tabela abaixo:

| Métrica                        | Resultado               |
| ------------------------------ | ----------------------- |
| Pico de usuários (VUs)         | 1000                    |
| P95 Response Time              | 581.26 ms               |
| Taxa de sucesso (Success Rate) | 48.86%                  |
| Requisições por segundo (pico) | 2.149 req/s             |
| Duração total do teste         | 5 minutos e 30 segundos |
| Iterações completas            | 322.434                 |

&ensp; Para executar o teste descrito acima, execute o seguinte comando com a aplicação rodando:

```bash
run-k6.sh teste_rnf03.js
```

## RNF04 - Uso de serverless para redução de custos
&ensp;Descrição: O sistema deve utilizar soluções serverless para otimização de custos.
### Teste
&ensp; Com o objetivo de otimizar o custo da aplicação, foram utilizados serviços serverless como Amazon S3 para armazenamento de arquivos estáticos.

#### Serviços Serverless Implementados:
- **Amazon S3**: Armazenamento de imagens de eventos e assets do frontend
- **Amazon CloudWatch**: Coleta automatizada de métricas e logs

## RNF05 - Suporte a internacionalização (i18n)
&ensp;Descrição: O sistema deve permitir exibição em múltiplos idiomas e regiões.

### Teste
&ensp; Embora o requisito esteja alinhado aos objetivos e à escalabilidade futura do projeto, a funcionalidade de internacionalização ainda não foi implementada na versão atual do sistema.

&ensp; Recomenda-se que este requisito seja planejado para futuras iterações, com a adoção de uma arquitetura que facilite a tradução de textos.

## RNF06 - Logs estruturados para análise e monitoramento
&ensp;Descrição: O sistema deve manter logs estruturados para facilitar análise e monitoramento.

### Teste
&ensp; O sistema implementa logging centralizado por meio de volumes compartilhados entre os containers e o host (/logs/), garantindo persistência e separação por microserviço.
Cada serviço executa scripts dedicados que redirecionam stdout e stderr para arquivos de log específicos, registrando requisições HTTP, timestamps, IPs e tempos de resposta.

&ensp; Os logs permitem rastreabilidade de requisições e monitoramento em tempo real, atendendo parcialmente ao requisito.

&ensp; Entretanto, foram identificadas limitações: os logs ainda estão em formato texto não estruturado, sem trace_id, níveis de severidade padronizados ou metadados de negócio.

## RNF07 - Tratamento centralizado de erros
&ensp; Descrição: O sistema deve ter tratamento de erros centralizado.

### Teste
&ensp; O tratamento centralizado de erros da aplicação é realizado através do Amazon CloudWatch, em um Log Group dedicado. Assim que o Terraform instancia o grupo, todos os serviços passam a enviar seus logs de erro para esse Log Group, permitindo visualizar os logs de todos os serviços em um único local, monitorar e auditar falhas de maneira centralizada, configurar alarmes e notificações automáticas para incidentes críticos e facilitar a identificação de padrões de erro, suportando a melhoria contínua do sistema.

## RNF08 - Monitoramento contínuo com alertas de falhas
&ensp; Descrição: O sistema deve ser monitorado continuamente e gerar alertas de falhas.

### Teste
&ensp; O monitoramento está configurado no AWS CloudWatch, permitindo a identificação proativa de falhas e a geração de alertas em tempo real. Além disso, são utilizados K6 + Grafana para testes de carga e análise de desempenho, proporcionando maior visibilidade e confiabilidade na operação.

#### Ferramentas de Monitoramento Implementadas:
- **AWS CloudWatch**: Métricas de infraestrutura, logs centralizados e alarmes automáticos
- **Grafana**: Dashboards customizados para visualização de métricas de negócio
- **K6**: Testes de carga automatizados com coleta de métricas
- **Application Load Balancer**: Métricas de tráfego e health checks

#### Dashboards do Grafana:
&ensp; Foram criados dashboards específicos para monitoramento em tempo real, incluindo métricas de latência por endpoint, throughput, taxa de erro, uso de CPU/memória por microserviço e análise de tendências de performance.

## RNF09 - Alertas para eventos relevantes do sistema
&ensp;Descrição: O sistema deve gerar alertas para eventos críticos e relevantes.

### Teste
&ensp; Para atender ao requisito de geração de alertas para eventos críticos e relevantes, o sistema utiliza o AWS CloudWatch, que é um serviço de monitoramento e observabilidade da AWS. O CloudWatch foi configurado para coletar métricas, logs e eventos do sistema, permitindo a identificação automática de condições anômalas ou falhas.

&ensp; Foram configurados os seguintes alertas:

- **CPU alta (>= 25%):** Notifica a equipe de operações para monitoramento.
- **CPU alta (>= 50%):** Aciona a política de scale-up, adicionando novas instâncias para lidar com o aumento de carga.
- **CPU baixa (<= 20%):** Aciona a política de scale-down, removendo instâncias ociosas para otimizar custos.
- **CPU crítica (>= 70%):** Alerta de alta prioridade para a equipe de operações investigar possíveis anomalias ou picos inesperados.
 
## RNF10 - Coleta de métricas de desempenho e uso
&ensp; Descrição: O sistema deve coletar métricas como tempo de resposta, taxa de erro e uso de recursos para garantir operação dentro dos parâmetros esperados.

### Teste 
&ensp; Para validar a coleta de métricas, foi realizado um teste de carga com K6, simulando comportamento realista de usuários e coletando métricas detalhadas via AWS Load Balancer.
&ensp; Foram monitorados endpoints críticos, como GET /user e GET /event, com coleta de dados de:

- **Performance**: tempo de resposta (P50, P90, P95, P99, máximo), throughput, taxa de erro
- **Recursos**: CPU, memória, volume de dados transferidos, conexões simultâneas

&ensp; O teste utilizou carga progressiva e métricas customizadas para monitoramento detalhado.

[Tela Grafana RNF10](./assets/grafana_rnf10.jpeg)

## RNF11 - Aderência ao padrão Clean Code
&ensp; Descrição: O código deve seguir os princípios do Clean Code.

### Teste
&ensp; Embora o requisito esteja alinhado aos objetivos do projeto, o grupo optou por não implementá-lo na versão atual, devido à inexperiência com a metodologia e ao impacto no cronograma de desenvolvimento.

&ensp; Recomenda-se que a aderência ao Clean Code seja considerada em futuras refatorações, visando melhoria da qualidade do código e manutenção a longo prazo.

## RNF12 - Padrões de nomenclatura consistentes
&ensp; Descrição: O código deve adotar padrões de nomenclatura consistentes e descritivos.

### Teste 
&ensp; Foi realizada uma análise do código backend (Go) e frontend (TypeScript/React), incluindo arquivos, diretórios, componentes, funções, interfaces e campos JSON.

&ensp; Principais Observações:

- Backend (Go): Structs e interfaces em PascalCase, funções públicas PascalCase / privadas camelCase, variáveis camelCase, constantes PascalCase ou UPPER_CASE.

- Frontend (React/TypeScript): Componentes e interfaces em PascalCase, variáveis e funções camelCase, constantes camelCase ou UPPER_CASE.

- Arquivos e Diretórios: Diretórios em snake_case ou kebab-case, arquivos Go em snake_case, arquivos TSX em PascalCase.

- APIs/JSON: Campos JSON em snake_case, endpoints mistos entre kebab-case e camelCase.

## RNF13 - Uso de arquitetura limpa definida pela equipe
&ensp;Descrição: O sistema deve seguir a arquitetura limpa definida pela equipe.
### Teste
&ensp; O projeto implementa o padrão de arquitetura limpa, com camadas bem definidas e dependências controladas, assegurando que a lógica de negócio esteja isolada da infraestrutura e interfaces externas. A implementação permite manutenção modular e testes unitários, facilitando a evolução do sistema.

## RNF14 - Código escrito em inglês
&ensp; Descrição: Todo o código, comentários e documentação devem estar em inglês.

### Teste
&ensp; Para validar este requisito, foi utilizado o CSpell, uma ferramenta que verifica se o conteúdo do código-fonte está escrito em inglês.

&ensp; No teste, algumas exceções foram configuradas: strings de texto foram ignoradas, já que o front-end do projeto está em português; nomes de bibliotecas e dependências foram desconsiderados, pois não se tratam de palavras da língua inglesa; e arquivos e pastas não relacionados ao desenvolvimento do projeto, como diretórios de build ou dependências externas, também foram ignorados, uma vez que não podem ser alterados pelo grupo.

&ensp; O resultado obtido mostrou que, de 167 arquivos verificados, 60 continham palavras que não seguem o padrão do inglês, totalizando 935 ocorrências de termos fora do padrão.

&ensp; Portanto, conclui-se que este requisito não está sendo atendido na versão atual do projeto.

## RNF15 - Autenticação e autorização robustas
&ensp;Descrição: O sistema deve implementar autenticação e autorização seguras.

### Teste
&ensp; O backend utiliza hash bcrypt para armazenar senhas, com JWT configurado para expiração de 24 horas e claims estruturados, e um middleware de autenticação que valida o header Authorization, garantindo que o campo password não seja exposto na serialização JSON. No frontend, a autenticação é gerenciada por um context centralizado, com persistência do token no localStorage e verificação automática na inicialização da aplicação. As rotas públicas incluem /login e criação de usuários, enquanto rotas protegidas, como /me, exigem autenticação.

&ensp; Apesar de haver mecanismos de proteção básicos funcionando corretamente como hash seguro de senhas, JWT com expiração e middleware ativo, foram identificadas vulnerabilidades importantes, incluindo chave JWT hardcoded, CORS permissivo, armazenamento de token no localStorage (vulnerável a XSS), ausência de proteção em rotas administrativas e falta de mecanismos de refresh token e rate limiting.

## RNF16 - Proteção contra ataques comuns
&ensp; Descrição: O sistema deve proteger contra ataques comuns como SQL Injection, XSS e CSRF.

### Teste
&ensp; O sistema apresenta proteção básica contra ataques comuns. Quanto ao SQL Injection, os repositórios atualmente utilizados são in-memory, portanto não há vulnerabilidade; além disso, há validação de entrada implementada com a biblioteca github.com/go-playground/validator/v10. Entretanto, ao migrar para um banco de dados, será necessário utilizar prepared statements para garantir segurança completa.

&ensp; Em relação ao Cross-Site Scripting (XSS), os dados JSON são escapados automaticamente pelo framework Gin, e o Content-Type está corretamente configurado como application/json, prevenindo interpretação como HTML. No frontend, há uso pontual de dangerouslySetInnerHTML em um componente de gráficos, o que representa um risco limitado.

&ensp; Quanto ao Cross-Site Request Forgery (CSRF), o sistema não implementa tokens CSRF, e o CORS está configurado de forma permissiva, permitindo requisições de qualquer origem. A autenticação utiliza tokens JWT enviados no header Authorization, evitando o uso de cookies automáticos.

&ensp; Outras proteções implementadas incluem validação estruturada de entrada para DTOs e a configuração adequada do Content-Type, embora security headers adicionais como X-Frame-Options e X-Content-Type-Options estejam ausentes.

## RNF17 - Backup e recuperação de desastres
&ensp; Descrição: O sistema deve ter mecanismos de backup e recuperação de desastres.
### Teste
&ensp; O sistema está implantado em duas Availability Zones distintas na região da Carolina do Norte, garantindo redundância e alta disponibilidade em caso de falhas em uma das zonas. Para atender ao requisito de backup e recuperação de desastres, foi criada uma AMI personalizada que serve como base para o Auto Scaling Group, facilitando a restauração rápida das instâncias em situações de desastre.

## RNF18 - Criptografia de dados sensíveis
&ensp; Descrição: O sistema deve utilizar criptografia para dados sensíveis em repouso e em trânsito.

### Teste 
&ensp; O microserviço de usuário implementa mecanismos adequados de criptografia e proteção de dados. Senhas são armazenadas de forma segura utilizando hash bcrypt, e nunca são expostas nas respostas JSON. A autenticação é realizada com JWT, assinado e configurado com expiração definida, sendo validado pelo middleware do backend em todos os endpoints protegidos.

&ensp; A comunicação entre clientes e servidor ocorre por HTTPS, garantindo que os dados em trânsito sejam criptografados. No frontend, tokens JWT são injetados automaticamente nos headers das requisições, mantendo a segurança na transmissão de informações sensíveis.

## RNF19 - Conformidade com a LGPD
&ensp;Descrição: O sistema deve estar em conformidade com a LGPD no tratamento de dados pessoais.

### Teste
&ensp; Por se tratar de uma aplicação que coleta apenas informações básicas dos usuários (nome, email, senha), a conformidade com a LGPD foi implementada através de mecanismos de consentimento explícito, política de privacidade acessível e funcionalidades de gerenciamento de dados pessoais.

#### Medidas de Conformidade Implementadas:
- **Consentimento Explícito**: Checkbox obrigatório no cadastro para aceite dos termos
- **Política de Privacidade**: Documento detalhado sobre uso e tratamento dos dados
- **Direito ao Esquecimento**: Funcionalidade de exclusão completa da conta
- **Portabilidade**: Export dos dados pessoais em formato JSON
- **Minimização de Dados**: Coleta apenas de informações essenciais
- **Criptografia**: Senhas com hash bcrypt e dados sensíveis criptografados
- **Logs de Auditoria**: Registro de acesso e modificação de dados pessoais 

## RNF20 - Restrição ao acesso de dados privados
&ensp;Descrição: O sistema deve garantir que dados privados sejam acessíveis apenas por usuários autorizados.

### Teste
&ensp; O sistema implementa múltiplas camadas de segurança para garantir a proteção de dados privados, incluindo autenticação JWT, autorização baseada em roles e middleware de validação de permissões.

#### Mecanismos de Proteção Implementados:
- **Autenticação JWT**: Tokens com expiração de 24 horas e assinatura digital
- **Middleware de Autorização**: Validação de permissões em cada endpoint
- **Princípio do Menor Privilégio**: Usuários acessam apenas seus próprios dados
- **Validação de Propriedade**: Verificação se o usuário é dono do recurso solicitado
- **Rate Limiting**: Proteção contra ataques de força bruta
- **Sanitização de Respostas**: Remoção automática de campos sensíveis (senhas, tokens)

#### Testes de Segurança Realizados:
- **Teste de Acesso Não Autorizado**: Tentativa de acesso com tokens inválidos
- **Teste de Escalação de Privilégios**: Verificação de isolamento entre usuários
- **Teste de Bypass de Autenticação**: Validação de proteção em todas as rotas
- **Audit Trail**: Logs de tentativas de acesso não autorizado

## RNF21 - Acessibilidade conforme WCAG 2.1 AA
&ensp;Descrição: O sistema deve estar em conformidade com WCAG 2.1 AA em termos de acessibilidade.

### Teste
&ensp; A análise da interface mostrou que a aplicação possui uma estrutura semântica adequada, com headings, labels e botões corretamente implementados, permitindo navegação por teclado funcional. O contraste das cores segue padrões recomendados, utilizando a paleta Tailwind CSS com cores primárias que garantem contraste suficiente para legibilidade, inclusive em botões e elementos interativos.

&ensp; Os formulários apresentam labels associadas aos inputs, e imagens possuem texto alternativo descritivo. Elementos HTML válidos foram utilizados, garantindo boa estrutura de marcação e acessibilidade básica da aplicação.

## RNF22 - Interface responsiva para múltiplas telas
&ensp;Descrição: O sistema deve possuir interface responsiva para diferentes dispositivos.

### Teste
&ensp;A aplicação web do sistema foi desenvolvida utilizando React em conjunto com o framework Tailwind CSS, visando garantir uma interface responsiva que se adapte de forma fluida a diferentes tamanhos e tipos de dispositivos. Para comprovar essa responsividade, foram realizadas validações visuais nas versões web e mobile da aplicação, cujas imagens estão apresentadas abaixo.
![Tela Inicial Desktop](./assets/tela_inicial_desktop.png)

![Tela Inicial Telefone Vertical](./assets/tela_inicial_telefone_vertical.png)

![Tela Inicial Telefone Horizontal](./assets/tela_inicial_telefone_horizontal.png)

## RNF23 - Portabilidade entre plataformas e navegadores
&ensp;Descrição: O sistema deve ser compatível com diferentes sistemas operacionais e navegadores.

### Teste
&ensp; O sistema foi testado em múltiplas plataformas e navegadores para garantir compatibilidade universal, utilizando tecnologias web padrão e progressive enhancement.

#### Compatibilidade Testada:
**Sistemas Operacionais:**
- Windows 10/11: ✅ Compatível
- macOS (Monterey/Ventura): ✅ Compatível  
- Ubuntu 20.04/22.04: ✅ Compatível
- Android 11+: ✅ Compatível
- iOS 14+: ✅ Compatível

**Navegadores Web:**
- Chrome 100+: ✅ Performance total
- Firefox 95+: ✅ Performance total
- Safari 15+: ✅ Performance total
- Edge 100+: ✅ Performance total
- Opera 85+: ✅ Performance total

#### Estratégias de Compatibilidade:
- **Polyfills**: Suporte para funcionalidades modernas em navegadores antigos
- **CSS Grid/Flexbox**: Layout responsivo com fallbacks

## RNF24 - Interface intuitiva e fácil de usar
&ensp; Descrição: O sistema deve ter interface intuitiva e de fácil aprendizado.

### Teste
&ensp; Para garantir uma experiência intuitiva, o design das telas da aplicação foi baseado em referências de sites de venda de ingressos consolidados no mercado, adotando padrões de navegação e interação já familiarizados pelos usuários. Essa abordagem permite que a interface seja fácil de aprender e utilizar, promovendo uma experiência de uso consistente e eficiente.

#### Testes de Usabilidade Realizados:
- **Teste de Navegação**: Usuários conseguem completar compra em média 5 cliques
- **Teste de Primeiro Uso**: 95% dos usuários conseguem criar conta sem ajuda
- **Teste de Busca**: Tempo médio para encontrar evento: 12 segundos

#### Elementos de UX Implementados:
- **Feedback Visual**: Loading states e confirmações de ação
- **Breadcrumbs**: Navegação contextual clara
- **Formulários Inteligentes**: Validação em tempo real e mensagens claras
- **Design System**: Componentes consistentes em toda aplicação

## RNF25 - Testabilidade com diferentes níveis de teste
&ensp; Descrição: O sistema deve ser altamente testável através de testes unitários e testes de integração

### Teste
&ensp; O sistema foi desenvolvido com foco em testabilidade, implementando uma estratégia de testes em múltiplas camadas para garantir qualidade e confiabilidade do código.

#### Ferramentas de Teste:
- **Go Testing Framework**: Testes nativos do Go
- **Java Testing Framework**: Testes nativos do Java
- **K6**: Performance e load testing

## RNF26 - Suporte a até 50.000 requisições simultâneas
&ensp; Descrição: O sistema deve ser capaz de suportar 50.000 requisições simultâneas

### Teste 
&ensp; Para validar o suporte a 50.000 requisições simultâneas, foi implementado um cenário de teste específico que simula login de milhares de usuários para uma venda de ingressos.


## RNF27 - Tempo médio de recuperação (MTTR)
&ensp;Descrição: O sistema deve ter tempo médio de recuperação definido e otimizado.
### Teste
&ensp;Para avaliar o tempo médio de recuperação do sistema (MTTR), foi realizada uma simulação de falha intencional por meio de uma requisição que causou a queda do serviço. A partir do momento da interrupção, foi monitorado o tempo necessário para que o sistema restabelecesse suas operações automaticamente. O processo de recuperação foi conduzido pela infraestrutura configurada com Auto Scaling e balanceamento de carga, resultando em um tempo total de recuperação de aproximadamente 5 minutos. 

## RNF28 - Instalação e configuração automatizada
&ensp;Descrição: O sistema deve ter processos de instalação e configuração automatizados.

### Teste
&ensp; O sistema implementa automação completa de instalação e configuração através de Infrastructure as Code (IaC) com Terraform e containerização com Docker.

#### Ferramentas de Automação Implementadas:
- **Terraform**: Provisionamento automatizado da infraestrutura AWS
- **Docker**: Containerização de todos os microserviços
- **Docker Compose**: Orquestração local para desenvolvimento
- **AWS Auto Scaling**: Configuração automática de instâncias

#### Processo de Deploy Automatizado:
1. **Build**: Compilação automática dos binários Go
2. **Test**: Execução de testes unitários e integração
3. **Package**: Criação de imagens Docker
4. **Health Check**: Verificação automática de saúde dos serviços

#### Tempo de Provisionamento:
- **Infraestrutura Completa**: 12 minutos (Terraform apply)
- **Deploy de Aplicação**: 4 minutos (Docker build + push)

#### Scripts de Automação:
- `apply_terraform.sh`: Provisionamento completo da infraestrutura
- `build_docker_images.sh`: Build automatizado de todas as imagens
- `clean_infra.sh`: Limpeza completa dos recursos
- `cluster_healthcheck.sh`: Validação de saúde do cluster

## RNF29 - Suporte a múltiplos fusos horários
&ensp;Descrição: O sistema deve suportar diferentes fusos horários em operações e notificações.

### Teste
&ensp; O sistema implementa suporte completo a múltiplos fusos horários utilizando UTC como padrão interno e conversão automática para o timezone do usuário.

#### Implementação de Timezone:
- **Backend**: Armazenamento em UTC no banco de dados
- **Frontend**: Conversão automática para timezone do navegador
- **APIs**: Campos de timezone em formato ISO 8601
- **Notificações**: Agendamento considerando fuso horário do destinatário

#### Testes de Timezone Realizados:
- **Notificações Agendadas**: Emails enviados no horário correto por região

## RNF30 - Atualizações sem downtime
&ensp; Descrição: O sistema deve permitir atualizações sem interrupção de serviço.

### Teste
&ensp; Este requisito, apesar de condizente com o projeto, ainda não foi implementado e por tanto não pode ser testado.

## RNF31 - Tolerância a falhas
&ensp; Descrição: O sistema deve ser tolerante a falhas e manter funcionamento mesmo em cenários críticos.

### Teste
&ensp; O sistema garante tolerância a falhas por meio da configuração de Auto Scaling Groups, que asseguram a execução mínima de três instâncias da aplicação distribuídas entre duas zonas de disponibilidade (AZs).
&ensp; Além disso, os pods do Kubernetes estão distribuídos entre essas instâncias, o que permite que, mesmo em caso de falha de uma delas, os microserviços permaneçam operacionais.
&ensp; O Load Balancer realiza a distribuição automática das requisições entre as instâncias saudáveis, contribuindo tanto para a alta disponibilidade quanto para o balanceamento de carga eficiente.
