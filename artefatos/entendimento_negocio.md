# Entendimento do Negócio

&emsp;Este projeto está sendo desenvolvido como um serviço de consultoria para o cliente PulseStage. Seu objetivo é otimizar a plataforma de venda de ingressos da empresa, garantindo alta disponibilidade, escalabilidade, elasticidade e segurança durante períodos de grande demanda, como a abertura de vendas para grandes eventos. Atualmente, o sistema legado enfrenta instabilidades, lentidão e até quedas durante picos de acesso, resultando em perda de receita e impacto na experiência do usuário.

&emsp;A solução proposta consiste no desenvolvimento de uma nova arquitetura baseada em microsserviços, containers (Docker), orquestração com Kubernetes e infraestrutura em nuvem escalável e resiliente. Essa arquitetura permitirá lidar com picos massivos de acessos simultâneos, aumentar a segurança contra fraudes e ataques, compliance com a LGPD, reduzir custos de infraestrutura e melhorar a jornada de compra dos usuários.

&emsp;Com essa nova solução, espera-se a redução drástica de falhas técnicas em momentos críticos, o aumento da taxa de conversão de vendas, a fidelização de clientes, a expansão para novos mercados e a conformidade com regulamentações.

Ao longo deste documento serão apresentados:

- **1. Matriz de Avaliação de Valor baseada na Estratégia do Oceano Azul**, identificando atributos relevantes para o cliente e propondo ações de Reduzir, Eliminar, Aumentar e Criar.

- **2. Matriz de Risco**, contendo os principais riscos mapeados para o projeto, suas classificações e justificativas.

- **3. Canvas de Proposta de Valor**, com a descrição das dores, ganhos e propostas de solução.

- **4. Análise Financeira do Projeto**, com estimativas de investimentos, custos e receitas previstas para o período de 1 ano, considerando as demandas apresentadas pelo parceiro.

- **5. Análise de Impacto do Projeto** nas Perspectivas dos ODS da ONU (Objetivos de Desenvolvimento Sustentável), avaliando a contribuição da solução para metas globais.

Todos os artefatos foram elaborados considerando o contexto real do projeto, as necessidades da PulseStage e as diretrizes fornecidas para o desenvolvimento do módulo.

- **6. Referências** contendo todas as fontes utilizadas neste documento.

---
## 1. Matriz oceano azul
&emsp;A Teoria do Oceano Azul propõe que empresas alcancem o crescimento sustentável não através da competição em mercados saturados, mas pela criação de novos espaços de mercado ainda inexplorados. Desenvolvida por W. Chan Kim e Renée Mauborgne no livro A Estratégia do Oceano Azul (2005), a abordagem enfatiza a inovação de valor, combinando diferenciação e redução de custos para tornar a concorrência irrelevante. Ao invés de disputar clientes em mercados altamente competitivos, a teoria orienta as organizações a redesenhar fronteiras de mercado e gerar demanda própria, criando ambientes de crescimento mais lucrativos e menos disputados.

&emsp;Por isso é essencial pensar nos atributos da solução atual da PulseStage para o seu problema de instabilidade e baixa escalabilidade em picos de venda, além dos concorrentes presentes no mercado. Dessa forma, é possível identificar pontos que podem ser melhorados, mantidos na mesma qualidade, removidos ou criados.  

<div style="width: 60%; margin: auto;">
<p><b>Tabela 1</b></p>

| **Elevar** | **Manter** |
|:---|:---|
| A alta disponibilidade do sistema durante picos massivos de acesso é o principal objetivo do projeto, assim como a escalabilidade horizontal para lidar com eventos de grande porte. Também se busca elevar a segurança contra fraudes e ataques, garantindo a integridade dos dados e das transações. Além disso, a nova arquitetura permitirá uma experiência de compra mais fluida, reduzindo abandonos de carrinho. | É fundamental manter a compreensão detalhada das necessidades dos organizadores de eventos e do comportamento dos consumidores durante a compra de ingressos, como já é praticado pela equipe da PulseStage. |

| **Criar** | **Eliminar** |
|:---|:---|
| O uso de uma arquitetura de microsserviços e orquestração com Kubernetes será um diferencial na robustez do sistema. A criação de um dashboard de monitoramento em tempo real do tráfego e das vendas possibilitará decisões rápidas em momentos críticos. | Processos manuais de mitigação de falhas e intervenções emergenciais que hoje exigem muito tempo e esforço operacional. A nova solução automatizará a detecção e resposta a problemas. |

</div>

<div align="center">
  <p><b>Figura 1</b> - Oceano azul</p>
  <table style="width:100%">
    <tr>
      <td style="width:100%">
        <img src="assets/oceano.png" alt="oceano_antes" style="width:100%">
      </td>
    </tr>
  </table>
  <p><b>Fonte</b> - Elaborado pelos autores</p>
</div>

