### Introdução

&nbsp;&nbsp;&nbsp;&nbsp; Os objetivos deste documento e da pesquisa qualitativa e quantitativa que o acompanha são:

- (i) analisar os padrões de comportamento e experiências dos usuários durante o processo de compra de ingressos online; 
- (ii) identificar os fatores críticos que levam ao abandono de compras, incluindo tempos de espera, instabilidades técnicas e falhas de comunicação; 
- (iii) mensurar os níveis de tolerância dos usuários em relação a problemas técnicos e delays no processo de compra; 
- (iv) compreender as estratégias de recuperação utilizadas pelos consumidores quando enfrentam dificuldades na finalização de transações. 

&nbsp;&nbsp;&nbsp;&nbsp; Através de uma abordagem metodológica mista, a investigação visa mapear de forma quantitativa e qualitativa os principais pontos de dificuldade na jornada de compra digital de ingressos.

&nbsp;&nbsp;&nbsp;&nbsp; A justificativa para esta investigação sustenta-se na crítica necessidade de compreender empiricamente os comportamentos e limites de tolerância dos usuários frente às falhas recorrentes em plataformas de venda de ingressos. O mercado de entretenimento digital enfrenta desafios significativos relacionados à estabilidade de sistemas durante picos de demanda, resultando em altas taxas de abandono de carrinho, perda de receita e deterioração da confiança do consumidor. A falta de dados precisos sobre o comportamento do usuário em situações de instabilidade técnica impede o desenvolvimento de soluções efetivas e centradas nas reais necessidades do público-alvo.

&nbsp;&nbsp;&nbsp;&nbsp; Desta forma, a pesquisa justifica-se pela urgência de obter insights baseados em evidências sobre os fatores determinantes do sucesso ou fracasso nas transações online de ingressos. Os resultados permitirão estabelecer benchmarks de performance técnica alinhados às expectativas dos usuários, definir estratégias de comunicação mais eficazes durante falhas do sistema, e orientar o desenvolvimento de funcionalidades que reduzam o abandono de compras. Consequentemente, a investigação contribuirá para a criação de plataformas mais resilientes e centradas na experiência do usuário, capazes de manter a confiança e fidelidade do cliente mesmo em cenários de alta demanda.

### Imersão Preliminar
&ensp; Antes do desenvolvimento do MVP, o grupo realizou uma reunião com o parceiro Pulse Stage para compreender em profundidade o projeto proposto.

&ensp; O objetivo é desenvolver uma aplicação para venda de ingressos de shows capaz de suportar picos de acesso sem interrupções, garantindo disponibilidade mesmo em cenários de alta demanda. Para isso, serão utilizados recursos da Amazon Web Services (AWS), permitindo a construção de uma aplicação distribuída, escalável e dimensionada para suportar até 50 mil acessos simultâneos.

&ensp; Para alinhar a solução às expectativas do público-alvo, foi conduzida uma pesquisa qualiquantitativa com o intuito de entender as preferências, dores e expectativas dos usuários em relação a plataformas de venda de ingressos. A coleta utilizou a abordagem bola de neve, na qual cada respondente foi convidado a compartilhar o questionário com outras três pessoas de perfil semelhante, ampliando o alcance da amostra.

&ensp; A análise das respostas revelou cinco principais insights:

1. **Transparência reduz ansiedade** – Falta de clareza sobre posição na fila, quantidade de ingressos disponíveis e taxas adicionais gera insegurança. Mostrar dados antes e durante a compra aumenta a confiança.

2. **Fluxo de compra estável é essencial** – Problemas técnicos, como perda de posição na fila ou redirecionamentos errados, prejudicam a experiência. Os usuários querem um processo previsível, sem depender de manter a página aberta.

3. **Experiência mobile é ponto fraco** – Navegação inconsistente entre site e aplicativo no celular impede compras e causa abandono. É necessário garantir um fluxo responsivo e contínuo.

4. **Usabilidade simplificada aumenta conversão** – Menos etapas, login prévio e aplicação de boas práticas (como a "regra dos 3 cliques") tornam o processo mais atrativo.

5. **Checkout rápido e integrado é diferencial** – Integração com Google Pay e Apple Pay, além de preços finais claros, agiliza a compra e evita desistências.

&ensp; Além dos insights qualitativos, a pesquisa quantitativa testou hipóteses sobre o comportamento do consumidor, revelando que:

- O abandono nem sempre ocorre por espera na fila, mas principalmente por má usabilidade e falhas no pagamento.

- A falta de feedback durante a compra é um gatilho forte para desistência.

