### 1. Preparar a instância EC2
**Conectar via SSH:**
```bash
ssh -i "sua-chave.pem" ubuntu@SEU_IP
```

**Atualizar pacotes:**
```bash
sudo apt update && sudo apt upgrade -y
```

**Instalar Go (última versão):**
```bash
sudo apt install golang -y
```

### 2. Conectar ao Github

#### Gere a chave SSH e configure no Github:

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

**Inicie o ssh-agent em segundo plano:**
```bash
eval "$(ssh-agent -s)"
```

**Adicione a chave privada ao ssh-agent:**
```bash
ssh-add ~/.ssh/id_ed25519
```

**Adicione a chave pública SSH à sua conta do GitHub**

[https://github.com/settings/ssh/new](https://github.com/settings/ssh/new)

### 3. Compilar o projeto e gerar o binário
Aqui já é meio complicado pois a EC2 tem pouca memória RAM então o correto é buildar o projeto localmente e depois transferir para a instância EC2.

**Você pode fazer isso subindo via Github**


### 4. Configurar para rodar em segundo plano

**Crie um arquivo de serviço:**
```bash
sudo nano /etc/systemd/system/goapp.service
```

**Adicione o seguinte conteúdo:**

- Em `/home/ubuntu/caminho-do-projeto/app` o valor `app` é o nome do binário que você compilou localmente e transferiu para a instância EC2.

***Tome muito cuidado com os caminhos das pastas***

```ini
[Unit]
Description=Go Gin API
After=network.target

[Service]
ExecStart=/home/ubuntu/caminho-do-projeto/app
WorkingDirectory=/home/ubuntu/caminho-do-projeto
Restart=always
User=ubuntu
Environment=GIN_MODE=release

[Install]
WantedBy=multi-user.target
```

**Habilite e inicie o serviço:**

- #1 - Carrega as novas configurações do systemd
- #2 - Habilita o serviço para iniciar automaticamente na inicialização do sistema
- #3 - Inicia o serviço imediatamente
  
```bash
sudo systemctl daemon-reload
sudo systemctl enable goapp
sudo systemctl start goapp
```

**Verifique se a execução ocorreu com exito:**
```bash
sudo journalctl -u goapp -f
```

### 5. Configurar o Nginx como proxy reverso
**Instalar o Nginx:**
```bash
sudo apt install nginx -y
```

**Configurar o Nginx:**
```bash
sudo nano /etc/nginx/sites-available/goapp
```

**Adicione o seguinte conteúdo:**

```nginx
server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Apagar a página default:**
```bash
sudo rm /etc/nginx/sites-enabled/default
```

**Habilite a configuração do Nginx:**
```bash
sudo ln -s /etc/nginx/sites-available/goapp /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. Configurar o firewall (opcional)
**Garanta que o console permita que a instancia receba conexões HTTP e HTTPS**