| **Atributos**                                    | **PulseStage atualmente** | **Nossa solução** | **Eventbrite** | **Sympla** | **ingresso.com** | **Explicação do atributo**                                                                                                   | **Explicação da pontuação**                                                                                                                                                 |
|:-------------------------------------------------|:------------------------:|:-----------------:|:--------------:|:----------:|:----------------:|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Conformidade com a LGPD**                      | 4 | 9 | 9 | 9 | 9 | Garantia de coleta, armazenamento e uso de dados de acordo com a legislação brasileira.                                   | PulseStage já cumpre bem (9), mantemos no mesmo nível. Concorrentes também investem forte em privacidade.                                                                 |
| **Integração com gateways de pagamento locais**  | 8 | 8 | 7 | 9 | 9 | Suporte nativo a PIX, boleto e cartões nacionais.                                                                           | Mantemos integração existente (8). Sympla / ingresso.com cobrem todos os meios; Eventbrite ainda expande cobertura no Brasil.                                             |
| **Facilidade de uso do dashboard**               | 5 | 5 | 8 | 8 | 7 | Usabilidade para operadores monitorarem vendas e tráfego.                                                                   | Dashboard atual já atende às equipes (5), por isso mantemos. Concorrentes oferecem UIs mais maduras para vários perfis de usuários.                                        |
| **Monitoramento em tempo real**                  | 0 | 9 | 8 | 7 | 6 | Dashboards ao vivo de métricas críticas (vendas, performance).                                                              | Criado do zero (0 → 9). Eventbrite exibe boa visibilidade (8); Sympla e ingresso.com entregam visão parcial.                                                               |
| **Automação na resposta a falhas**               | 0 | 9 | 7 | 6 | 6 | Detecção e correção automática de incidentes (auto-healing).                                                                | Construído do zero (0 → 9). Concorrentes contam com alguma automação, porém menos abrangente.                                                                             |
| **Uso de servidores on-premise**                 | 8 | 0 | 1 | 3 | 2 | Infra hospedada em datacenter próprio; antes dava controle, hoje encarece e limita escala.                                 | Eliminado (8 → 0). Concorrentes quase não mantêm infraestrutura própria.                                                                                                   |
| **Balanceamento de carga manual**                | 7 | 0 | 2 | 4 | 3 | Distribuição de tráfego feita via scripts ou ajustes manuais.                                                               | Eliminado — adotamos balanceadores globais automáticos (7 → 0). Eventbrite já é majoritariamente automático (2).                                                           |
| **Alta disponibilidade em picos de acesso**      | 0 | 10 | 9 | 8 | 8 | Capacidade de permanecer estável durante altas cargas de venda.                                                            | Elevada (4 → 10) com arquitetura multirregional. Concorrentes lidam bem com picos, mas nossa solução atinge o topo do mercado.                                             |
| **Escalabilidade horizontal**                    | 0 | 10 | 9 | 8 | 8 | Adição automática de recursos conforme demanda.                                                                             | Elevada (3 → 10) via autoscaling inteligente. Concorrentes escalam bem, porém sem otimização de custo tão agressiva.                                                       |

## 2. Matriz de risco
&emsp;A matriz de risco é uma ferramenta fundamental para a identificação, análise e priorização de riscos e oportunidades em projetos e organizações. Ao cruzar a probabilidade de ocorrência com o impacto potencial de cada risco, a matriz permite classificar eventos de acordo com sua criticidade, apoiando decisões estratégicas mais eficazes (PMI, 2017). Essa avaliação visual facilita a compreensão dos cenários de incerteza, orientando o desenvolvimento de soluções específicas para mitigar ameaças e maximizar oportunidades. Segundo Hillson (2002), o uso sistemático da matriz de risco não apenas melhora a capacidade de resposta da organização, mas também fortalece o planejamento de ações corretivas e preventivas, contribuindo para o sucesso dos objetivos de negócio.

&emsp;No contexto da nossa solução para a PulseStage, estudar os riscos e possibilidades nos permite não nos surpreender com eventos negativos que comprometam a execução do trabalho. Além disso, permite a tomada de ações profiláticas para mitigar esses riscos antes que aconteçam e garantir que bons resultados ocorram. 

<div align="center">
  <p><b>Figura 2</b> - Matriz de Risco</p>
  <img src="assets/matriz_risco.png" alt="Matriz de Risco">
  <p><b>Fonte</b> - Elaborado pelos autores</p>
</div>

### Tabela de ameaças
| **Descrição** | **Explicação** | **Plano de Ação** | **Prazo** |
|:---|:---|:---|:---|
| **Período de adaptação com o novo sistema** | Durante as primeiras semanas após a implantação, usuários e equipes precisarão se acostumar a novos fluxos de trabalho, o que pode reduzir a produtividade temporariamente. | Planejar treinamentos práticos, disponibilizar material de autoestudo e FAQs, e criar um canal dedicado de suporte (Slack/Teams) para dúvidas rápidas. | Sprint 3 |
| **Aumento de OPEX (cloud)** | A migração para cloud pode gerar custos operacionais maiores do que a infraestrutura atual se recursos forem subutilizados ou mal dimensionados. | Habilitar alertas de custo e orçamentos na plataforma, revisar tamanhos de instância e políticas de auto-scaling, e implementar tagueamento para rateio de custos. | Contínuo |
| **Dificuldades de integração com sistemas existentes** | Sistemas legados podem ter APIs limitadas ou inconsistentes, exigindo retrabalho e atrasos no cronograma. | Mapear dependências críticas e priorizar integrações, adotar camada de API Gateway/Adapter, e executar provas de conceito curtas antes da integração final. | Sprint 2 |
| **Problemas de Orquestração e Comunicação entre Microserviços** | Falhas em filas, time-outs e versionamento de contratos podem causar indisponibilidade e degradação de performance. | Implementar service mesh (ex.: Istio) para observabilidade e retry, definir padrões de versionamento de API, e criar testes de carga e caos-engineering regulares. | Sprint 2 |
| **Governança de Dados e segurança cibernética** | Vazamento ou uso indevido de dados sensíveis pode gerar multas (LGPD) e danos à reputação. | Aplicar criptografia em trânsito e em repouso, definir papéis e políticas IAM zero-trust, e realizar pentests e auditorias periódicas. | Contínuo |
| **Resistência à Mudança (Interna ou dos Parceiros)** | Colaboradores ou parceiros podem relutar em adotar novos processos, atrasando entregas e reduzindo os benefícios esperados. | Estabelecer um programa de change management com workshops, comunicar ganhos e quick-wins, e nomear “embaixadores” do projeto em cada área. | Contínuo |
| **Custos com a Nuvem Mal Otimizados** | Ambientes de teste ou recursos esquecidos podem inflar a conta de cloud sem agregar valor. | Automatizar desligamento de ambientes não produtivos fora do horário útil, usar instâncias reservadas/spot onde cabível, e revisar recursos órfãos mensalmente. | Sprint 1 |

