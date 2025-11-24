# Modelagem


## Introdução
&emsp;A modelagem do sistema é detalhada nesta seção através de três visões UML complementares, que juntas fornecem um entendimento completo da arquitetura e do comportamento da solução. A análise começa com o Diagrama de Casos de Uso, que estabelece "o quê" o sistema faz, mapeando suas principais funcionalidades e a interação com os usuários. A partir dessa base funcional, o Diagrama de Classes aprofunda a visão estrutural, definindo "os blocos de construção" do sistema, as classes, suas responsabilidades e como elas se conectam. Finalmente, os Diagramas de Sequência dão vida a essa estrutura, mostrando "como" esses blocos colaboram dinamicamente para executar os cenários descritos nos casos de uso, revelando a troca de mensagens entre objetos em tempo de execução.


## Diagrama de Casos de Uso e Suas Descrições
A seguir, são detalhados os Casos de Uso que definem os requisitos funcionais da plataforma sob a perspectiva do usuário. Esta abordagem permite modelar as interações essenciais que um ator realiza com o sistema para atingir um objetivo específico, garantindo que o desenvolvimento seja orientado ao valor entregue ao usuário final. Cada caso de uso representa uma funcionalidade completa, descrevendo o diálogo entre o ator e o sistema para alcançar um resultado observável.

Para esta plataforma, o principal ator identificado é o Cliente, que busca adquirir ingressos e gerenciar suas compras de forma autônoma e segura.

Cada caso de uso é documentado em um formato estruturado, contendo elementos como o ator principal, pré-condições, o cenário de sucesso principal que descreve o fluxo ideal, e as extensões, que tratam de fluxos alternativos e exceções. Os principais casos de uso do cliente que serão apresentados são:

CDU-CLI-01: Comprar Ingresso

CDU-CLI-02: Gerenciar Conta

CDU-CLI-03: Solicitar Cancelamento de Compra

CDU-CLI-04: Transferir Ingresso (Pela visão do cedente e recebedor)

### Relatório de Caso de Uso 1/4

* **Caso de Uso:** CDU-CLI-01: **Comprar Ingresso**
* **Ator Principal:** Cliente
* **Escopo:** Descreve o processo completo pelo qual um cliente busca, seleciona, reserva e paga por um ingresso em um evento disponível na plataforma.
* **Objetivo:** Garantir uma experiência de compra rápida, segura e confiável, atualizando o estoque em tempo real e gerando um ingresso digital válido.
* **Cenário de Sucesso Principal:**
    1.  Cliente encontra e seleciona um evento.
    2.  Escolhe o setor, a categoria e a quantidade de ingressos.
    3.  O sistema reserva os ingressos por um tempo limitado (iniciando um cronômetro).
    4.  Cliente se autentica (ou se cadastra).
    5.  Seleciona um método de pagamento e insere os dados.
    6.  O sistema processa a transação com um gateway de pagamento externo.
    7.  Após a aprovação, o sistema confirma a venda, baixa os ingressos do estoque, gera o QR Code e envia o ingresso para o e-mail e para a área "Meus Ingressos" do cliente.
* **Principais Extensões (Fluxos Alternativos):**
    * **Estoque esgotado:** O sistema informa a indisponibilidade em tempo real.
    * **Tempo de reserva expira:** Os ingressos voltam para o estoque e o cliente precisa reiniciar o processo.
    * **Pagamento recusado:** O sistema informa a recusa e permite que o cliente tente novamente com outro método de pagamento.
    * **Pico de acessos:** Ativação de uma fila virtual para gerenciar o tráfego.

---

### Relatório de Caso de Uso 2/4

* **Caso de Uso:** CDU-CLI-02: **Gerenciar Conta**
* **Ator Principal:** Cliente
* **Escopo:** Engloba as funcionalidades que permitem ao cliente acessar e gerenciar suas informações pessoais e seu histórico na plataforma.
* **Objetivo:** Fornecer autonomia ao cliente para consultar suas compras, acessar seus ingressos, atualizar dados cadastrais e gerenciar sua senha de forma segura.
* **Cenário de Sucesso Principal (Consultar Histórico):**
    1.  Cliente acessa a área de login e insere suas credenciais.
    2.  O sistema autentica o usuário com sucesso.
    3.  Cliente navega até a seção "Minha Conta" ou "Meus Ingressos".
    4.  O sistema exibe o histórico completo de compras.
    5.  Ao selecionar uma compra, o sistema exibe os detalhes e permite visualizar ou baixar os ingressos correspondentes.
