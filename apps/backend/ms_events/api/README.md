
# Pasta `api`

Esta pasta contém os arquivos de contrato e definição da sua API, como especificações OpenAPI/Swagger, arquivos gRPC `.proto`, ou esquemas JSON.

## Padrão de Estrutura

Organize os arquivos por versão da API:

- `api/v1/swagger.yaml`: Especificação OpenAPI para a v1 da API.
- `api/v2/user.proto`: Arquivo de definição gRPC para o serviço de usuário na v2.

Manter esses arquivos aqui separa a **definição** da API da sua **implementação** (que fica em `internal/api/`).