### Tabela de oportunidades
| **Descrição** | **Explicação** | **Plano de Ação** | **Prazo** |
|:---|:---|:---|:---|
| **Escalabilidade e crescimento da PulseStage** | Adoção de tecnologias modernas e arquitetura escalável permite expansão da plataforma com aumento de usuários e funcionalidades. | Adotar arquitetura baseada em microsserviços, utilizar cloud com autoscaling configurado, e monitorar métricas de performance e tráfego. | Sprint 4 |
| **Compliance com LGPD** | Adequar-se à legislação brasileira fortalece a confiança com os clientes e evita riscos legais. | Mapear dados pessoais sensíveis, aplicar anonimização e criptografia, e atualizar políticas de privacidade e termos de uso. | Sprint 3 |
| **Aumento da receita da PulseStage** | A solução proposta pode abrir novas frentes de monetização e ampliar o ticket médio dos clientes. | Criar funcionalidades premium ou planos escalonáveis, integrar com sistemas de pagamento eficientes, e monitorar churn e comportamento de compra. | Sprint 5 |
| **Automação e Monitoramento** | Processos automatizados melhoram a eficiência operacional e a visibilidade da plataforma em tempo real. | Implementar pipelines CI/CD, adotar ferramentas como Grafana e Prometheus, e automatizar alertas para incidentes. | Sprint 2 |
| **Melhora na Experiência do Usuário** | Interfaces intuitivas e responsivas aumentam o engajamento e satisfação dos usuários. | Conduzir testes de usabilidade, construir jornadas simples e diretas, e implementar design mobile-first. | Sprint 4 |
| **Fidelização de Clientes** | Uma boa experiência somada a funcionalidades úteis gera recorrência e retenção. | Implantar programas de fidelidade ou gamificação, oferecer suporte rápido e personalizado, e coletar feedback contínuo de usuários. | Contínuo |
| **Fácil ponto de aplicação de IA no futuro** | Com dados organizados e arquitetura modular, a aplicação de inteligência artificial torna-se viável e escalável. | Estruturar base de dados com foco em reutilização, registrar interações com usuários de forma anônima, e criar documentação técnica clara dos fluxos. | Sprint 5 |
| **Redução de CAPEX** | Adoção de cloud computing e serviços gerenciados reduz investimentos em infraestrutura local. | Priorizar serviços serverless e escaláveis sob demanda, avaliar custo-benefício entre IaaS e SaaS, e revisar licenciamento de software legado. | Sprint 2 |
| **Diferenciação da Concorrência** | Proposta inovadora e funcionalidades exclusivas destacam a plataforma no mercado. | Fazer benchmarking constante, reforçar marketing de produto com cases reais, e criar POCs para testar ideias novas rapidamente. | Sprint 3 |

## 3. Canvas Proposta de Valor

&emsp;Este documento resume nossa estratégia de produto, usando o Canvas de Proposta de Valor. Ele conecta as necessidades do cliente (suas dores, ganhos e tarefas) às funcionalidades e à arquitetura da nossa plataforma. O objetivo é ser um guia rápido para o time de desenvolvimento, mantendo o foco em entregar valor real ao usuário.

&emsp;A análise é crucial para não corrermos o risco de construir um sistema tecnicamente perfeito, mas que não resolve os problemas certos. Ela nos força a justificar o "porquê" de cada feature, ligando diretamente as decisões técnicas (RFs e RNFs) a benefícios claros para o cliente.

&emsp;Na prática, esta framework será usada para priorizar o backlog e alinhar a equipe, garantindo que o produto final seja uma solução que os usuários realmente queiram usar, e principalmente foque em otimizar a conversão. Principal ponto focal apresentado pelo parceiro.

![Canvas de Proposta de Valor preenchido](./assets/canvas_proposta_de_valor_g4.png)


### Perfil do Cliente
#### Tarefas do Cliente (Jobs to be done)
&emsp;**Garantir seu lugar no evento**: Esta é a tarefa central e mais crítica do cliente. Envolve a jornada completa de descobrir o evento, navegar pela plataforma, escolher o setor e a categoria do ingresso (Meia, Inteira, etc.), superar a concorrência em vendas de alta demanda e concluir o pagamento com sucesso para confirmar sua presença.

&emsp;**Usar o ingresso no dia do evento via web**: Após a compra, o cliente precisa de uma forma prática e infalível de acessar seu ingresso. Isso significa poder abrir facilmente o QR Code (RF10) em seu celular na entrada do evento, um processo que deve ser rápido e, idealmente, funcionar mesmo com conectividade limitada, comum em locais de grande aglomeração.

&emsp;**Poder cancelar a compra e receber o reembolso**: A vida do cliente é dinâmica e imprevistos acontecem. Ele precisa de autonomia para gerenciar seus ingressos, o que inclui a capacidade de solicitar um cancelamento (RF13) de forma simples e transparente, de acordo com as políticas do evento, mitigando o risco financeiro da compra.

#### Dores (Pains)
&emsp;**O site ou app trava na hora da compra**: Esta é a principal dor técnica e uma fonte de imensa frustração. Ocorre durante picos de acesso, quando o cliente está a segundos de confirmar a compra, gerando ansiedade e a sensação de oportunidade perdida. Esta dor justifica diretamente os requisitos de alta performance (RNF01, RNF03, RNF26).

&emsp;**Perder o dinheiro se não puder comparecer**: O medo de comprar um ingresso e, por um imprevisto, não poder utilizá-lo (e perder o valor investido) é uma grande barreira de compra. Essa insegurança financeira torna as funcionalidades de cancelamento (RF13) e, principalmente, de transferência de titularidade (RF14) essenciais para a confiança do cliente.