- Usuários tendem a ser persistentes, retornando a sites problemáticos quando desejam muito o ingresso, mas essa resiliência não representa lealdade.

### Análise Quantitativa

**Objetivos**

&nbsp;&nbsp;&nbsp;&nbsp; A análise quantitativa visa validar hipóteses sobre as causas de frustração e abandono de carrinho, incluindo tolerância a filas virtuais, reação a erros no sistema e fidelidade a plataformas instáveis.

**Metodologia**

A análise baseia-se em dados coletados através de questionário online estruturado com:
- Perguntas de múltipla escolha
- Escala de avaliação (1 a 5) 
- Binárias (Sim/Não)
- Duas perguntas abertas

**Amostra:** 40 respostas, predominantemente jovens de 18-24 anos (57,5%) e estudantes.

**Limitação:** 

&nbsp;&nbsp;&nbsp;&nbsp; Dado o tamanho e o perfil demográfico específico da amostra, os resultados devem ser interpretados como tendências indicativas e não como uma representação estatisticamente conclusiva de toda a população de compradores de ingressos. As conclusões são mais representativas do público jovem e estudante.

**Análise e Validação de Hipóteses**

&nbsp;&nbsp;&nbsp;&nbsp; A seguir, cada hipótese é confrontada com os dados coletados na pesquisa.

&nbsp;&nbsp;&nbsp;&nbsp;**Hipótese 1:** Usuários não voltam a tentar comprar ingressos que não conseguiram de primeira.

&nbsp;&nbsp;&nbsp;&nbsp; **Pergunta Chave:** "De 1 a 5, qual a chance de você voltar a tentar comprar um ingresso que você não conseguiu da primeira vez?"

| Avaliação da Chance | Nº de Respostas | Percentual |
|---------------------|-----------------|------------|
| Baixa (Nota 1 ou 2) | 14              | 35%        |
| Neutra (Nota 3)     | 12              | 30%        |
| Alta (Nota 4 ou 5)  | 14              | 35%        |

&nbsp;&nbsp;&nbsp;&nbsp; **Conclusão:** Hipótese Refutada

&nbsp;&nbsp;&nbsp;&nbsp; *Justificativa:* A afirmação de que os usuários "não voltam a tentar" é incorreta. Apenas um terço da amostra (35%) demonstra baixa probabilidade de tentar novamente. A maioria (65%) tem uma chance neutra ou alta de persistir na compra, indicando que o abandono na primeira tentativa não é definitivo.

&nbsp;&nbsp;&nbsp;&nbsp; **Hipótese 2:** Usuários deixam de comprar ingressos caso lidem com erros sem feedbacks no site.

&nbsp;&nbsp;&nbsp;&nbsp; **Pergunta Chave:** "De 1 a 5, quanto você se incomoda com a falta de feedback durante a compra?"

| Nível de Incômodo   | Nº de Respostas | Percentual |
|---------------------|-----------------|------------|
| Alto (Nota 4 ou 5)  | 27              | 67,5%      |
| Baixo a Médio (1-3) | 13              | 32,5%      |

&nbsp;&nbsp;&nbsp;&nbsp; **Conclusão:** Hipótese Confirmada

&nbsp;&nbsp;&nbsp;&nbsp; *Justificativa:* Mais de dois terços dos usuários (67,5%) relatam sentir um alto nível de incômodo com a falta de feedback. Um grau tão elevado de frustração é um forte indicador de que essa falha de comunicação é um gatilho significativo para o abandono da compra.

&nbsp;&nbsp;&nbsp;&nbsp; **Hipótese 3:** Usuários abandonam a compra quando a fila virtual ultrapassa 5 minutos.

&nbsp;&nbsp;&nbsp;&nbsp; **Pergunta Chave:** "Qual o tempo máximo que você considera tolerável em uma fila online?"

| Tempo Máximo Tolerável | Nº de Respostas | Percentual |
|-----------------------|-----------------|------------|
| Até 5 minutos ou menos| 20              | 50%        |
| Mais de 5 minutos     | 20              | 50%        |

&nbsp;&nbsp;&nbsp;&nbsp; Conclusão: Hipótese Parcialmente Confirmada

&nbsp;&nbsp;&nbsp;&nbsp; **Justificativa:** Os dados dividem a amostra exatamente ao meio. Para 50% dos usuários, uma fila superior a 5 minutos é, de fato, um limite para a tolerância. Contudo, para os outros 50%, a espera pode ser maior. Portanto, embora 5 minutos seja um ponto crítico, não é uma regra universal de abandono.

&nbsp;&nbsp;&nbsp;&nbsp; **Hipótese 4:** O principal motivo do abandono de compras de ingressos online é a demora nas filas.