* **Principais Extensões (Fluxos Alternativos):**
    * **Falha na autenticação:** O sistema nega o acesso e, após múltiplas tentativas, pode bloquear a conta temporariamente.
    * **Cliente não cadastrado:** O fluxo direciona o usuário para o processo de criação de conta.
    * **Esquecimento de senha:** O sistema oferece um fluxo seguro para redefinição de senha via e-mail.
    * **Alteração de dados:** O cliente pode editar e salvar suas informações de perfil.

---

### Relatório de Caso de Uso 3/4

* **Caso de Uso:** CDU-CLI-03: **Solicitar Cancelamento de Compra**
* **Ator Principal:** Cliente
* **Escopo:** Descreve o processo pelo qual um cliente pode solicitar o cancelamento de uma compra de ingresso, desde que esteja dentro da política de devolução do evento.
* **Objetivo:** Automatizar o processo de cancelamento, garantindo que as regras sejam aplicadas corretamente, o reembolso seja iniciado e os ingressos retornem ao estoque disponível.
* **Cenário de Sucesso Principal:**
    1.  Cliente acessa seu histórico de compras.
    2.  Localiza a compra e seleciona a opção "Cancelar".
    3.  O sistema verifica se a compra é elegível para cancelamento (baseado em regras de prazo).
    4.  Se for elegível, o sistema exibe os detalhes do reembolso e pede a confirmação do cliente.
    5.  Após a confirmação, o sistema invalida os ingressos, libera-os de volta ao estoque e envia uma requisição de estorno para o sistema de pagamento.
    6.  O cliente recebe uma notificação confirmando que o cancelamento foi processado.
* **Principais Extensões (Fluxos Alternativos):**
    * **Compra não elegível:** O sistema informa o motivo e não permite que o cliente prossiga.
    * **Falha na comunicação com o sistema de pagamento:** A compra fica com o status "Cancelamento Pendente" e a equipe administrativa é alertada para tratar o reembolso manualmente.

---

### Relatório de Caso de Uso 4/4

* **Caso de Uso:** CDU-CLI-04: **Transferir Ingresso**
* **Ator Principal:** Cliente (Dono do ingresso)
* **Escopo:** Define o processo seguro de transferência de titularidade de um ingresso de um cliente para outro.
* **Objetivo:** Oferecer flexibilidade ao usuário, permitindo que ele repasse um ingresso que não poderá usar, mantendo a segurança e a rastreabilidade da operação para evitar fraudes.
* **Cenário de Sucesso Principal:**
    1.  O **dono** do ingresso seleciona a opção "Transferir" em sua conta.
    2.  Ele insere o e-mail do **destinatário**.
    3.  O sistema envia um e-mail com um link de aceite para o destinatário e marca o ingresso como "Transferência Pendente".
    4.  O **destinatário** clica no link, se autentica (ou se cadastra) na plataforma.
    5.  Ele visualiza os detalhes do ingresso e clica em "Aceitar".
    6.  O sistema invalida o ingresso original do dono, gera um novo ingresso com um novo QR Code para o destinatário e notifica ambos sobre a conclusão da transferência.
* **Principais Extensões (Fluxos Alternativos):**
    * **Ingresso não permite transferência:** A opção não é exibida ou é bloqueada.
    * **Destinatário recusa a transferência:** O ingresso retorna ao status "Ativo" na conta do dono.
    * **Prazo para aceite expira:** A transferência é cancelada automaticamente.
    * **Dono cancela a transferência:** O dono pode cancelar a operação antes que o destinatário a aceite.


## Diagrama de Classes de Domínio

<p align="justify">
&emsp;Um Diagrama de Classes é uma representação visual das principais entidades, atributos e relacionamentos de um sistema. Ele facilita o entendimento da estrutura e das regras de negócio, servindo como base para o desenvolvimento e comunicação entre equipes. Em projetos que utilizam arquitetura limpa e microserviços, o diagrama de classes é fundamental para garantir a separação de responsabilidades, promover a escalabilidade e facilitar a manutenção do código. Ao definir claramente as classes de domínio, o diagrama contribui para a criação de serviços independentes, coesos e alinhados com os requisitos do negócio.
</p>

### Diagrama de Classes