&emsp;**Cambistas e robôs esgotam os ingressos**: Esta dor gera um sentimento de injustiça e impotência no fã real, que se sente lesado por um sistema falho. A percepção de que a venda não é justa corrói a confiança na plataforma. O combate a essa dor é o principal propósito do sistema de fila virtual (RF09) e da reserva temporária (RF04).

#### Ganhos (Gains)
&emsp;**Conseguir o ingresso desejado, mesmo sendo concorrido**: Este é o principal ganho emocional, a sensação de vitória e alívio após uma compra bem-sucedida em um evento de alta demanda. A plataforma, ao funcionar de forma estável e confiável, é o veículo que proporciona essa conquista ao cliente.

&emsp;**Resolver tudo pelo celular (comprar, acessar, transferir)**: O cliente moderno espera uma experiência totalmente móvel e autocontida. Este ganho se materializa em uma interface responsiva (RNF22) e funcionalidades completas no smartphone, permitindo que ele execute toda a jornada, da descoberta do evento à entrada no local, sem nunca precisar de um computador.

&emsp;**Ter um lugar para ver todos os ingressos comprados e futuros**: Este ganho proporciona organização, controle e uma sensação de pertencimento. Ao acessar seu histórico de compras (RF11), o cliente pode não apenas gerenciar seus ingressos ativos, mas também revisitar as experiências vividas, fortalecendo sua lealdade à plataforma.

### Proposta de Valor da Plataforma
#### Produtos e Serviços Products and Services
&emsp;**Plataforma (site e app) para vender ingressos**: É o ecossistema central que conecta organizadores e clientes. Ele engloba a vitrine de eventos, os fluxos de compra para o cliente e o painel administrativo para que os organizadores possam gerenciar seus eventos, ingressos e vendas (RF01, RF12).

&emsp;**Ingresso digital com QR Code**: Este é o produto final entregue ao usuário. É um ativo digital seguro (RF10), único e prático, que substitui o ingresso físico, simplifica o acesso ao evento e é integrado às funcionalidades de transferência e validação do sistema.

&emsp;**Sistema de fila de espera virtual**: Um serviço especializado e crucial para eventos de alta demanda. Sua função é organizar o fluxo de usuários, proteger a infraestrutura do sistema contra sobrecarga e garantir um processo de venda justo e estável, comunicando ao cliente sua posição e tempo de espera (RF09).

#### Criadores de Ganho (Gain Creators)
&emsp;**Confirmação e envio do ingresso na hora**: Esta funcionalidade cria um ganho imediato de segurança e tranquilidade. Ao receber o ingresso com o QR Code logo após a aprovação do pagamento, a ansiedade do cliente é zerada e a sensação de conquista ("ganho") é instantaneamente confirmada.

&emsp;**Infraestrutura que aguenta picos de 50.000 acessos**: Mais que um requisito técnico (RNF26), esta capacidade é uma criadora de ganho direto. Ela garante uma experiência de compra fluida e sem estresse mesmo nos momentos mais críticos, fazendo o cliente se sentir em um ambiente profissional, justo e que valoriza seu tempo.

&emsp;**Usuário repassar seu ingresso a terceiros**: A ferramenta de transferência (RF14) cria os ganhos de flexibilidade e conveniência. Ela transforma o ingresso de um simples bem de consumo em um ativo social, que pode ser facilmente presenteado ou repassado a um amigo, resolvendo problemas de última hora e ampliando o valor da compra inicial.

#### Analgésicos (Pain Relievers)
&emsp;**Combate à frustração de travamentos**: A dor de um site lento ou que cai é diretamente aliviada pela arquitetura escalável e de baixa latência (RNF01, RNF03), projetada para se adaptar dinamicamente ao volume de acessos e garantir a estabilidade do sistema.

&emsp;**Combate à concorrência desleal de robôs**: A dor de perder ingressos para cambistas é tratada pela implementação da fila de espera virtual (RF09), que organiza o fluxo de forma justa, e pela reserva temporária de ingresso (RF04), que protege o item no carrinho enquanto o usuário finaliza a compra.

&emsp;**Combate ao medo de perder dinheiro**: A insegurança financeira de não poder comparecer ao evento é mitigada pelas funcionalidades de cancelamento simplificado (RF13) e, principalmente, pela transferência de titularidade (RF14), que oferecem ao cliente rotas de saída seguras e flexíveis.

## 4. Relatório Financeiro do Projeto
&emsp; A análise financeira deste projeto consiste em uma avaliação detalhada dos aspectos monetários envolvidos na criação e manutenção da plataforma de ingressos. Inicialmente, é necessário identificar os investimentos necessários para o desenvolvimento do sistema, o que abrange principalmente os custos com a equipe técnica. Em seguida, a projeção dos custos operacionais após o lançamento da plataforma é fundamental. Esses custos incluem despesas recorrentes como serviços de nuvem, licenças de software e manutenção.

&emsp; Além dos custos, uma análise completa examinará as projeções de receitas, estimando o volume de vendas de ingressos e as taxas de serviço. A receita projetada é vital para calcular o retorno sobre o investimento e avaliar a lucratividade do projeto.

&emsp; Portanto, a análise financeira oferece uma visão completa dos aspectos monetários, desde o investimento inicial em desenvolvimento até os custos operacionais e as receitas esperadas. Sua importância reside em fornecer informações críticas para a tomada de decisões, permitindo que os parceiros e stakeholders avaliem o risco, a viabilidade e a rentabilidade do projeto.

### 4.1 Projeções de Custo

&emsp; As projeções de custo são previsões dos gastos que o projeto irá incorrer ao longo de um período específico. Para nossa plataforma, essas projeções se dividem em duas categorias principais: os custos de desenvolvimento (um investimento inicial e único) e os custos operacionais (despesas recorrentes para manter a plataforma no ar). Essas projeções são fundamentais para o planejamento financeiro e para a definição de metas realistas.