&nbsp;&nbsp;&nbsp;&nbsp; **Pergunta Chave:** "Qual o principal motivo pelo qual você já desistiu de comprar um ingresso online?"

| Principal Motivo do Abandono | Nº de Respostas | Percentual |
|-----------------------------|-----------------|------------|
| Usabilidade ruim            | 14              | 35%        |
| Complicações no pagamento   | 12              | 30%        |
| Tempo de espera (fila)      | 6               | 15%        |
| Falta de feedback           | 2               | 5%         |
| Não se aplica / Não respondeu| 6              | 15%        |

&nbsp;&nbsp;&nbsp;&nbsp; Veredito: Hipótese Refutada

&nbsp;&nbsp;&nbsp;&nbsp; **Justificativa:** A demora na fila aparece como o terceiro motivo mais relevante, responsável por apenas 15% das desistências. Os verdadeiros vilões, segundo a amostra, são a usabilidade ruim do site (35%) e as complicações no pagamento (30%), que somados representam 65% das causas de abandono.

&nbsp;&nbsp;&nbsp;&nbsp; **Hipótese 5:** Usuários apresentam resistência em comprar ingressos em sites que já caíram pouco antes da finalização da compra.

&nbsp;&nbsp;&nbsp;&nbsp; **Pergunta Chave:** "Você compra em sites que já apresentaram instabilidade no passado?"

| Resposta | Nº de Respostas | Percentual |
|----------|-----------------|------------|
| Sim      | 21              | 52,5%      |
| Não      | 19              | 47,5%      |

&nbsp;&nbsp;&nbsp;&nbsp; **Conclusão:** Hipótese Refutada

&nbsp;&nbsp;&nbsp;&nbsp; *Justificativa:* Contrariando a hipótese, uma ligeira maioria dos usuários (52,5%) afirma que volta a comprar em sites mesmo após experiências de instabilidade. Isso sugere que a "resistência" não é o comportamento dominante e que a necessidade do ingresso pode superar a desconfiança na plataforma.

&nbsp;&nbsp;&nbsp;&nbsp; **Principais Insights e Conclusão**
A análise quantitativa revela um cenário diferente das suposições iniciais. Os pontos de maior atrito na jornada de compra de ingressos online não estão onde se esperava.

&nbsp;&nbsp;&nbsp;&nbsp; **O Problema não é a Espera, é a Experiência:** A demora na fila é um incômodo, mas os fatores que mais levam ao abandono são uma plataforma difícil de usar (má usabilidade) e falhas na etapa de pagamento. Melhorar a interface e a robustez do checkout é mais crítico do que otimizar a fila.

&nbsp;&nbsp;&nbsp;&nbsp; **Comunicar é Prevenir o Abandono:** A falta de feedback claro sobre erros ou o status da compra é uma fonte de enorme frustração. Manter o usuário informado é fundamental para retê-lo no fluxo.

&nbsp;&nbsp;&nbsp;&nbsp; **O Consumidor é Resiliente, mas não Fiel:** Os usuários demonstram persistência: tentam novamente após uma falha e até retornam a sites problemáticos. Essa resiliência, contudo, não deve ser confundida com lealdade. É uma tolerância nascida da necessidade, que pode ser rapidamente perdida se um concorrente oferecer uma experiência mais fluida.

&nbsp;&nbsp;&nbsp;&nbsp; Em suma, o foco para otimização de plataformas de ingressos deve ser na clareza, simplicidade e confiabilidade do fluxo de compra, especialmente na usabilidade da interface e na finalização do pagamento.

### Análise qualitativa

**Problemas Enfrentados no Processo de Compra**

&ensp; Para identificar os principais desafios vivenciados pelos usuários de plataformas de venda de ingressos, foi realizada uma pesquisa qualitativa com perguntas direcionadas sobre experiências negativas:

> O que mais te frustrou na compra de ingressos?

> Houve algum momento que você se sentiu confuso ou perdido durante a compra? Se sim, qual?

&ensp; A análise das respostas permitiu mapear os principais problemas relatados pelos participantes, apresentados a seguir.

##### Análise Detalhada:

- **Problemas Técnicos e de Plataforma**: Vários usuários relataram falhas no funcionamento do sistema durante a compra, como redirecionamentos indevidos entre site e aplicativo no celular, recarregamento de página que resultou em perda de acesso aos ingressos e problemas na atualização do número da fila.

- **Gestão e Comunicação da Fila**: A insatisfação com a posição na fila foi um dos tópicos mais citados. Muitos apontaram a falta de clareza sobre a quantidade de ingressos disponíveis em relação ao número de pessoas na fila, além da perda de posição após atualizar a página.