```mermaid
classDiagram
    class Event {
        +ID: string
        +Name: string
        +Description: string
        +Date: IsoDate
        +IsPublicLocation: bool
        +Location: EventLocation
        +Tags: []string
        +CreatedAt: IsoDate
        +UpdatedAt: IsoDate
        +ItsPublic: bool
        +OrganizerID: string
        +Status: string
    }

    class IsoDate {
        +Date: string
    }

    class EventLocation {
        +Latitude: float64
        +Longitude: float64
        +Address: string
        +City: string
        +State: string
        +Country: string
        +PostalCode: string
        +Note: string
        +Number: string
        +Complement: string
    }

    class EmailNotification {
        +ID: int
        +Subject: string
        +Text: string
        +To: []EmailAddress
        +CC: []EmailAddress
        +BCC: []EmailAddress
        +ScheduledAt: *time.Time
        +SentAt: *time.Time
        +ProviderMessageID: *string
        +MessageStatus: Status
        +Error: *string
        +CreatedAt: time.Time
        +UpdatedAt: time.Time
    }

    class EmailAddress {
        +string
    }

    class User {
        +ID: int
        +Name: string
        +Email: string
        -Password: string
        +Cpf: string
        +Birthdate: time.Time
    }

    class Ticket {
        +ID: string
        +EventID: string
        +UserID: string
        +Seat: Seat
        +Price: float64
        +Status: string
    }

    class Order {
        +ID: string
        +UserID: string
        +Tickets: []string
        +TotalAmount: float64
        +Status: string
        +CreatedAt: time.Time
    }

    class Seat {
        +Section: string
        +Row: string
        +Number: string
    }

    class Payment {
        +ID: string
        +OrderID: string
        +Amount: float64
        +PaymentMethod: string
        +Status: string
        +TransactionID: string
        +CreatedAt: time.Time
        +UpdatedAt: time.Time
    }

    Event "1" --* "*" IsoDate : has
    Event "1" --* "1" EventLocation : has
    EmailNotification "1" -- "*" EmailAddress : has
    Order "1" -- "*" Ticket : contains
    Ticket "1" -- "1" Seat : has
    Payment "1" -- "1" Order : for
    User "1" -- "*" Order : places
    User "1" -- "*" Ticket : owns
    Event "1" -- "*" Ticket : for
```

### Descrição das Classes

#### Event:
&emsp;**Descrição:** O objeto Event é responsável por armazenar as informações básicas de um evento e contém 3 objetos de IsoDate que são "CreatedAt", "UpdatedAt" e "Date".

#### IsoDate:
&emsp;**Descrição:** O objeto IsoDate é responsável por armazenar datas no formato ISO 8601. Ele é o que chamamos de Value Object e term como objetivo garantir a consistência e a validação das datas em todo o sistema.

#### EventLocation:
&emsp;**Descrição:** O objeto EventLocation é responsável por armazenar as informações de localização de um evento, incluindo latitude, longitude, endereço e outros detalhes relevantes.

#### EmailNotification:
&emsp;**Descrição:** O objeto EmailNotification é responsável por armazenar as informações de uma notificação por email, incluindo destinatários, assunto, texto e status do envio.

#### EmailAddress:
&emsp;**Descrição:** O objeto EmailAddress é um tipo personalizado que representa um endereço de email válido.

#### User:
&emsp;**Descrição:** O objeto User é responsável por armazenar as informações de um usuário, incluindo nome, email, senha, CPF e data de nascimento.

#### Ticket:
&emsp;**Descrição:** O objeto Ticket é responsável por armazenar as informações de um ingresso, incluindo o ID do evento, ID do usuário, assento, preço e status.

#### Order:
&emsp;**Descrição:** O objeto Order é responsável por armazenar as informações de um pedido, incluindo o ID do usuário, ingressos, valor total, status e data de criação.

#### Seat:
&emsp;**Descrição:** O objeto Seat é responsável por armazenar as informações de um assento, incluindo seção, fila e número.

#### Payment:
&emsp;**Descrição:** O objeto Payment é responsável por armazenar as informações de um pagamento, incluindo o ID do pedido, valor, método de pagamento, status, ID da transação e datas de criação e atualização.

### Relacionamentos entre as Classes

*   **Event "1" -- "*" IsoDate : has**
    *   Um `Evento` possui múltiplas datas no formato `IsoDate`: a data do evento (`Date`), a data de criação (`CreatedAt`) e a data de atualização (`UpdatedAt`).

*   **Event "1" -- "1" EventLocation : has**
    *   Cada `Evento` está associado a uma `Localização do Evento`, que detalha o endereço e as coordenadas geográficas.

*   **EmailNotification "1" -- "*" EmailAddress : has**
    *   Uma `Notificação por Email` pode ser enviada para múltiplos `Endereços de Email`, incluindo destinatários principais (To), em cópia (CC) and em cópia oculta (BCC).