#### Custos de Desenvolvimento (Mão de Obra)

&emsp; Para as projeções de custo de desenvolvimento, vamos considerar que a hora de trabalho de cada membro da equipe é de R$ 80. Cada um dos 6 membros se dedicará 2 horas por dia, 5 dias por semana, durante um período de 2 meses (aproximadamente 8 semanas) para a entrega do projeto.

&emsp; O cálculo do custo de desenvolvimento da equipe é:

$$
Custo_{dev} = \frac{\text{Horas}}{\text{Dia}} \times \frac{\text{Preço}}{\text{Hora}} \times \frac{\text{Dias}}{\text{Semana}} \times N_{\text{Semanas}} \times N_{\text{Desenvolvedores}}
$$

&emsp; Aplicando os novos valores para o nosso projeto:
$$
Custo_{Desenvolvimento} = 2 \times 80 \times 5 \times 8 \times 6 = \text{R\$}\,38.400{,}00
$$
&emsp; Este valor representa o investimento inicial necessário para desenvolver a plataforma até seu lançamento.

#### Custos Operacional (Cloud e Infraestrutura)

&emsp; As projeções de custos são estimativas de gastos que devem ocorrer no projeto ao longo de um período determinado de tempo. No caso do projeto especificado, estima-se os custos de infraestrutura em cloud para o período de um ano completo de operação, delineando como a infraestrutura é construída, em termos de serviços de cloud, e dessa forma quais são os custos associados. Vale ressaltar que, são metrificados quatro cenários, para quatro diferentes quantidades de usuários mensais do aplicativo.

- 1.000 Usuários - Cenário com menor demanda por usuários
- 10.000 Usuários - Cenários com demanda média
- 50.000 Usuários - Cenário com demanda alta
- 100.000 Usuários - Cenário com demanda extramemnte alta

&emsp; É relevante observar que, para cada um dos cenários, se configura a infraestrutura de uma forma diferente para garantir que existe robustez suficiente para suprir as necessidades dos usuários em termos de acessos, requisitos, e etc, sem exagerar nas configurações de forma a desperdiçar os recursos contratados. 

&emsp; Antes das configurações de cada serviço, delineia-se abaixo qual a infraestrutura usada, os serviços e a associação de tarefas a cada serviço:

- **DynamoDB** - Serviço de base de dados não relacional que oferece a possibilidade de armazenamento de grandes volumes de dados com custo relativamente baixo, de forma não estruturada;

- **EC2** - Serviço de *compute* que oferece máquinas virtuais para o hosting de aplicações, servidores, etc. O **EC2** oferece o pacote completo de uma máquina virtual, e dessa forma providência grandes possibilidades de configuração e personalização dos sistemas;

- **Cluster EKS** - Serviço de Clusters de Kubernetes utilizado para orquestrar o deploy dos aplicativos de forma escalável e acelerada;

- **ALB** - Serviço de Load Balancer responsável por direcionar o tráfego entre diferentes endpoints e servidores;

- **EBS** - Serviço que faz o armazenamento em bloco para EC2, usado como “disco” persistente, alocando um armazenamento nas instâncias EC2 utilizadas;

- **CloudWatch Logs** - Serviço responsável pela coleta, monitoramento e armazenamento de logs e métricas da AWS e aplicações;

- **ECR** - Repositório gerenciador de imagens de container (Docker);

- **NAT Gateway** - Serviço que permite que instâncias em sub-redes privadas acessem a internet de forma segura.

&emsp; Com os serviços determinados, deve-se iniciar o cálculo dos custos com premissas constantes sobre a infraestrutura, como a região da infraestrutura, a quantidade de tráfego, entre outros.

- **Região de referência**: us-east-1 (os valores variam por região; a lógica e proporções se mantêm);

- **Tráfego**: 5 MB/dia/usuário;

- **Logs**: ~20 requisições/dia/usuário, ~2 KB de log por req (tier grátis de 5 GB/mês aplicado);

- **Kubernetes**: 1 cluster EKS (control plane gerenciado) + nós EC2 com Auto Scaling e HPA;

- **Armazenamento de nós**: EBS gp3 (50 GB por nó nos EC2);

- **Container registry**: 10 GB no ECR com lifecycle rule;

- **NAT**: mín. 1 (ambiente pequeno), 2 NAT (2 AZs) nos cenários ≥10k p/ resiliência e para evitar cross-AZ (melhor prática);

- **ALB**: 1 Application Load Balancer necessário para a aplicação em qualquer tamanho nos cenários.

&emsp; As premissas determinam os valores esperados para alguns serviços, taxas por hora entre outros. Assim, pode-se fazer uma análise apropriada dos custos de serviço.

&emsp; Para 1000 usuários:

| Serviço                 | Configuração Utilizada             | Custo/mês (USD) | Explicação                                                                                                  |
| ----------------------- | ------------------------------------ | --------------: | ----------------------------------------------------------------------------------------------------------- |
| **DynamoDB (on-demand)** | 55 MB de Armazenamento com Reads/Writes baixos |       **00,23** | Foto da Planilha Abaixo                                                      |
| **EC2 (workers)**       | **2× t3.medium** on-demand           |       **59,90** | \~2 vCPU/4 GB por nó; preço \~\$0,0416/h.      |
| **EKS (control plane)** | 1 cluster (versão em suporte padrão) |       **72,00** | \$0,10/h por cluster. |
| **EBS (gp3)**           | 2 nós × 50 GB                        |        **8,00** | gp3 ≈ \$0,08/GB-mês.                          |
| **ALB**                 | 1 ALB \| **1 LCU** (pico)            |       **21,96** | ALB \$0,0225/h + **LCU \$0,008/h**; 1 LCU cobre \~1 GB/h. |
| **CloudWatch Logs**     | \~1,14 GB/mês                        |        **0,00** | Fica no free tier de 5 GB; padrão \$0,50/GB. |
| **ECR**                 | 10 GB                                |        **1,00** | \$0,10/GB-mês.                        |
| **Data Transfer Out**   | \~146,5 GB/mês                       |        **4,18** | 100 GB grátis/mês; depois **\$0,09/GB** até 10 TB.                        |
| **NAT Gateway**         | **1 NAT** + \~14,6 GB via NAT        |       **33,06** | \$0,045/h + \$0,045/GB processado.|

