# Front-end
&ensp; Este documento tem como objetivo apresentar a estrutura e a implementação do frontend desenvolvido pelo grupo. Para isso, serão descritos os testes realizados de todas as entradas, uma matriz de rastreabilidade relacionando os requisitos funcionais atendidos por entrada, além de um vídeo demonstrativo exibindo todas as funcionalidades do backend em execução.

## Testes
&ensp; Nesta seção são apresentados os testes realizados nas funcionalidades do frontend. Cada caso de teste é descrito indicando a entrada realizada, a resposta prevista, a resposta obtida e a verificação se o resultado correspondeu ao comportamento esperado.

| **Teste**                      | **Resposta Prevista**                                                                                                                     | **Resposta Obtida**                                                                                                                 | **Resultado** |
|--------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------|---------------|
| Botão Confira Eventos          | Ao clicar no botão confira de qualquer evento o usuário deve ser redirecionado para a página desse evento                                 | Ao clicar no botão confira evento o usuário é direcionado para o evento                                                             | ✅             |
| Botão Adiciona Ingresso        | Ao clicar no botão de "+" o número do ingresso deve aumentar e o valor desse ingresso deve ser incrementado ao valor total                | Ao clicar no botão de "+" o número do ingresso aumenta e o valor do ingresso é adicionado ao valor total                            | ✅             |
| Botão Remove Ingresso          | Ao clicar no botão de "-" o número do ingresso deve diminuir e o valor desse ingresso deve ser decrementado do valor total                | Ao clicar no botão de "-" o número do ingresso é decrementado e o valor do ingresso é decrementado ao valor total                   | ✅             |
| Botão de Adicionar ao carrinho | Ao clicar no botão de adicionar ao carrinho o usuário deve ser redirecionado para a página de checkout                                    | Ao clicar no botão de adicionar ao carrinho o usuário é redirecionado para a página de checkout                                     | ✅             |
| Escolha de método de pagamento | Ao clicar no método de pagamento este método deve ser selecionado                                                                         | Ao clicar no método de pagamento (Cartão de crédito ou Pix) o método é selecionado                                                  | ✅             |
| Botão de termos e serviços     | Ao clicar em aceitar termos e serviços o botão deve ficar marcado                                                                         | Ao clicar em aceitar termos e serviços o botão fica marcado                                                                         | ✅             |
| Botão de finalizar compra      | O botão de finalizar compra só deve ficar disponível após o método de pagamento ser selecionado e o botão de termos e serviços ser clicado | O botão de finalizar compra só fica disponível após o método de pagamento ser selecionado e o botão de termos e serviços ser clicado | ✅             |
| Botão de Login      | O botão de login deve levar para a página home, apenas se o usuário estiver cadastrado na plataforma | O botão de login levaa para a página home, apenas se o usuário estiver cadastrado na plataforma | ✅             |

&ensp; Com base nos testes realizados, todas as funcionalidades descritas foram validadas com sucesso, atendendo aos requisitos definidos. O sistema se comporta conforme o esperado em relação às entradas do usuário, garantindo uma experiência confiável e consistente.

## Matriz de Rastreabilidade 

