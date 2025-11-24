
# Pasta `usecase` (`internal/usecase`)

Esta pasta contém os casos de uso da aplicação. Ela orquestra o fluxo de dados entre a camada de interface (handlers) e a camada de domínio (entidades).

## Princípios

1.  **Orquestração:** Um caso de uso implementa uma funcionalidade específica do sistema (ex: "Criar Usuário", "Calcular Frete").
2.  **Dependências:** Depende da camada de `domain`, mas não da camada de `api` ou `frameworks`.
3.  **Interfaces:** Define interfaces para as dependências externas que precisa (como repositórios de banco de dados), que são implementadas na camada de infraestrutura.

## Padrão de Estrutura

Agrupe os arquivos por funcionalidade ou caso de uso:

- `usecase/user/create_user.go`
- `usecase/user/get_user.go`
- `usecase/order/place_order.go`