&emsp; Considerando estes elementos para 1000 usuários, se gera um custo mensal de **USD$200,33** e um custo anual de **USD$2.400,33**. Estes custos são causados principalemente pelo tamanho das instâncias EC2 utilizados.

&emsp; Para 10.000 usuários: 
| Serviço                 | Configuração recomendada               | Custo/mês (USD) | Explicação                                                                          |
| ----------------------- | -------------------------------------- | --------------: | ----------------------------------------------------------------------------------- |
| **DynamoDB (on-demand)** | 550 MB de Armazenamento com Reads/Writes baixos |       **2,23** | Foto da Planilha Abaixo                                                      |
| **EC2 (workers)**       | **3× m5.large** on-demand              |      **207,36** | 2 vCPU/8 GB; \~\$0,096/h. |
| **EKS (control plane)** | 1 cluster                              |       **72,00** | Conforme tabela oficial.                           |
| **EBS (gp3)**           | 3 × 50 GB                              |       **12,00** | \$0,08/GB-mês.                     |
| **ALB**                 | 1 ALB \| **9 LCUs**                    |       **68,04** | Pico \~8,1 GB/h ⇒ 9 LCUs. |
| **CloudWatch Logs**     | \~11,44 GB/mês                         |        **3,22** | (11,44–5)×\$0,50.                 |
| **ECR**                 | 10 GB                                  |        **1,00** | \$0,10/GB-mês.                                     |
| **Data Transfer Out**   | \~1 464,8 GB/mês                       |      **122,84** | 100 GB grátis + \$0,09/GB. |
| **NAT Gateway**         | **2 NAT (2 AZs)** + \~146,5 GB via NAT |       **71,39** | 2×\$0,045/h + \$0,045/GB; 1 por AZ evita cross-AZ. |

&emsp; Para os 10.000 usuários se compõe um um valor total de **USD$560,08** mensalmente e um custo anual de **USD$6.720,96**, um aumento considerável comparado ao custo com os 1000 usuários, mas se torna observável como o aumento não segue a escala do aumento dos usuários principalmente pela baixa variabilidade de custo de serviços como o EC2, EKS, entre outros.

&emsp; Para 50.000 usuários:

| Serviço                 | Configuração Elaborada       | Custo/mês (USD) | Explicação                                                      |
| ----------------------- | ------------------------------ | --------------: | --------------------------------------------------------------- |
| **DynamoDB (provisioned)** | 2,5 GB de Armazenamento com Reads/Writes Elevados |       **33,59** | Foto da Planilha Abaixo                                                      |
| **EC2 (workers)**       | **6× m5.large**                |      **414,72** | Base on-demand. |
| **EKS (control plane)** | 1 cluster                      |       **72,00** | —                              |
| **EBS (gp3)**           | 6 × 50 GB                      |       **24,00** | —                                        |
| **ALB**                 | 1 ALB \| **41 LCUs**           |      **252,36** | Pico \~40,7 GB/h ⇒ 41 LCUs.    |
| **CloudWatch Logs**     | \~57,22 GB/mês                 |       **26,11** | (57,22–5)×\$0,50.          |
| **ECR**                 | 10 GB                          |        **1,00** | —                            |
| **Data Transfer Out**   | \~7 324,2 GB/mês               |      **650,18** | Até 10 TB a \$0,09/GB.        |
| **NAT Gateway**         | **2 NAT** + \~732,4 GB via NAT |       **97,76** | \$0,045/h + \$0,045/GB; 2 AZs. |

&emsp; Para os 50.000 usuários há uma mudançano esquema do DynamoDB trocando para uma estrutura *Provisioned*, que providencia maior robustez para picos de uso por usuários. Dessa forma, registra-se um custo mensal de **USD$1616,72** e um custo anual de **USD$19.400,64**

Para 100.000 usuários:

| Serviço                 | Configuração Elaborada           | Custo/mês (USD) | Explicação                                                                    |
| ----------------------- | ---------------------------------- | --------------: | ----------------------------------------------------------------------------- |
| **DynamoDB (provisioned)** | 5 GB de Armazenamento com Reads/Writes Elevados |       **34,34** | Foto da Planilha Abaixo                                                      |
| **EC2 (workers)**       | **10× m5.large** (ou 5× m5.xlarge) |      **691,20** | m5.large \~\$0,096/h; ajustar conforme CPU/latência. |
| **EKS (control plane)** | 1 cluster                          |       **72,00** | —                                            |
| **EBS (gp3)**           | 10 × 50 GB                         |       **40,00** | —                            |
| **ALB**                 | 1 ALB \| **82 LCUs**               |      **488,52** | Pico \~81,4 GB/h ⇒ 82 LCUs. |
| **CloudWatch Logs**     | \~114,44 GB/mês                    |       **54,72** | (114,44–5)×\$0,50. |
| **ECR**                 | 10 GB                              |        **1,00** | —                                            |
| **Data Transfer Out**   | \~14,65 TB/mês                     |    **1 287,82** | 10 TB a \$0,09/GB + 4,65 TB a \$0,085/GB.|
| **NAT Gateway**         | **2 NAT** + \~1 465 GB via NAT     |      **130,72** | 2×\$0,045/h + \$0,045/GB; 1 por AZ.|

