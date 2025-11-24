
# Pasta `cmd`

Esta pasta contém os pontos de entrada (arquivos `main.go`) para os binários do seu projeto.

## Padrão de Estrutura

Cada subpasta dentro de `cmd` representa um executável diferente. Por exemplo:

- `cmd/api/main.go`: Ponto de entrada para o microsserviço da API principal.
- `cmd/worker/main.go`: Ponto de entrada para um processo de worker em segundo plano.

Isso mantém o código de inicialização separado da lógica de negócio e permite que seu repositório compile múltiplos binários.
