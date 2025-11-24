
# Pasta `configs`

Esta pasta contém os arquivos de configuração do projeto, como `config.yaml`, `.env` ou `settings.json`.

## Padrão de Estrutura

Você pode ter diferentes arquivos de configuração para diferentes ambientes:

- `configs/development.yaml`
- `configs/production.yaml`
- `configs/default.yaml`

**Importante:** Nunca armazene segredos (senhas, chaves de API) diretamente nestes arquivos. Use variáveis de ambiente ou um serviço de gerenciamento de segredos para isso. Adicione esta pasta ao `.gitignore` se ela contiver informações sensíveis.