&emsp; Para os 100.000 usuários, registra-se um custo mensal de **USD$2.800,41** e um custo anual de **USD$33.604,92**.

&emsp; Os calculos para os principais serviços foram baseados nas fontes mencionadas nas referências, e para o calculo do DynamoDB foi utilizada a calculadora da AWS.

### 4.2 Projeção de Receita

&emsp; As projeções de receita para a nossa plataforma consistem em estimar as entradas financeiras que o projeto pode obter ao longo de um período específico. Essas projeções se baseiam em premissas definidas a partir da análise de mercado, como o valor do ticket médio e a nossa taxa de conveniência. A receita da plataforma é diretamente proporcional ao volume de ingressos vendidos. Portanto, a análise se concentra em como nossa tecnologia pode maximizar esse volume, fornecendo uma visão clara do potencial de faturamento e sendo fundamental para o planejamento financeiro e a avaliação da viabilidade do projeto.

#### Impacto da Tecnologia na Taxa de Sucesso de Vendas

&emsp; É de conhecimento geral que, durante a abertura de vendas para eventos de alta demanda, as plataformas concorrentes frequentemente apresentam instabilidade, lentidão e erros. Essa experiência negativa leva a uma alta taxa de desistência, não por falta de interesse do cliente, mas por pura falha técnica. Estima-se que, nesses cenários, a taxa de falha ou desistência por problemas técnicos possa chegar a 30% dos usuários que tentam ativamente realizar a compra.

&emsp; A nossa plataforma foi projetada especificamente para mitigar essa dor. Com uma arquitetura robusta, capaz de suportar 50.000 requisições simultâneas e garantir baixa latência, propomos de forma conservadora que nossa solução pode reduzir a taxa de falha técnica em 80%.
&emsp; Isso resulta em uma nova taxa de falha técnica de apenas 6% (30% * (1 - 0.80)). Em termos práticos:

&emsp; Em uma plataforma concorrente, de 100 clientes tentando comprar, apenas 70 conseguem.

&emsp; Em nossa plataforma, de 100 clientes tentando comprar, 94 conseguem.
Isso representa um aumento potencial de 34% no volume de ingressos vendidos para o mesmo evento, um argumento de valor extremamente forte para os organizadores.
Cenários de Receita por Evento

&emsp; Com base nos parâmetros definidos em nossa análise de mercado (Ticket Médio de R$ 180,00 e Taxa de Conveniência de 12%), podemos projetar a receita gerada para a plataforma em diferentes cenários de eventos.
&emsp; A fórmula para o cálculo da receita por evento é:

$$
Receita_{Evento} = 5.000 \times \text{R\$}\,180{,}00 \times 0{,}12 = \text{R\$}\,108.000{,}00
$$

- Cenário 1: Evento de Médio Porte
  $$
  Receita_{Evento} = 5.000 \times \text{R\$}\,180{,}00 \times 0{,}12 = \text{R\$}\,108.000{,}00
  $$

- Cenário 2: Evento de Grande Porte (Ex: 1 dia de festival)
  $$
  Receita_{Evento} = 20.000 \times \text{R\$}\,180{,}00 \times 0{,}12 = \text{R\$}\,432.000{,}00
  $$

#### Projeção Anual e Conclusão

&emsp; A receita total anual dependerá da capacidade da equipe em atrair e fechar parcerias com organizadores de eventos. Como meta para o primeiro ano de operação, projeta-se a realização de uma carteira de eventos modesta para validação do modelo de negócio.

&emsp; Meta Anual: Realização de 10 eventos de médio porte e 2 eventos de grande porte.

&emsp; Com base nesta meta, a projeção de receita bruta anual seria:

$$
Receita_{Anual} = (10 \times Receita_{\text{Evento Médio}}) + (2 \times Receita_{\text{Evento Grande}})
$$

$$
Receita_{Anual} = (10 \times \text{R\$}\,108.000{,}00) + (2 \times \text{R\$}\,432.000{,}00)
$$

$$
Receita_{Anual} = \text{R\$}\,1.080.000{,}00 + \text{R\$}\,864.000{,}00 = \text{R\$}\,1.944.000{,}00
$$

&emsp; Esta projeção de receita para o primeiro ano demonstra um potencial de faturamento significativo, validando o investimento inicial em desenvolvimento e os custos operacionais da plataforma, e indicando um caminho claro para a lucratividade e o crescimento sustentável do projeto.


## 5. Análise de impacto do projeto na perspectivas dos ODS

&emsp;Os Objetivos de Desenvolvimento Sustentável (ODS) são um conjunto de 17 metas globais pactuadas pelos 193 Estados membros da ONU em setembro de 2015, na Resolução A/RES/70/1 “Transforming our world: the 2030 Agenda for Sustainable Development”. Essas metas propoes caminhos para governos, empresas e sociedade civil para se erradicar a pobreza, proteger o planeta e garantir prosperidade até 2030.

&emsp;Quando projetamos soluções em serviços de nuvem, esses princípios devem ser considerados de forma integrada: a escolha de data centers com energia 100 % renovável e tecnologias de resfriamento que minimizem o consumo hídrico contribui diretamente para o ODS 6 (Água Potável e Saneamento) e o ODS 7 (Energia Limpa e Acessível); práticas de escalonamento elástico, desligamento automático de recursos ociosos e adoção de arquiteturas serverless reduzem emissões e resíduos eletrônicos, alinhando-se ao ODS 12 (Consumo e Produção Responsáveis) e ao ODS 13 (Ação Climática). Por fim, desenhar aplicações acessíveis em conexão lenta, com preços justos e interfaces inclusivas, evita ampliar a exclusão digital e fortalece o ODS 10 (Redução das Desigualdades). Assim, decisões técnicas em cloud podem e devem impulsionar inovação econômica enquanto respeitam limites planetários e promovem benefícios sociais amplos.

