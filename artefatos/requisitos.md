# Requisitos do Sistema

&emsp;Os requisitos de um sistema representam as necessidades e expectativas que ele deve atender para cumprir sua finalidade. Eles orientam o desenvolvimento, validação e a evolução do software, servindo como base para o alinhamento entre usuários, desenvolvedores e clientes.

## Requisitos Funcionais

&emsp;Os requisitos funcionais descrevem as funcionalidades que o sistema deve ser capaz de fornecer para os seus usuários. Representam _features_, comportamentos e regras de negócio que o software precisa implementar para atender seus objetivos.

### RF01 – Gerenciamento de Eventos  
&emsp;O sistema deve permitir que administradores cadastrem, editem e excluam eventos, incluindo dados como data, local, categorias de ingresso (meia, inteira, etc.) e capacidade máxima por cada setor.

### RF02 – Processo de Compra dos Eventos  
&emsp;O sistema deve possibilitar que os clientes comprem ingressos de forma segura e em tempo real. O fluxo de compra deve garantir a integridade da operação, mesmo durante momentos de alta demanda.

### RF03 – Acesso a Eventos Disponíveis  
&emsp;A plataforma deve exibir aos usuários os eventos disponíveis para compra com base em sua pesquisa.

### RF04 – Reserva Segura  
&emsp;Durante o processo de compra, o sistema deve garantir que o ingresso selecionado seja reservado temporariamente de forma exclusiva para aquele usuário, evitando que outra pessoa compre o mesmo ingresso simultaneamente.

### RF05 – Login de Usuário  
&emsp;A plataforma deve permitir o acesso de usuários cadastrados por meio de autenticação com e-mail e senha.

### RF06 – Cadastro de Usuário  
&emsp;Usuários não cadastrados devem poder criar uma conta na plataforma inserindo seus dados pessoais.

### RF07 – Vendas por Setor  
&emsp;O sistema deve permitir a venda de ingressos por setor e categoria, como Meia, Inteira, Idoso e PcD, respeitando os limites e cotas disponíveis para cada evento.

### RF08 – Atualização de Estoque  
&emsp;Após cada compra concluída ou reserva expirando, o sistema deve atualizar automaticamente o estoque de ingressos em tempo real, garantindo que a disponibilidade exibida ao usuário esteja sempre correta.

### RF09 – Gerenciamento de Fila  
&emsp;Durante picos de acesso, o sistema deve controlar o fluxo de usuários por meio de uma fila virtual, atribuindo uma posição a cada cliente e liberando o acesso ao processo de compra.

### RF10 – Envio de Ingresso com QR Code  
&emsp;Após a confirmação do pagamento, o sistema deve gerar o ingresso digital com QR Code exclusivo e enviá-lo ao comprador.

### RF11 – Histórico de Compras e Emissão de Ingressos  
&emsp;Usuários devem poder acessar seu histórico de compras na plataforma, visualizar detalhes de cada transação e ingressos passados e ativos.

### RF12 – Monitoramento de Vendas e Acessos  
&emsp;O sistema deve disponibilizar um painel de monitoramento em tempo real, com dados sobre número de vendas, usuários na fila, sessões ativas e taxa de conversão, permitindo controle e análise estratégica por parte da equipe administrativa.

### RF13 – Cancelamento e Reembolso  
&emsp;O sistema deve permitir que usuários solicitem o cancelamento de uma compra e o reembolso, de acordo com as regras de política de devolução estabelecidas para o evento.

### RF14 – Transferência de Ingressos  
&emsp;O sistema deve permitir a transferência de ingressos para outro usuário, mediante autenticação do comprador e validação de e-mail do destinatário.

---

## Requisitos Não Funcionais

&emsp;Requisitos não funcionais tem como objetivo definir critérios que julgam a operação do sistema, ao invés de comportamentos específicos. Eles são essenciais para garantir a qualidade e a eficiência do software.

### RNF01 - Latência inferior a 300 ms  
Plano de testes:

&emsp;- Teste de carga para medir o tempo de resposta sob diferentes níveis de tráfego.  

&emsp;- Monitoramento contínuo do desempenho em produção para garantir que a latência permaneça dentro do limite estabelecido.

### RNF02 - Disponibilidade mínima de 99.9%  
Plano de testes:

&emsp;- Implementação de monitoramento de uptime com alertas para quedas de serviço

&emsp;- Testes de recuperação de falhas para garantir que o sistema possa se recuperar rapidamente de interrupções.

### RNF03 - Escalabilidade horizontal e vertical  
Plano de testes:

&emsp;- Testes de carga para avaliar o desempenho do sistema ao aumentar o número de usuários simultâneos.

&emsp;- Simulação de aumento de recursos (CPU, memória) para verificar a escalabilidade vertical.

### RNF04 - Uso de serverless para redução de custos  
Plano de testes:

&emsp;- Análise de custos antes e depois da implementação de soluções serverless.  

&emsp;- Monitoramento do uso de recursos para garantir que a solução serverless esteja sendo utilizada de forma eficiente.

### RNF05 - Suporte a internacionalização (i18n)  
Plano de testes:

&emsp;- Verificação da capacidade do sistema de exibir conteúdo em diferentes idiomas.

&emsp;- Testes de formatação de data, hora e moeda para diferentes regiões.
 
Status e observações:

&emsp;- O front possui suporte à internacionalização (i18n), porém de forma parcial. A limitação atual é que a palavra "Popular" não é traduzida ao alterar o idioma (mesmo usando a API do Google). Além disso, a exibição de datas não segue o padrão esperado para cada região.

### RNF06 - Logs estruturados para análise e monitoramento  
Plano de testes:

&emsp;- Testes de consulta e análise dos logs para garantir que as informações possam ser facilmente extraídas e analisadas.

### RNF07 - Tratamento centralizado de erros  
Plano de testes:

&emsp;- Testes de cenários de erro para garantir que o sistema capture e registre erros de forma consistente e informativa.

Status e observações:

&emsp;- O tratamento centralizado de erros da aplicação é realizado através do Amazon CloudWatch, em um Log Group dedicado. Assim que o Terraform instancia o grupo, todos os serviços passam a enviar seus logs de erro para esse Log Group, permitindo visualizar os logs de todos os serviços em um único local, monitorar e auditar falhas de maneira centralizada, configurar alarmes e notificações automáticas para incidentes críticos e facilitar a identificação de padrões de erro, suportando a melhoria contínua do sistema.

### RNF08 - Monitoramento contínuo com alertas de falhas  
Plano de testes:

&emsp;- Testes de cenários de falha para garantir que os alertas sejam gerados corretamente.

Status e observações:

&emsp;- Implementado: O monitoramento está configurado no AWS CloudWatch, permitindo a identificação proativa de falhas e a geração de alertas em tempo real. Além disso, são utilizados K6 + Grafana para testes de carga e análise de desempenho, proporcionando maior visibilidade e confiabilidade na operação.

### RNF09 - Alertas para eventos relevantes do sistema  
Plano de testes:

&emsp;- Análise de logs e eventos do sistema para garantir que os alertas sejam acionados em situações críticas.

### RNF10 - Coleta de métricas de desempenho e uso  
Plano de testes:

&emsp;- Monitoramento de métricas como tempo de resposta, taxa de erro e uso de recursos para garantir que o sistema esteja operando dentro dos parâmetros esperados.

### RNF11 - Aderência ao padrão Clean Code  
Plano de testes:

&emsp;- Revisões de código para garantir que o código esteja limpo, legível e mantenível.

&emsp;- Análise de complexidade ciclomática para garantir que o código seja simples e direto.

Status e observações:

&emsp;- Atendido: Observável nos microserviços `ms_events` e `usermicroservice`, onde a organização do código segue os princípios da Clean Architecture, garantindo separação de responsabilidades, modularidade e fácil manutenção.

### RNF12 - Padrões de nomenclatura consistentes  
Plano de testes:

&emsp;- Revisões de código para garantir que os nomes de variáveis, funções e classes sigam um padrão consistente e descritivo.

&emsp;- Verificação de conformidade com as convenções de nomenclatura adotadas pelo time.

### RNF13 - Uso de arquitetura limpa definida pela equipe  
Plano de testes:

&emsp;- Revisões de arquitetura para garantir que o sistema siga os princípios da arquitetura limpa.

&emsp;- Testes de integração para garantir que os componentes do sistema se comuniquem corretamente e que a separação de responsabilidades seja mantida.

### RNF14 - Código escrito em inglês  
Plano de testes:

&emsp;- Revisões de código para garantir que todos os comentários, nomes de variáveis e documentação estejam em inglês.

&emsp;- Verificação de conformidade com as diretrizes de documentação do projeto.

### RNF15 - Autenticação e autorização robustas  
Plano de testes:

&emsp;- Testes de login/logout com diferentes perfis de usuário e tentativas de acesso não autorizado.

&emsp;- Testes de força bruta e validação de bloqueio após múltiplas tentativas falhas.

### RNF16 - Proteção contra ataques comuns  
Plano de testes:

&emsp;- Testes de injeção de SQL, XSS, CSRF e outros ataques conhecidos.

&emsp;- Análise de vulnerabilidades utilizando ferramentas automatizadas.

### RNF17 - Backup e recuperação de desastres  
Plano de testes:

&emsp;- Simulação de falhas e restauração de dados a partir de backups.

&emsp;- Testes periódicos de integridade dos backups realizados.

### RNF18 - Criptografia de dados sensíveis  
Plano de testes:

&emsp;- Verificação de armazenamento criptografado de dados sensíveis em banco e em trânsito.

