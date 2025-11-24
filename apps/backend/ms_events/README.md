# 📖 Guia de Deploy – Microserviço de Eventos

Este guia descreve os passos para rodar o **Microserviço de Eventos** em uma instância **EC2 Ubuntu (t3.micro)** na AWS.  
O microserviço utiliza **DynamoDB**, roda em **contêineres Docker** e expõe as portas **8082** (eventos) e **8084** (usuários/autenticação).

## 📑 Índice

- [1. Criar a Instância EC2](#1-criar-a-instância-ec2)
- [2. Acessar a Instância](#2-acessar-a-instância)
- [3. Configurar o GitHub](#3-configurar-o-github)
- [4. Instalar o Docker e Docker Compose](#4-instalar-o-docker-e-docker-compose)
- [5. Clonar o Repositório](#5-clonar-o-repositório)
- [6. Configurar Credenciais AWS](#6-configurar-credenciais-aws)
- [7. Executar os Serviços](#7-executar-os-serviços)
- [8. Configurar o Front-end](#8-configurar-o-front-end)
- [9. Testar a Aplicação](#9-testar-a-aplicação)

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