<div align="center">
  <p><b>Figura 5</b> - ODS</p>
  <img src="assets/ods.png" alt="ODS">
  <p><b>Fonte</b> - Elaborado Pelos Autores</p>
</div>

| **Metas da ODS** | **PulseStage antes** | **PulseStage depois** | **Justificativa** |
|:---|:---:|:---:|:---|
| **ODS 1 – Erradicação da Pobreza** | 4 | 5 | Plataforma estável aumenta receitas de produtores e empregos sazonais, gerando renda adicional. |
| **ODS 2 – Fome Zero e Agricultura Sustentável** | 0 | 0 | Não convém diretamente às operações da PulseStage; a mudança de infraestrutura não impacta esta meta. |
| **ODS 3 – Saúde e Bem-Estar** | 4 | 6 | Maior disponibilidade simplifica a venda de ingressos para eventos esportivos e culturais que promovem bem-estar, reduzindo sobrecarga da equipe. |
| **ODS 4 – Educação de Qualidade** | 0 | 0 | Não convém diretamente às operações da PulseStage; a migração para nuvem não altera a contribuição nessa meta. |
| **ODS 5 – Igualdade de Gênero** | 5 | 6 | UI livre de viés, relatórios de participação por gênero e políticas de diversidade internas fomentam ambientes mais inclusivos. |
| **ODS 6 – Água Potável e Saneamento** | 2 | 4 | Data centers AWS empregam técnicas de resfriamento e reciclagem de água, reduzindo consumo hídrico por transação. |
| **ODS 7 – Energia Limpa e Acessível** | 3 | 6 | Migração para AWS (meta 100 % renováveis) + auto-scaling minimizam uso desnecessário de energia. |
| **ODS 8 – Trabalho Decente e Crescimento Econômico** | 4 | 7 | Infraestrutura confiável permite mais eventos, cria empregos na cadeia de valor e apoia trabalho remoto na operação. |
| **ODS 9 – Indústria, Inovação e Infraestrutura** | 4 | 8 | Legado on-premise foi substituído por microsserviços, CDNs globais e DevOps, elevando robustez e inovação contínua. |
| **ODS 10 – Redução das Desigualdades** | 5 | 7 | CDN + escalabilidade mantêm acesso estável mesmo em internet lenta; UI com design universal inclui pessoas com deficiência. |
| **ODS 11 – Cidades e Comunidades Sustentáveis** | 3 | 6 | Tickets digitais e streaming reduzem deslocamentos e resíduos físicos; infraestrutura verde apoia comunidades resilientes. |
| **ODS 12 – Consumo e Produção Responsáveis** | 2 | 5 | Menos hardware próprio e instâncias spot diminuem e-lixo e uso de recursos desnecessários. |
| **ODS 13 – Ação Climática** | 3 | 6 | Métricas de carbono da AWS permitem rastrear e otimizar emissões, contribuindo para metas de neutralidade. |
| **ODS 14 – Vida na Água** | 2 | 3 | Redução indireta de emissões e consumo hídrico dos data centers ajuda a mitigar impactos nos ecossistemas marinhos. |
| **ODS 15 – Vida Terrestre** | 2 | 3 | Menor pegada de carbono e menos descarte de hardware reduzem pressão sobre recursos terrestres. |
| **ODS 16 – Paz, Justiça e Instituições Eficazes** | 4 | 5 | Logs imutáveis e trilhas de auditoria na nuvem reforçam transparência e confiança nas transações de ingressos. |
| **ODS 17 – Parcerias para os Objetivos** | 4 | 7 | APIs abertas e colaboração com AWS e organizações culturais fomentam parcerias globais e inovação conjunta. |


## 6. Referências
Hillson, D. (2002). Extending the risk process to manage opportunities. International Journal of Project Management, 20(3), 235–240. https://doi.org/10.1016/S0263-7863(01)00074-6

Kim, W. C., & Mauborgne, R. (2005). A estratégia do oceano azul: Como criar novos mercados e tornar a concorrência irrelevante (1ª ed.). Rio de Janeiro: Elsevier.

Project Management Institute. (2017). A guide to the project management body of knowledge (PMBOK® Guide) (6th ed.). Newtown Square, PA: Project Management Institute.

UN General Assembly. Transforming our world: the 2030 Agenda for Sustainable Development. Resolution A/RES/70/1, 2015.

Amazon Web Services. (n.d.). Amazon EKS pricing. https://aws.amazon.com/eks/pricing/

Vantage. (n.d.). t3.medium pricing and specs. https://instances.vantage.sh/aws/ec2/t3.medium

CloudChipr. (2025, February 3). Understanding Amazon EBS Pricing: A Complete Guide. https://cloudchipr.com/blog/aws-ebs-pricing

Amazon Web Services. (n.d.). Elastic Load Balancing pricing. https://aws.amazon.com/elasticloadbalancing/pricing/

CloudChipr. (2025, June 11). AWS Load Balancer Pricing: Complete Cost Breakdown. https://cloudchipr.com/blog/aws-load-balancer-pricing

Amazon Web Services. (n.d.). CloudWatch pricing. https://aws.amazon.com/cloudwatch/pricing/

Amazon Web Services. (n.d.). Amazon ECR Pricing — Elastic Container Registry. https://aws.amazon.com/ecr/pricing/

AWS re:Post. (2021, December 20). What is the cost of container image storage? https://repost.aws/questions/QUe4T4pu6CRgOgEiUrWGakBw/what-is-the-cost-of-container-image-storage

Amazon Web Services. (n.d.). EC2 On-Demand Instance Pricing. https://aws.amazon.com/ec2/pricing/on-demand/

Amazon Web Services. (n.d.). Amazon VPC pricing. https://aws.amazon.com/vpc/pricing/

Amazon Web Services. (n.d.). Pricing for NAT gateways. https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html