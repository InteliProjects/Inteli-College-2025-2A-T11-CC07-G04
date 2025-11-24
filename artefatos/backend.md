# Back-end
&ensp; Este documento tem como objetivo apresentar a estrutura e a implementação do backend desenvolvido pelo grupo. Para isso, serão descritos os testes realizados no Postman de todos os endpoints implementados, uma matriz de rastreabilidade relacionando os requisitos funcionais atendidos por cada endpoint, além de um vídeo demonstrativo exibindo todas as funcionalidades do backend em execução.

## 1.Endpoints
&ensp; Nesta seção são apresentados os testes realizados no Postman de todos os endpoints implementados no backend. Cada teste é descrito com seu respectivo método, URL, finalidade e exemplo de resposta, com o objetivo de demonstrar o funcionamento do backend.

  #### 1.1 Criar evento

  * **Método:** POST
  * **URL:** `http://localhost:8082/v1/event`
  * **Descrição:** Cria um novo evento no sistema.
  * **Exemplo de corpo da requisição:**

    ```json
    {
      "date": "2025-08-29T11:59:00Z",
      "description": "string",
      "guest_list": [0],
      "is_public_attendees": true,
      "is_public_location": true,
      "its_public": true,
      "location": {},
      "name": "string",
      "organizer_id": "string",
      "tags": ["string"]
    }
    ```
  * **Exemplo de resposta:**
  ![Post Evento](assets/backend/postEvento.png)

    ```json
    { "message": "event created" }
    ```
  
  * **Requisição pelo Postman:**

  #### 1.2. Consultar evento por ID

  * **Método:** GET
  * **URL:** `http://localhost:8082/v1/event/:id`
  * **Descrição:** Retorna os dados de um evento específico.
  * **Exemplo de resposta:**

    ```json
    {
      "id": "944b1ec7-13fd-458c-ac57-5bc4ab961caa",
      "name": "string",
      "description": "string",
      "date": "2025-08-29T11:59:00Z"
    }
    ```
  
  * **Requisição pelo Postman:**
  ![Get Evento](assets/backend/getEvento.png)

  #### 1.3. Criar usuário

  * **Método:** POST
  * **URL:** `http://localhost:8081/v1/users`
  * **Descrição:** Cria um novo usuário no sistema.
  * **Exemplo de corpo da requisição:**

    ```json
    {
      "birthdate": "1990-01-01T00:00:00Z",
      "cpf": "12345678900",
      "email": "user@example.com",
      "name": "John Doe",
      "password": "password123"
    }
    ```
  * **Exemplo de resposta:**

    ```json
    { "message": "user created" }
    ```
  
  * **Requisição pelo Postman:**
  ![Post User](assets/backend/postUser.png)

  #### 1.4. Listar usuários

  * **Método:** GET
  * **URL:** `http://localhost:8081/v1/users`
  * **Descrição:** Retorna todos os usuários cadastrados.
  * **Exemplo de resposta:**

    ```json
    [
      { "id": 1, "name": "John Doe", "email": "user@example.com" }
    ]
    ```
  
  * **Requisição pelo Postman:**
  ![Get User](assets/backend/getUser.png)

  #### 1.5. Login

  * **Método:** POST
  * **URL:** `http://localhost:8081/v1/login`
  * **Descrição:** Realiza login de um usuário e retorna o token de autenticação.
  * **Exemplo de corpo da requisição:**

    ```json
    {
      "email": "user@example.com",
      "password": "password123"
    }
    ```
  * **Exemplo de resposta:**

    ```json
    { "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..." }
    ```
  
  * **Requisição pelo Postman:**
  ![Post Login](assets/backend/postLogin.png)

  #### 1.6. Obter perfil do usuário logado

  * **Método:** GET
  * **URL:** `http://localhost:8081/v1/me`
  * **Descrição:** Retorna os dados do usuário autenticado.
  * **Autenticação:** Token Bearer no header.
  * **Exemplo de resposta:**

    ```json
    {
      "id": 1,
      "name": "John Doe",
      "email": "user@example.com"
    }
    ```
  
  * **Requisição pelo Postman:**
  ![Get User](assets/backend/getUser.png)

  #### 1.7. Consultar usuário por ID

  * **Método:** GET
  * **URL:** `http://localhost:8081/v1/users/:id`
  * **Descrição:** Retorna os dados de um usuário específico.
  * **Exemplo de resposta:**

    ```json
    {
      "id": 1,
      "name": "John Doe",
      "email": "user@example.com"
    }
    ```
  
  * **Requisição pelo Postman:**
  ![Get user by Id](assets/backend/getUserById.png)

  #### 1.8. Deletar usuário

  * **Método:** DELETE
  * **URL:** `http://localhost:8081/v1/users/:id`
  * **Descrição:** Remove um usuário existente do sistema.
  * **Exemplo de resposta:**

    ```json
    { "message": "user deleted" }
    ```

  * **Requisição pelo Postman:**
  ![Delete user](assets/backend/deleteUser.png)

  #### 1.9. Atualizar senha do usuário

  * **Método:** PUT
  * **URL:** `http://localhost:8081/v1/users/:id/password/`
  * **Descrição:** Atualiza a senha de um usuário existente.
  * **Exemplo de corpo da requisição:**

    ```json
    {
      "new_password": "new_password123",
      "old_password": "password123"
    }
    ```
  * **Exemplo de resposta:**

    ```json
    { "message": "password updated" }
    ```
  
  * **Requisição pelo Postman:**
  ![Put senha](assets/backend/putSenhaUser.png)

## 2. Matriz de Rastreabilidade 
&ensp; Nesta seção são apresentados os requisitos funcionais definidos para o projeto, bem como a análise de quais já foram atendidos até o momento e quais ainda demandam implementação em etapas futuras.