| **Requisito Funcional** | **Descrição**                                                                                                          | **Testes Relacionados**                                                                                                                                   |
|-------------------------|------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| RF02 – Processo de Compra dos Eventos  | Permitir que os clientes comprem ingressos de forma segura e em tempo real.                                       | - Botão Adiciona Ingresso <br> - Botão Remove Ingresso <br> - Botão de Adicionar ao carrinho <br> - Botão de finalizar compra                             |
| RF03 – Acesso a Eventos Disponíveis   | Exibir aos usuários os eventos disponíveis para compra com base em sua pesquisa.                                   | - Botão Confira Eventos                                                                                                                                   |
| RF04 – Reserva Segura                  | Garantir que o ingresso selecionado seja reservado temporariamente para o usuário durante o processo de compra.    | - Botão Adiciona Ingresso <br> - Botão Remove Ingresso (incrementos/decrementos respeitando reserva)                                                     |
| RF05 – Login de Usuário                | Permitir o acesso de usuários cadastrados por meio de autenticação.                                                | - Botão Login                                                                                                                        |
| RF06 – Cadastro de Usuário             | Permitir que usuários criem uma conta.                                                                              | *(Parcialmente atendido)*                                                                                                                         |
| RF07 – Vendas por Setor                | Permitir a venda de ingressos por setor e categoria, respeitando limites e cotas.                                   | - Botão Adiciona Ingresso <br> - Botão Remove Ingresso                                                                                                    |
| RF08 – Atualização de Estoque          | Atualizar automaticamente o estoque após cada compra ou reserva expirada.                                           | - Botão Adiciona Ingresso <br> - Botão Remove Ingresso                                                                                                    |
| RF10 – Envio de Ingresso com QR Code   | Gerar e enviar ingresso digital com QR Code após confirmação do pagamento.                                          | *(Não coberto nos testes atuais)*                                                                                                                         |
| RF11 – Histórico de Compras            | Permitir que o usuário acesse histórico e visualize ingressos.                                                      | *(Não coberto nos testes atuais)*                                                                                                                         |
| RF13 – Cancelamento e Reembolso        | Permitir que o usuário solicite cancelamento e reembolso.                                                           | *(Não coberto nos testes atuais)*                                                                                                                         |
| RF14 – Transferência de Ingressos      | Permitir a transferência de ingressos para outro usuário.                                                           | *(Não coberto nos testes atuais)*                                                                                                                         |

&ensp; A análise da matriz de rastreabilidade mostra que os testes realizados cobrem de forma satisfatória os principais requisitos relacionados ao processo de compra e interação do usuário com o sistema (RF02, RF03, RF04, RF05, RF07 e RF08). Isso garante que as funcionalidades essenciais, como visualização de eventos, manipulação de ingressos, atualização de estoque e fluxo de compra, estão sendo validadas.  

&ensp; Entretanto, outros requisitos importantes, como cadastro (RF06), que pode ser feito apenas através do backend, envio de ingressos (RF10), histórico de compras (RF11), cancelamento/reembolso (RF13) e transferência (RF14), ainda não possuem testes contemplados nesta fase, devendo ser cobertos em etapas futuras para garantir a completa validação do sistema

&ensp; Para validação da integração do front e backend disponibilizamos o seguinte vídeo da aplicação sendo utilizada: https://drive.google.com/file/d/1WzR4pUN5BoCkwEHIwg_plJLjVFJAjt-P/view?usp=sharing

## Deployment

Este documento descreve o processo completo de build e deployment do frontend da aplicação no Amazon S3, permitindo o acesso ao sistema através de uma URL pública.

## 1. Preparação do Ambiente de Desenvolvimento

### 1.1. Acessar o Projeto

Primeiro, navegue até a pasta do projeto:

```bash
cd /home/inteli/Documentos/2025-2A-T11-CC07-G04
```

### 1.2. Navegar até o Frontend

```bash
cd apps/frontend
```

### 1.3. Instalar Dependências (se ainda não estiverem instaladas)

```bash
npm install
```

## 2. Build do Projeto Frontend

### 2.1. Executar o Build

O comando a seguir irá criar uma versão otimizada e pronta para produção do frontend:

```bash
npm run build
```

Este comando criará uma pasta `dist` contendo todos os arquivos estáticos do frontend, incluindo HTML, CSS, JavaScript e assets.

### 2.2. Verificar os Arquivos Gerados

```bash
ls -la dist
```

## 3. Configuração do Amazon S3

### 3.1. Acessar o Console da AWS

