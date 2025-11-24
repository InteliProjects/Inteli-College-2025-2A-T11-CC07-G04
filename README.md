# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="artefatos/assets/readme/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
</p>

# Sistemas distribuídos

## Grupo 4 - G4lacticos

## Integrantes: 
<div align="center">
  <table>
    <tr>
      <td align="center"><a href="https://www.linkedin.com/in/leofischel/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/leonardoFischel.jpeg" alt=""></a></td>
      <td align="center"><a href="https://www.linkedin.com/in/leonardo-ogata-983b032b5/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/leonardoOgata.jpg" alt=""/></a></td>
      <td align="center"><a href="https://www.linkedin.com/in/pedro-henrique-prado-de-oliveira-7a11b5363/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/pedroOliveira.png" alt=""/></a></td>
       <td align="center"><a href="https://www.linkedin.com/in/pedro-pinheiro-rodrigues-b129b62b7/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/pedroPinheiro.jpeg"  alt=""/></a></td>
      <td align="center"><a href="https://www.linkedin.com/in/raul-rezende-szpak-642079186/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/raulSzpak.jpeg" alt=""/></a></td>
      <td align="center"><a href="https://www.linkedin.com/in/vinicius-testa-passos/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/viniciusTesta.jpeg" alt=""/></a></td>
      <td align="center"><a href="https://www.linkedin.com/in/yanom%C3%A3/"><img style="width:100px; height:100px; object-fit: cover;" src="artefatos/assets/readme/yanomaFernandes.png" alt=""/></a></td>
    </tr>
    <tr>
      <td align="center"><sub><b>Leonardo Fischel</b></sub></td>
      <td align="center"><sub><b>Leonardo Ogata</b></sub></td>
      <td align="center"><sub><b>Pedro Oliveira</b></sub></td>
      <td align="center"><sub><b>Pedro Pinheiro</b></sub></td>
      <td align="center"><sub><b>Raul Szpak</b></sub></td>
      <td align="center"><sub><b>Vinicius Testa</b></sub></td>
      <td align="center"><sub><b>Yanomã Fernandes</b></sub></td>
    </tr>
  </table>
</div>

## Professores:
### Orientador 
- <a href="https://www.linkedin.com/in/anacristinadossantos/">Ana Cristina Santos</a>
### Instrutores
- <a href="https://www.linkedin.com/in/andregodoichiovato/">André Godoi</a>
- <a href="https://www.linkedin.com/in/filipe-gon%C3%A7alves-08a55015b/">Filipe Gonçalves</a> 
- <a href="https://www.linkedin.com/in/francisco-escobar/">Francisco Escobar</a> 
- <a href="https://www.linkedin.com/in/lisane-valdo/">Lisane Valdo</a>
- <a href="https://www.linkedin.com/in/rodolfo-goya-6ab187/">Rodolfo Goya</a>
- <a href="https://www.linkedin.com/in/tmsasaki/">Tomaz Sasaki</a>

## 📝 Descrição

&ensp; O projeto de Sistemas distribuídos é o projeto do sétimo módulo do curso de Ciência da Computação do Inteli, no qual o grupo G4lacticos trabalhou em parceria com a Pulse Stage, com o objetivo de desenvolver uma aplicação web para venda de ingressos online, capaz de suportar grandes quantidades de acessos simultâneos.

## 📁 Estrutura de pastas

Dentre os arquivos presentes na raiz do projeto, definem-se:

- <b>readme.md</b>: arquivo que serve como guia e explicação geral sobre o projeto (o mesmo que você está lendo agora);

- <b>apps</b>: todas as aplicações do projeto, como frontend, backend e arquitetura do projeto;

- <b>artefatos</b>: aqui estão todos os documentos do projeto;

- <b>bash_scripts</b>: aqui estão scripts the deploy e que executam diversas tarefas;

## 🛠️ Tecnologias Utilizadas

### Backend
- **Linguagem:** Go (Golang) 1.23
- **Framework:** Gin (para API REST)
- **Swagger:** Documentação automática da API
- **Hospedagem:** AWS EC2

### Frontend  
- **Biblioteca:** React 18
- **Build Tool:** Vite
- **Roteamento:** React Router DOM
- **Estilização:** CSS3 responsivo
- **Containerização:** Docker + Docker Compose
- **Hospedagem:** AWS EC2 (Porta 8087)

### Arquitetura
- **VPC**: AZ única com subnets públicas e privadas
- **Networking**: Internet Gateway para acesso público, NAT Gateway para saída da subnet privada
- **Load Balancing**: Application Load Balancer (ALB) distribuindo tráfego para Auto Scaling Group
- **Compute**: Auto Scaling Group, mais instâncias Bastion e k6/Grafana
- **Storage**: 3 tabelas DynamoDB (users, events, tickets)
- **Messaging**: 3 filas SQS (notification, payment, order) com Dead Letter Queues
- **Monitoring**: CloudWatch logs/alarms, alertas SNS
- **Access**: Acesso baseado em SSH com Elastic IPs para instâncias bastion e k6

---
## Agora você verá como implementar este projeto