- **Usabilidade e Experiência do Usuário (UX)**: Foi mencionada dificuldade para compreender a interface e navegar pela plataforma, especialmente em dispositivos móveis. Problemas como dificuldade de visualizar a posição no estádio e tipos de ingresso com descrições confusas (ex.: diferença entre “VIP” e “Premium” sem explicação) mostram a necessidade de aprimorar a usabilidade e a comunicação visual/informativa.

- **Clareza na Informação do Produto**: Alguns usuários relataram confusão sobre o que exatamente estavam comprando, principalmente por falta de informações claras sobre categorias de ingressos e localizações. 

##### Sugestão de Melhoria:

- **Otimizar a Estabilidade da Plataforma**: Investir em melhorias técnicas que previnam quedas ou comportamentos inesperados, como redirecionamentos errados entre site e aplicativo, falhas na atualização da fila e perda de posição após recarregar a página.

- **Aprimorar o Sistema de Filas**: Implementar transparência sobre a quantidade de ingressos disponíveis versus pessoas na fila e garantir que a posição do usuário não seja perdida em atualizações de página.

- **Reforçar a Clareza das Informações dos Ingressos**: Criar descrições objetivas e comparativas para cada tipo de ingresso (ex.: “VIP” x “Premium”) e melhorar a visualização dos assentos e setores do estádio, evitando confusão no momento da escolha.

- **Aprimorar a Experiência Visual e de Navegação**: Redesenhar partes da interface para que a posição no estádio e as etapas da compra fiquem mais claras, com feedback visual em tempo real para cada ação do usuário.

**Sugestões para Melhoria dos Serviços**

&ensp; Para identificar quais mudanças e funcionalidades os usuários gostariam de ver implementadas, foi aplicada uma pesquisa com questões focadas em expectativas e percepções:

> O que você esperaria de uma plataforma ideal?

> Na sua última experiência você sentiu falta de alguma ferramenta por parte da plataforma? Se sim, qual?

> Se você pudesse mudar algo no processo de compra, o que seria?

&ensp; A análise das respostas revelou um conjunto de sugestões e oportunidades de aprimoramento, apresentadas a seguir.

##### Análise Detalhada:

- **Feedback em Tempo Real e Comunicação Clara**: Os usuários desejam receber informações constantes sobre o que está acontecendo no processo de compra, como movimentação na fila, status da transação e notificações de ações necessárias.

- **Transparência e Antecipação de Informações**: Há uma demanda por visualizar dados da fila antes de entrar, preços já com taxas inclusas e coleta de informações pessoais antes do momento crítico da compra.

- **Facilidade de Uso e Jornada Simplificada**: Foram citadas expectativas de uma usabilidade mais simples, seguindo boas práticas de UX como a regra dos 3 cliques, minimizando etapas e permitindo login prévio. 

- **Integração e Conveniência no Pagamento**: Integração com métodos de pagamento rápidos (Google Pay, Apple Pay) e ausência de surpresas com taxas são pontos importantes para agilizar e facilitar a conversão no checkout.

- **Funcionalidades Extras e Valor Agregado**: Os participantes sugeriram recursos adicionais como reserva de ingressos, revenda dentro da própria plataforma, escolha de assento com visão 360º do local e cobertura de notícias do evento.

##### Sugestão de Melhoria:

- **Implementar Feedback em Tempo Real**: Desenvolver um sistema de notificações e mensagens no fluxo de compra que informe o usuário sobre mudanças na fila, confirmação de ações e status de pagamento, reduzindo a incerteza durante o processo.

- **Aumentar a Transparência e Antecipar Etapas**: Permitir que o usuário visualize a posição e o tamanho da fila antes de entrar, coletar dados pessoais antes da compra e exibir valores já com taxas inclusas. Isso prepara o cliente e reduz a pressão durante o momento crítico.

- **Simplificar a Jornada de Compra (UX)**: Reduzir o número de cliques necessários para finalizar a compra, implementar login prévio e revisar o fluxo seguindo boas práticas de usabilidade como a regra dos 3 cliques, garantindo navegação intuitiva em desktop e mobile.

- **Integrar Métodos de Pagamento Rápidos**: Adicionar suporte nativo a Google Pay e Apple Pay, bem como outras carteiras digitais, para agilizar o checkout e aumentar a taxa de conversão.

- **Oferecer Funcionalidades Diferenciais**: Incluir recursos como reserva prévia, revenda de ingressos dentro da própria plataforma, visualização 360º dos assentos e cobertura de notícias sobre o evento, aumentando o valor percebido e o engajamento do usuário.