1. Acesse o [Console da AWS](https://aws.amazon.com/console/)
2. Faça login com suas credenciais AWS
3. Navegue até o serviço S3

### 3.2. Criar um Novo Bucket S3

1. Clique no botão "Create bucket" (Criar bucket)
2. Configuração do bucket:
   - **Nome do Bucket**: Escolha um nome único, como `pulsestage-frontend`
   - **Região AWS**: Selecione a região desejada (recomendamos usar a mesma região de outros serviços)
   - **Block Public Access settings** (Configurações de bloqueio de acesso público): Desmarque a opção "Block all public access" (Bloquear todo acesso público)
   - Confirme a compreensão de que o bucket ficará público
   - **Object Ownership**: Escolha "ACLs enabled" e "Bucket owner preferred"
   - Mantenha as demais configurações padrão
3. Clique em "Create bucket" (Criar bucket) no final da página

### 3.3. Configurar o Bucket para Hospedagem de Site Estático

1. Selecione o bucket recém-criado na lista de buckets
2. Vá para a aba "Properties" (Propriedades)
3. Role até encontrar "Static website hosting" (Hospedagem de site estático)
4. Clique em "Edit" (Editar)
5. Configure:
   - Selecione "Enable" (Habilitar)
   - **Index document** (Documento de índice): `index.html`
   - **Error document** (Documento de erro): `index.html` (usando o mesmo para permitir rotas do React Router)
6. Clique em "Save changes" (Salvar alterações)

### 3.4. Configurar a Política de Acesso do Bucket

1. Vá para a aba "Permissions" (Permissões)
2. Role até "Bucket policy" (Política do bucket) e clique em "Edit" (Editar)
3. Cole a seguinte política (substitua `pulsestage-frontend` pelo nome do seu bucket):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::pulsestage-frontend/*"
    }
  ]
}
```

4. Clique em "Save changes" (Salvar alterações)

## 4. Upload dos Arquivos para o S3

### 4.1. Upload através do Console AWS

1. No bucket, vá para a aba "Objects" (Objetos)
2. Clique em "Upload" (Carregar)
3. Clique em "Add files" (Adicionar arquivos) ou "Add folder" (Adicionar pasta)
4. Navegue até a pasta `dist` criada anteriormente e selecione todos os arquivos
5. Clique em "Upload" (Carregar)

### 4.2. Alternativamente, use a AWS CLI

Se preferir usar a linha de comando, primeiro configure a AWS CLI:

```bash
aws configure
```

Depois, faça upload da pasta dist inteira:

```bash
aws s3 sync dist/ s3://pulsestage-frontend --acl public-read
```

## 5. Acessando o Site

### 5.1. Obtendo a URL do Site

1. No console do S3, vá para a aba "Properties" (Propriedades) do bucket
2. Role até "Static website hosting" (Hospedagem de site estático)
3. Você verá o "Bucket website endpoint" (Endpoint do site do bucket), algo como:
   - `http://pulsestage-frontend.s3-website-us-east-1.amazonaws.com`

### 5.2. Verificação do Deployment

1. Abra a URL no navegador
2. Confirme se o site está funcionando corretamente, testando a navegação e recursos

## 6. Configuração Adicional (Opcional)

### 6.1. Configuração do CloudFront para CDN

Para melhor desempenho e HTTPS:

1. Acesse o serviço CloudFront no console AWS
2. Crie uma nova distribuição apontando para o endpoint do S3
3. Configure o certificado SSL se tiver um domínio personalizado

### 6.2. Configuração de Domínio Personalizado

1. No Route 53, crie ou edite um registro para apontar para a distribuição CloudFront
2. Use um registro A ou CNAME conforme necessário

## Atualizações Futuras

Para atualizar o site no futuro, simplesmente execute:

1. `npm run build` para gerar uma nova versão
2. Faça upload novamente dos arquivos para o bucket S3
3. Se estiver usando CloudFront, você pode precisar invalidar o cache:
   ```bash
   aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
   ```

---

Com estas etapas, o frontend da PulseStage estará disponível publicamente através da URL do S3 ou do domínio personalizado configurado.