| **Requisito Funcional**               | **Descrição**                                                                                                   | **Endpoints Relacionados**                                                    |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| RF02 – Processo de Compra dos Eventos | Permitir que os clientes comprem ingressos de forma segura e em tempo real.                                     | *(Ainda não implementado no backend atual)*                                   |
| RF03 – Acesso a Eventos Disponíveis   | Exibir aos usuários os eventos disponíveis para compra com base em sua pesquisa.                                | - `POST /v1/event` <br> - `GET /v1/event/:id`                                 |
| RF04 – Reserva Segura                 | Garantir que o ingresso selecionado seja reservado temporariamente para o usuário durante o processo de compra. | *(Ainda não implementado no backend atual)*                                   |
| RF05 – Login de Usuário               | Permitir o acesso de usuários cadastrados por meio de autenticação.                                             | - `POST /v1/login` <br> - `GET /v1/me` (retorna dados do usuário autenticado) |
| RF06 – Cadastro de Usuário            | Permitir que usuários criem uma conta.                                                                          | - `POST /v1/users`                                                            |
| RF07 – Vendas por Setor               | Permitir a venda de ingressos por setor e categoria, respeitando limites e cotas.                               | *(Ainda não implementado no backend atual)*                                   |
| RF08 – Atualização de Estoque         | Atualizar automaticamente o estoque após cada compra ou reserva expirada.                                       | *(Ainda não implementado no backend atual)*                                   |
| RF10 – Envio de Ingresso com QR Code  | Gerar e enviar ingresso digital com QR Code após confirmação do pagamento.                                      | *(Ainda não implementado no backend atual)*                                          |
| RF11 – Histórico de Compras           | Permitir que o usuário acesse histórico e visualize ingressos.                                                  | *(Ainda não implementado no backend atual)*                                          |
| RF13 – Cancelamento e Reembolso       | Permitir que o usuário solicite cancelamento e reembolso.                                                       | *(Ainda não implementado no backend atual)*                                          |
| RF14 – Transferência de Ingressos     | Permitir a transferência de ingressos para outro usuário.                                                       | *(Ainda não implementado no backend atual)*                                          |

&ensp; A matriz de rastreabilidade evidencia que os endpoints já implementados cobrem funcionalidades essenciais de autenticação e cadastro (RF05 e RF06), além da criação e consulta de eventos (RF03). Por outro lado, requisitos diretamente ligados ao processo de compra e manipulação de ingressos (RF02, RF04, RF07 e RF08) ainda não foram implementados no backend.
&ensp;Da mesma forma, funcionalidades complementares (RF10, RF11, RF13 e RF14) permanecem sem cobertura, devendo ser incluídas em versões futuras para garantir o atendimento completo dos requisitos.


&ensp; Para validação da integração do front e backend disponibilizamos o seguinte vídeo da aplicação sendo utilizada: https://drive.google.com/file/d/1WzR4pUN5BoCkwEHIwg_plJLjVFJAjt-P/view?usp=sharing

## Como execultar o projeto

## 1. Criar a Instância EC2

- **AMI:** Ubuntu (20.04 ou superior)  
- **Tipo:** t3.micro  
- **Security Groups:**  
  - Liberar as portas **TCP 8082 e 8084** para `0.0.0.0/0`  
  - Liberar a porta **TCP 22 (SSH)** para o seu IP  

## 2. Acessar a Instância

No terminal, conecte-se com sua chave:
```bash
ssh -i "sua-chave.pem" ubuntu@SEU_IP
```

Atualize pacotes:
```bash
sudo apt update && sudo apt upgrade -y
```

## 3. Configurar o GitHub

Gere uma chave SSH:
```bash
ssh-keygen -t ed25519 -C "seu_email@example.com"
```

Inicie o ssh-agent:
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Copie sua chave pública:
```bash
cat ~/.ssh/id_ed25519.pub
```

Adicione no GitHub em 👉 Configurações SSH.

## 4. Instalar o Docker e Docker Compose

Instale o Docker:
```bash
sudo apt install docker.io -y
```

Adicione seu usuário ao grupo docker:
```bash
sudo usermod -aG docker $USER
```
Faça logout e login novamente para aplicar.

Instale o Docker Compose:
```bash
sudo apt install docker-compose -y
```

## 5. Clonar o Repositório

```bash
git clone git@github.com:Inteli-College/2025-2A-T11-CC07-G04.git
cd 2025-2A-T11-CC07-G04
```

## 6. Configurar Credenciais AWS

Primerios passos:
1. Acesse o AWS Details do seu laboratório 
2. Clique no botão "AWS CLI: Show" 
3. Copie as credenciais mostradas, que terão uma estrutura similar a:

Crie um arquivo `.env` na raiz do projeto com este formato:
```bash
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_SESSION_TOKEN=...
AWS_REGION=us-east-1
```


## 7. Executar os Serviços

Na raiz do projeto:
```bash
sudo docker-compose up --build -d
```

Verifique se os contêineres estão ativos:
```bash
docker ps
```

## 8. Configurar o Front-end

O front precisa apontar para o IP público da EC2.

Vá para o diretório:
```bash
cd apps/frontend/src/utils
```

Edite apiConfig.ts:
```typescript
export const API_CONFIG = {
  userAPI: "http://SEU_IP:8084",
  eventsAPI: "http://SEU_IP:8082",
};
```

Reconstrua o front-end.

## 9. Testar a Aplicação

Após configurar, teste se as rotas estão funcionando:

**Testar API de Usuários (porta 8084)**
```bash
curl http://SEU_IP:8084/v1/users
```

**Testar API de Eventos (porta 8082)**
```bash
curl http://SEU_IP:8082/v1/event
```
