
# Pasta `pkg`

Esta pasta contém código que pode ser seguramente importado e reutilizado por outros projetos externos.

## Padrão de Estrutura

Crie subpastas aqui para agrupar pacotes por funcionalidade. Por exemplo:

- `pkg/logger/`: Um pacote de logging configurável.
- `pkg/config/`: Utilitários para carregar e gerenciar configurações.
- `pkg/database/`: Funções para estabelecer e gerenciar conexões com o banco de dados.

**Atenção:** Pense bem antes de colocar algo aqui. Se o código é específico para este microsserviço, ele pertence à pasta `internal`. Use a pasta `pkg` para código verdadeiramente genérico e compartilhável.