*   **Order "1" -- "*" Ticket : contains**
    *   Um `Pedido` pode conter múltiplos `Ingressos`, representando uma única transação de compra.

*   **Ticket "1" -- "1" Seat : has**
    *   Cada `Ingresso` corresponde a um `Assento` específico, com detalhes de seção, fila e número.

*   **Payment "1" -- "1" Order : for**
    *   Um `Pagamento` é realizado para um único `Pedido`, liquidando o valor da compra.

*   **User "1" -- "*" Order : places**
    *   Um `Usuário` pode realizar múltiplos `Pedidos` no sistema.

*   **User "1" -- "*" Ticket : owns**
    *   Um `Usuário` pode possuir múltiplos `Ingressos` para diferentes eventos.

*   **Event "1" -- "*" Ticket : for**
    *   Um `Evento` disponibiliza múltiplos `Ingressos` para venda.

## Diagrama de Sequência UML

Após a definição das funcionalidades através dos Casos de Uso, é fundamental detalhar como o sistema irá, de fato, executar essas operações. Para visualizar o comportamento dinâmico e a colaboração entre os componentes de software, utilizamos o Diagrama de Sequência UML. Cada diagrama funciona como um roteiro visual, ilustrando passo a passo a troca de mensagens entre os diferentes objetos e atores ao longo do tempo para realizar um cenário específico.

A principal função destes diagramas no contexto deste relatório é traduzir os cenários textuais dos Casos de Uso (como o "Fluxo Básico" e as "Extensões") em um modelo formal de interação. Ao fazer isso, não apenas validamos que a arquitetura proposta é capaz de suportar as funcionalidades requeridas, mas também fornecemos uma especificação clara e sem ambiguidades para a equipe de desenvolvimento. Os diagramas a seguir representam os fluxos de trabalho mais críticos da perspectiva do cliente, detalhando como o sistema responde a cada uma de suas ações.

---

### 1. Descrição do Diagrama: Comprar Ingresso 
![Diagrama de Sequência - Comprar Ingresso](assets/compraingresso.png)
(CDU-CLI-01)
* **Objetivo:** O diagrama ilustra o processo completo de um cliente comprando um ingresso na plataforma. Ele detalha a sequência de interações desde a seleção do evento até a confirmação do pagamento e o recebimento do ticket digital.
* **Participantes:**
    * **Cliente:** O ator que inicia e conduz o processo de compra.
    * **InterfaceUsuario (UI):** A camada de apresentação (site ou aplicativo) com a qual o cliente interage.
    * **ServidorAplicacao:** O sistema backend que processa as regras de negócio, como controle de estoque e lógica de pagamento.
    * **BancoDeDados (DB):** O sistema que armazena informações sobre eventos, estoque e compras.
    * **SistemaPagamento:** O serviço externo que processa a transação financeira.
* **Fluxo dos Eventos:** O cliente seleciona um evento, escolhe os ingressos e o sistema os reserva temporariamente. Após a autenticação (se necessária), o cliente insere os dados de pagamento. O servidor envia a transação para o sistema de pagamento externo. Com a aprovação, o servidor efetiva a compra no banco de dados, gera o ingresso com QR Code e o disponibiliza ao cliente através da interface.
* **Fluxos Alternativos:** O diagrama também cobre cenários como pagamento recusado, falha de comunicação com o sistema de pagamento e a expiração do tempo de reserva do ingresso, que o libera de volta ao estoque.

---

### 2. Descrição do Diagrama: Gerenciar Conta (CDU-CLI-02)
![Diagrama de Sequência - Gerenciar Conta](assets/gerenciarconta.png)

* **Objetivo:** O diagrama descreve as interações comuns de gerenciamento de conta. O fluxo principal foca no processo de login e consulta do histórico de compras, enquanto os fluxos alternativos cobrem o cadastro, a falha de login e a recuperação de senha.
* **Participantes:**
    * **Cliente:** O usuário que deseja acessar e gerenciar sua conta.
    * **InterfaceUsuario (UI):** A camada de apresentação onde o cliente insere seus dados.
    * **ServidorAplicacao:** O backend que gerencia a autenticação e o acesso aos dados.
    * **BancoDeDados (DB):** Armazena as informações de credenciais, dados pessoais e histórico de compras.
* **Fluxo dos Eventos:** O cliente insere suas credenciais na interface, que são validadas pelo servidor junto ao banco de dados. Após o login bem-sucedido, o cliente pode navegar para sua área pessoal e solicitar seu histórico de compras. O servidor busca essas informações e as exibe na interface.
* **Fluxos Alternativos:** O diagrama representa o que acontece em caso de falha de login (credenciais inválidas), o fluxo para um novo usuário se cadastrar na plataforma e o processo de recuperação de senha via e-mail.

