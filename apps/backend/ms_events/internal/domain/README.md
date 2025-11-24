
# Pasta `domain` (`internal/domain`)

Esta pasta contém as entidades de negócio e a lógica de domínio mais pura do seu sistema. É o coração da Clean Architecture.

## Princípios

1.  **Independência:** Não depende de nenhuma outra camada (usecase, api, etc.).
2.  **Lógica de Negócio:** Contém as regras de negócio mais críticas e estáveis.
3.  **Entidades:** Define as `structs` que representam os conceitos centrais do seu sistema (ex: `User`, `Product`, `Order`).

## Padrão de Estrutura

Agrupe os arquivos por entidade ou agregado de domínio:

- `domain/user/user.go`
- `domain/user/repository.go` (interface do repositório)
- `domain/order/order.go`
- `domain/order/item.go`
