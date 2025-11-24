# Diagrama de Classes de Domínio

## Introdução
<p align="justify">
&emsp;Um Diagrama de Classes é uma representação visual das principais entidades, atributos e relacionamentos de um sistema. Ele facilita o entendimento da estrutura e das regras de negócio, servindo como base para o desenvolvimento e comunicação entre equipes. Em projetos que utilizam arquitetura limpa e microserviços, o diagrama de classes é fundamental para garantir a separação de responsabilidades, promover a escalabilidade e facilitar a manutenção do código. Ao definir claramente as classes de domínio, o diagrama contribui para a criação de serviços independentes, coesos e alinhados com os requisitos do negócio.
</p>

## Diagrama de Classes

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

## Descrição das Classes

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

## Relacionamentos entre as Classes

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