---

### 3. Descrição do Diagrama: Solicitar Cancelamento de Compra (CDU-CLI-03)
![Diagrama de Sequência - Cancelamento de Compra](assets/cancelamentocompra.png)

* **Objetivo:** O diagrama detalha o processo de um cliente solicitando o cancelamento de uma compra. O fluxo inclui a verificação de elegibilidade com base nas políticas do evento, o processamento do cancelamento e a comunicação com o sistema de pagamento para o estorno.
* **Participantes:**
    * **Cliente:** O ator que deseja cancelar uma compra realizada.
    * **InterfaceUsuario (UI):** Onde o cliente localiza sua compra e inicia a solicitação.
    * **ServidorAplicacao:** O backend que aplica as regras de cancelamento e orquestra o processo.
    * **BancoDeDados (DB):** Armazena o status da compra e o estoque de ingressos.
    * **SistemaPagamento:** O serviço externo responsável por processar o reembolso.
* **Fluxo dos Eventos:** O cliente seleciona a opção de cancelar uma compra. O servidor verifica se a solicitação está dentro das regras (prazo, política do evento). Se for elegível, o cliente confirma a ação. O servidor então invalida os ingressos, libera o estoque no banco de dados e envia uma requisição de estorno ao sistema de pagamento, notificando o cliente do sucesso da operação.
* **Fluxos Alternativos:** O diagrama mostra o que acontece se a compra não for elegível para cancelamento (o sistema informa o motivo) e o que ocorre se houver uma falha na comunicação com o sistema de pagamento (a compra fica com status "Pendente").

---

### 4. Descrição do Diagrama: Transferir Ingresso - Visão de Quem Envia (Parte 1)
![Diagrama de Sequência - Transferência (Visão do Dono)](assets/transferenciadono.png)

* **Objetivo:** Este diagrama foca exclusivamente nas ações do dono do ingresso para iniciar o processo de transferência. Ele mostra desde a seleção do ingresso até o momento em que o convite é enviado e o processo fica pendente.
* **Participantes:**
    * **Cliente (Dono):** O proprietário atual do ingresso que inicia o processo.
    * **InterfaceUsuario (UI):** A interface usada pelo dono.
    * **ServidorAplicacao:** O backend que gerencia o início da transferência.
    * **BancoDeDados (DB):** Armazena o status do ingresso.
* **Fluxo dos Eventos:** O dono, já autenticado, seleciona um ingresso e a opção "Transferir". O sistema verifica se a transferência é permitida. Se for, o dono insere o e-mail do destinatário e confirma. O servidor então marca o ingresso como "Transferência Pendente" no banco de dados e dispara um e-mail com um link de convite para o destinatário. A interface confirma ao dono que o processo foi iniciado e agora aguarda a ação do destinatário.
* **Fluxos Alternativos:** O fluxo alternativo principal é o ingresso não ser elegível para transferência, caso em que o sistema informa o dono e encerra a operação.

---

### 5. Descrição do Diagrama: Transferir Ingresso - Visão de Quem Recebe (Parte 2)
![Diagrama de Sequência - Transferência (Visão do Destinatário)](assets/transferenciadestinatario.png)
* **Objetivo:** Este diagrama foca nas ações do destinatário, começando do momento em que ele interage com o convite recebido. Ele detalha o fluxo de aceite ou recusa do ingresso e as ações do sistema para finalizar a transferência.
* **Participantes:**
    * **Cliente (Destinatário):** A pessoa que recebe o convite para aceitar o ingresso.
    * **InterfaceUsuario (UI):** A interface usada pelo destinatário.
    * **ServidorAplicacao:** O backend que finaliza ou cancela a transferência.
    * **BancoDeDados (DB):** Onde os dados de titularidade do ingresso são efetivamente alterados.
* **Fluxo dos Eventos:** O destinatário clica no link recebido por e-mail e é direcionado para a plataforma, onde precisa se autenticar. A interface exibe os detalhes do ingresso e solicita sua confirmação. Ao aceitar, o servidor invalida o ingresso original, gera um novo ingresso com um novo QR Code associado ao destinatário e o salva no banco de dados. Ambos os clientes são notificados da conclusão.
* **Fluxos Alternativos:** O diagrama mostra o que acontece se o destinatário recusar a transferência (o ingresso original é reativado na conta do dono). Também há uma nota indicando que a transferência é cancelada automaticamente se o prazo para aceite expirar.