&emsp;- Testes de acesso não autorizado para garantir que dados criptografados não sejam lidos sem permissão.

Status e observações:

&emsp;- Não implementado: Ainda não há implementação completa de criptografia de dados sensíveis. Recomenda-se utilizar algoritmos robustos (por exemplo AES-256 para dados em repouso e TLS 1.2+ para dados em trânsito) para proteger informações pessoais, credenciais e outros dados críticos.

&emsp;- Risco: A ausência dessa implementação representa vulnerabilidade quanto à confidencialidade dos dados e deve ser priorizada.

### RNF19 - Conformidade com a LGPD  
Plano de testes:

&emsp;- Testes de anonimização e exclusão de dados pessoais sob solicitação.

&emsp;- Verificação de consentimento e rastreabilidade de uso de dados pessoais.

Status e observações:

&emsp;- Parcialmente atendido: Há medidas e controles, mas nem todos os dados armazenados ou transmitidos são criptografados. Endpoints que retornam informações de usuários (individuais ou em listagem) não possuem criptografia completa, o que indica trabalho pendente para alcançar conformidade total.

### RNF20 - Restrição ao acesso de dados privados  
Plano de testes:

&emsp;- Testes de acesso a dados privados por diferentes perfis de usuário.

&emsp;- Tentativas de acesso não autorizado e verificação de bloqueio.

### RNF21 - Acessibilidade conforme WCAG 2.1 AA  
Plano de testes:

&emsp;- Avaliação com ferramentas automáticas e manuais de acessibilidade.

&emsp;- Testes com leitores de tela e navegação apenas por teclado.

Status e observações:

&emsp;- Não implementado: A aplicação ainda não está em conformidade com WCAG 2.1 AA. Recomenda-se priorizar ajustes de contraste, navegação por teclado, estrutura semântica adequada e alternativas textuais para imagens.

### RNF22 - Interface responsiva para múltiplas telas  
Plano de testes:

&emsp;- Testes em diferentes tamanhos de tela e dispositivos.

&emsp;- Validação de usabilidade em smartphones, tablets e desktops.

### RNF23 - Portabilidade entre plataformas e navegadores  
Plano de testes:

&emsp;- Testes de funcionamento em múltiplos sistemas operacionais e navegadores populares.

&emsp;- Verificação de compatibilidade de recursos e layout.

Status e observações:

&emsp;- Atendido: A aplicação apresenta compatibilidade com os principais sistemas operacionais e navegadores, sendo responsiva. Foi testada em macOS, Linux e Windows, em desktop e dispositivos móveis.

### RNF24 - Interface intuitiva e fácil de usar  
Plano de testes:

&emsp;- Testes de usabilidade com usuários reais e coleta de feedback.

&emsp;- Avaliação de fluxos de navegação e facilidade de aprendizado.

### RNF25 - Testabilidade com diferentes níveis de teste  
Plano de testes:

&emsp;- Execução de testes unitários, de integração, de sistema e de aceitação.

&emsp;- Cobertura de código e análise de resultados dos testes automatizados.

Status e observações:

&emsp;- Atendido: A aplicação apresenta alta testabilidade. Foram realizados testes unitários, de integração e end-to-end, incluindo integração com bancos de dados e validação das requisições entre frontend e backend.

### RNF26 - Suporte a até 50.000 requisições simultâneas  
Plano de testes:

&emsp;- Testes de estresse e carga simulando 50.000 requisições simultâneas.

&emsp;- Monitoramento de desempenho e estabilidade durante o teste.

### RNF27 - Tempo médio de recuperação (MTTR)
Plano de testes:

&emsp;- Simulação de falhas e medição do tempo de recuperação do sistema.

&emsp;- Análise de logs para calcular o MTTR em diferentes cenários.

### RNF28 - Instalação e configuração automatizada
Plano de testes:

&emsp;- Execução do processo de instalação/configuração em ambiente limpo.

&emsp;- Verificação de sucesso e repetibilidade do processo automatizado.

### RNF29 - Suporte a múltiplos fusos horários
Plano de testes:

&emsp;- Testes de exibição e manipulação de datas/horas em diferentes fusos.

&emsp;- Validação de operações agendadas e notificações em múltiplos fusos.

Status e observações:

&emsp;- Não implementado: A aplicação não possui suporte a múltiplos fusos horários. Todas as datas e horários exibidos seguem exclusivamente o horário de Brasília (GMT-3), sem adaptação para outros fusos.

### RNF30 - Atualizações sem downtime
Plano de testes:

&emsp;- Execução de atualizações em ambiente de produção simulado.

&emsp;- Monitoramento de disponibilidade do sistema durante o processo.

### RNF31 - Tolerância a falhas
Plano de testes:

&emsp;- Simulação de falhas em componentes críticos e análise de continuidade do serviço.

&emsp;- Testes de failover e recuperação automática do sistema.
