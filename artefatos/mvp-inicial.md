# MVP Inicial 

- **Sprint:** 1
- **Data:** 14/08/2025

## 1. Objetivo do Artefato
&ensp; Neste artefato, o grupo teve como objetivo desenvolver uma aplicação web contendo um CRUD básico, com rotas GET, POST, PUT e DELETE, além de um frontend para demonstração desse CRUD. Tanto o frontend quanto o backend foram implantados em instâncias distintas da AWS EC2, de forma integrada.

## 2. Aplicação Web – Implementação

### 2.1 Backend (EC2)
- **Linguagem/Framework:** Go 
- **Endpoints disponíveis:**
  #### 2.1.1. Listar usuários
    - **Método:** GET  
    - **URL:** `localhost:8080/v1/user/`  
    - **Descrição:** Retorna todos os usuários cadastrados.  
    - **Exemplo de resposta:**
    ```json
    [
      { "ID": 1, "Name": "Leonardo Ogata", "Age": 20 },
      { "ID": 2, "Name": "Vincius Testa", "Age": 22 },
      { "ID": 3, "Name": "Yanomã Fernandes", "Age": 20 }
    ]
    ```

  #### 2.1.2. Listar usuários
    - **Método:** GET  
    - **URL:** `localhost:8080/v1/user/:id`  
    - **Descrição:** Retorna um usuário específico pelo seu ID.  
    - **Exemplo de resposta:**
    ```json
    [
      { "ID": 1, "Name": "Leonardo Ogata", "Age": 20 }
    ]
    ```

  #### 2.1.3. Adiciona usuário
    - **Método:** POST  
    - **URL:** `localhost:8080/v1/user`  
    - **Descrição:** Adiciona um novo usuário ao banco de dados.  
    - **Exemplo de resposta:**
    ```json
    { "Name": "Yanomã Fernandes", "Age": 20 } true
    ```

  #### 2.1.4. Atualizar dados do usuário
    - **Método:** PUT  
    - **URL:** `localhost:8080/v1/user/:id`  
    - **Descrição:** Atualiza os dados de um usuário existente no banco de dados.  
    - **Exemplo de resposta:**
    ```json
    { "message": "user updated" }
    ```

  #### 2.1.5. Apagar usuário
    - **Método:** DELETE  
    - **URL:** `localhost:8080/v1/user/:id`  
    - **Descrição:** Remove um usuário existente do banco de dados.  
    - **Exemplo de resposta:**
    ```json
    { "message": "user deleted" }
    ```

- **Deploy na EC2:** 
  1. Conectar à instância EC2 via SSH.  
  2. Atualizar pacotes e instalar o Go.  
  3. Clonar o repositório do GitHub na EC2.  
  4. Acessar a pasta `apps/basica/backend`.  
  5. Compilar o projeto:  
    ```bash
    go build -o app ./cmd/api/main.go
    ```
  6. Executar o binário gerado:  
    ```bash
    ./app
    ```
  7. Configurar o serviço com **systemd** para execução em segundo plano. 


### 2.2 Frontend (EC2)
- **Tecnologias usadas:** Node.js
- **Local de hospedagem:** EC2
- **Link de acesso:** *(Não há URL pública disponível)*  

## 3. Testes com Postman
**Objetivo:** Validar o funcionamento das rotas do CRUD implementado. 
**Resultados:**
- **GET:**  
![GET All Users](./assets/printGetAllUsers.jpeg)
![GET User By Id](./assets/printGetUserById.jpeg)
- **POST:**  
![POST User](./assets/printPostUser.jpeg)
- **PUT:**  
![PUT User By Id](./assets/printPutUserById.jpeg)
- **DELETE:**  
![DELETE User By Id](./assets/printDeleteUserById.jpeg)

**Resumo:** Todos os testes do CRUD foram aprovados com sucesso. Para mais detalhes, o relatório completo dos testes pode ser acessado [aqui](./assets/AppBasicaM7.postman_collection.json)

## 4. Vídeo Demonstrativo
- **Link do vídeo:** https://drive.google.com/file/d/1ZawQBM8w78Vv79CHsRLQUpjokTgIqGkW/view?usp=sharing
- **Descrição do vídeo:** O vídeo demonstra a aplicação funcionando.

## 5. Considerações Finais
- **Status do MVP:** Funcional
- **Limitações:** Atualmente, o CRUD está limitado a operações básicas de usuário e não possui autenticação nem persistência em banco remoto.
- **Próximos passos:** Desenvolver um protótipo inicial da aplicação de venda de ingressos.
