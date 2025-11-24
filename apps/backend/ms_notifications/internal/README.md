
# Pasta `internal`

Esta pasta contém todo o código privado da aplicação que não deve ser importado por outros projetos Go.

## Padrão de Estrutura

A estrutura dentro de `internal` segue os princípios da **Clean Architecture**:

- `internal/api/`: Contém os handlers (controllers), rotas, e DTOs (Data Transfer Objects) responsáveis por interagir com o mundo externo via HTTP, gRPC, etc.
- `internal/usecase/`: Contém os casos de uso que orquestram a lógica de negócio da aplicação. Eles atuam como uma ponte entre os handlers e as entidades de domínio.
- `internal/domain/`: Contém as entidades de negócio principais e a lógica de domínio mais pura. Esta camada não depende de nenhuma outra camada.

Qualquer outro código que seja específico deste microsserviço e não deva ser reutilizado externamente deve ser colocado aqui.