## Pré-requisitos
Rode no seu computador:
```bash
# docker
sudo snap install docker
sudo groupadd docker
sudo usermod -aG docker $USER
newgrp docker
sudo snap restart docker
```
```bash
# terraform
sudo snap install terraform --classic
```
```bash
# aws cli
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```
```bash
# kubectl
sudo snap install kubectl --classic
```
```bash
# helm
curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash
```

Limpe o repositório rodando o comando a seguir, **FUNDAMENTAL!**

Rode em `2025-2A-T11-CC07-G04`:
```bash
bash bash_scripts/clean_infra.sh
```


---

## 1. Docker images (NÃO RODAR!!!!!!!!!!!!!!!)

Construir imagens Docker dos 3 microserviços, publicar no Docker Hub, criar um cluster k3s (1 control plane + ASG de workers) e expor via ALB → ingress-nginx.

Essa etapa só deve ser realizada quando o microserviço for modificado! Além disso quando houver novos microserviços deve-se criar o repo novo do ms **MANUALMENTE NO DOCKER HUB!** Um repo por imagem de ms.

Rode de `2025-2A-T11-CC07-G04`:
```bash
bash bash_scripts/build_docker_images.sh
```

---

## 2. Configurar Credenciais AWS Learner Lab

### Passo 2.1: Obter Credenciais
1. Abra o AWS Academy Learner Lab
2. Clique em **Start Lab** e aguarde ficar verde
3. Clique em **AWS Details** → **Show AWS CLI**
4. Copie as credenciais exibidas

### Passo 2.2: Criar Arquivo de Ambiente
Na raiz do repo `2025-2A-T11-CC07-G04`, crie um arquivo chamado `.env`:

```bash
nano .env
```

```bash
# Arquivo: .env
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_SESSION_TOKEN=
AWS_DEFAULT_REGION=us-east-1
```

---

## 3. Terraform

Aqui toda a infraestrtura da aplicação é aplicada a AWS em forma de IaC (infraestrtura como código). 

Nesse site você pode encontrar todas as ami id de ec2 com ubuntu (útil): 
https://cloud-images.ubuntu.com/locator/ec2/

Rode de `2025-2A-T11-CC07-G04`:
```bash
bash bash_scripts/clean_infra.sh
UNIQUE_BUCKET_NAME="pulsestagefrontbucket-$(openssl rand -hex 8)"
bash bash_scripts/apply_terraform.sh "$UNIQUE_BUCKET_NAME"
```
Aguarde **5 minutos** até todos os EC2 workers do cluster estarem ativos! 

Teste o cluster. 

Rode de `2025-2A-T11-CC07-G04`
```bash
bash bash_scripts/cluster_healthcheck.sh
```

---

## 4. Teste de Carga e Monitoramento

Para monitorar abra 3 novos terminais em `2025-2A-T11-CC07-G04` e rode em cada:
```bash
# Terminal 1
export BASTION_K6_IPS=($(cd apps/infra && terraform output -json bastion_k6_ips | jq -r '.[]'))
ssh -i ~/.ssh/aws-lab-key ubuntu@${BASTION_K6_IPS[0]}
# rode htop para monitorar os bastions
```
```bash
# Terminal 2
export BASTION_K6_IPS=($(cd apps/infra && terraform output -json bastion_k6_ips | jq -r '.[]'))
ssh -i ~/.ssh/aws-lab-key ubuntu@${BASTION_K6_IPS[1]}
# rode htop para monitorar os bastions
```
```bash
# Terminal 3
export BASTION_K6_IPS=($(cd apps/infra && terraform output -json bastion_k6_ips | jq -r '.[]'))
ssh -i ~/.ssh/aws-lab-key ubuntu@${BASTION_K6_IPS[2]}
# rode htop para monitorar os bastions
```

Para executar o teste de carga (`teste_rnf50k_10min.js`) de forma distribuída nas 3 instâncias bastion simultaneamente, rode o seguinte comando a partir da raiz do repositório no terminal principal `2025-2A-T11-CC07-G04`:

```bash
bash bash_scripts/test.sh
```

---

## 5. Monitoramento e observabilidade

Rode de `2025-2A-T11-CC07-G04`
```bash
bash bash_scripts/cluster_healthcheck.sh
```

- Verifique logs do ALB no bucket S3 que termina em `-alb-logs` 
- CloudWatch (Dashboard)
- Dois Grafanas (bastion e cluster)
- Além de logs internos dos EC2 workers e manager

---

## 6. Limpeza

Quando terminar os testes:
Você pode selecionar **"reset"** na parte superior direita do lab ou rodar terraform destroy.
```bash
# Destruir todos os recursos
terraform destroy -auto-approve
```

Isso removerá todos os recursos AWS e parará as cobranças.

---

## 📋 Licença/License

<a href="https://github.com/orgs/Inteli-College/teams/2025-2a-t11-cc07-g04">Aplicação de sistemas distribuídos</a> © 2025 by <a href="https://github.com/orgs/Inteli-College/teams/2025-2a-t11-cc07-g04">INTELI, Leonardo Villas Boas Fischel, Leonardo Ogata Pedrosa, Pedro Henrique Prado de Oliveira, Pedro Pinheiro Rodrigues, Raul Rezende Szpak, Yanomã Fernandes Konwski, Vinicius Testa Passos</a> is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" style="max-width: 1em;max-height:1em;margin-left: .2em;">
