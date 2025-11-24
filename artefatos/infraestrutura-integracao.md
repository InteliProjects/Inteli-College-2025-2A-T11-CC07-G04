# Infraestrutura e Integração da Aplicação

Neste documento você encontrará:

- (1) Vídeo da apresentação da infraestrutura
- (2) Vídeo da apresentação da Integração
- (a) Diagrama de implantação do sistema com ênfase nos componentes em nuvem; (Peso = 1.0)
- (b) Descrição de cada componente e justificativa para a escolha da arquitetura e tecnologias. (Peso = 1.0)
- (c) Plano de deploy detalhado com recursos da AWS, descrevendo também como incluir AWS CloudFront. (Peso = 1.0)
- (d) Análise de impacto do projeto na perspectivas dos ODS (Objetivos Desenvolvimento Sustentável) da ONU (Peso = 1.0)

---
# (1) Vídeo da apresentação da infraestrutura
https://drive.google.com/file/d/1WuxoM5cr8uGeNs_HUBj_SJz1JvI_QvXj/view?usp=sharing

---
# (2) Vídeo da apresentação da Integração
https://drive.google.com/file/d/1v_BjKLQCL5FA8VaH1nM9UlBrj49Tgxx1/view?usp=sharing

---
# (A) Diagrama de implantação

<div align="center">
  <p><b>Figura 1</b> - Diagrama implantação</p>
  <table style="width:100%">
    <tr>
      <td style="width:100%">
        <img src="assets/main_tf_infra.png" alt="diagrama implantação" style="width:100%">
      </td>
    </tr>
  </table>
  <p><b>Fonte</b> - Elaborado pelos autores</p>
</div>

<div align="center">
  <p><b>Figura 2</b> - Diagrama AWS</p>
  <table style="width:100%">
    <tr>
      <td style="width:100%">
        <img src="assets/diagrama_aws_final.png" alt="diagrama implantação" style="width:100%">
      </td>
    </tr>
  </table>
  <p><b>Fonte</b> - Elaborado pelos autores</p>
</div>

---
# (B) Descrição de componentes e justificativa de arquitetura

A arquitetura do PulseStage foi desenhada para garantir alta disponibilidade, escalabilidade, segurança e automação, utilizando serviços gerenciados da AWS. A seguir, a descrição de cada componente e a justificativa para sua escolha:

- **VPC/Subnets**: Proporcionam isolamento de rede, separando recursos públicos (acessíveis externamente) e privados (restritos), aumentando a segurança e o controle do tráfego.
- **EC2 (Auto Scaling Group)**: Instâncias de backend são gerenciadas por grupos de auto scaling, permitindo ajuste automático de capacidade conforme a demanda, garantindo alta disponibilidade e eficiência de custos.
- **Application Load Balancer (ALB)**: Distribui o tráfego de entrada entre as instâncias EC2, melhorando a disponibilidade, tolerância a falhas e balanceamento de carga.
- **DynamoDB**: Banco de dados NoSQL totalmente gerenciado, escolhido por sua escalabilidade automática, baixa latência e modelo pay-per-request, ideal para dados dinâmicos e de alta demanda.
- **S3**: Utilizado para armazenar arquivos estáticos do frontend, oferece alta durabilidade, disponibilidade global e baixo custo, facilitando o deploy e acesso ao frontend.
- **SQS/SNS**: Serviços de mensageria que desacoplam os microsserviços, permitindo comunicação assíncrona, maior resiliência e escalabilidade no processamento de eventos e tarefas.
- **CloudWatch**: Centraliza logs, métricas e alarmes, permitindo monitoramento proativo, detecção de falhas e resposta rápida a incidentes.
- **Security Groups/IAM**: Implementam controle de acesso granular e o princípio do menor privilégio, protegendo recursos e restringindo acessos indevidos.
- **Terraform**: Ferramenta de infraestrutura como código, escolhida para garantir reprodutibilidade, versionamento, automação e facilidade de manutenção da infraestrutura.

A combinação desses componentes e tecnologias foi escolhida para suportar picos de acesso, garantir resiliência, facilitar a operação e reduzir custos, atendendo aos requisitos de sistemas modernos de venda de ingressos.

---
# (C) Plano de deploy

O plano de deploy utiliza recursos gerenciados da AWS e segue os passos abaixo. O apps/infra/README detalha esses passos em mais detalhes: 

1. **Configuração de Credenciais**: Obtenha as credenciais temporárias do AWS Learner Lab e exporte como variáveis de ambiente.
2. **Chave SSH**: Gere um par de chaves SSH localmente e importe a chave pública para a AWS para acesso às instâncias EC2.
3. **Criação da AMI**: Lance uma instância EC2, configure o ambiente da aplicação backend, crie uma AMI customizada e anote o AMI ID.
4. **Variáveis Terraform**: Defina o AMI ID e outras variáveis em `terraform.tfvars`.
5. **Provisionamento com Terraform**: Execute `terraform init`, `terraform plan` e `terraform apply` para criar toda a infraestrutura, incluindo:
   - VPC, subnets públicas/privadas, Internet Gateway, NAT Gateway
   - Application Load Balancer
   - Auto Scaling Group para backend
   - Instâncias Bastion e k6/Grafana
   - Tabelas DynamoDB, filas SQS, tópico SNS
   - Bucket S3 para frontend
   - CloudWatch para logs e alarmes
6. **Deploy do Frontend**: Faça build do frontend e envie os arquivos para o bucket S3 provisionado.
7. **Testes e Acesso**: Acesse a aplicação via ALB, conecte via SSH ao Bastion e k6, acesse o Grafana e monitore recursos pelo CloudWatch.
8. **Limpeza**: Ao finalizar, execute `terraform destroy` para remover todos os recursos e evitar cobranças.

Esse processo garante um deploy automatizado, seguro e reprodutível de todos os recursos necessários para a aplicação na AWS.

## O serviços AWS cloudfront NÃO está disponível no AWS learner lab, mas aqui seguem os passos de como seria implatá-lo na prática:

**Vantagens do CloudFront:**
- Distribuição global de conteúdo com baixa latência (CDN)
- HTTPS automático e seguro para o frontend
- Cache de arquivos estáticos, reduzindo custos e acelerando o acesso
- Proteção DDoS básica e integração com outros serviços AWS

**Passo a passo para adicionar CloudFront no Terraform:**
1. **Adicionar o recurso CloudFront:**
   - No arquivo Terraform, crie um recurso `aws_cloudfront_distribution` apontando para o bucket S3 do frontend como origem.
2. **Configurar a origem:**
   - Defina o bucket S3 como origem, usando o endpoint do website S3.
3. **Configurar comportamentos:**
   - Permita métodos GET/HEAD, habilite cache, configure políticas de erro (ex: redirecionar 404 para index.html).
4. **Habilitar HTTPS:**
   - Use um certificado ACM válido (em us-east-1) para HTTPS custom domain (opcional).
5. **Permitir acesso do CloudFront ao S3:**
   - Ajuste a policy do bucket S3 para permitir acesso apenas via CloudFront (Origin Access Control/Identity).
6. **Outputs:**
   - Exporte o domínio do CloudFront como output para uso no frontend.

**Exemplo básico de recurso:**
```hcl
resource "aws_cloudfront_distribution" "frontend" {
  origin {
    domain_name = aws_s3_bucket.frontend.bucket_regional_domain_name
    origin_id   = "s3-frontend"
  }
  enabled             = true
  default_root_object = "index.html"
  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "s3-frontend"
    viewer_protocol_policy = "redirect-to-https"
  }
  viewer_certificate {
    cloudfront_default_certificate = true
  }
}
```
---
# (D) Análise de impacto do projeto na perspectivas dos ODS

&emsp;Os Objetivos de Desenvolvimento Sustentável (ODS) são um conjunto de 17 metas globais pactuadas pelos 193 Estados membros da ONU em setembro de 2015, na Resolução A/RES/70/1 “Transforming our world: the 2030 Agenda for Sustainable Development”. Essas metas propoes caminhos para governos, empresas e sociedade civil para se erradicar a pobreza, proteger o planeta e garantir prosperidade até 2030.

&emsp;Quando projetamos soluções em serviços de nuvem, esses princípios devem ser considerados de forma integrada: a escolha de data centers com energia 100 % renovável e tecnologias de resfriamento que minimizem o consumo hídrico contribui diretamente para o ODS 6 (Água Potável e Saneamento) e o ODS 7 (Energia Limpa e Acessível); práticas de escalonamento elástico, desligamento automático de recursos ociosos e adoção de arquiteturas serverless reduzem emissões e resíduos eletrônicos, alinhando-se ao ODS 12 (Consumo e Produção Responsáveis) e ao ODS 13 (Ação Climática). Por fim, desenhar aplicações acessíveis em conexão lenta, com preços justos e interfaces inclusivas, evita ampliar a exclusão digital e fortalece o ODS 10 (Redução das Desigualdades). Assim, decisões técnicas em cloud podem e devem impulsionar inovação econômica enquanto respeitam limites planetários e promovem benefícios sociais amplos.

### GRÁFICO

A seguinte imagem foi gerada utilizando o excel e pode ser encontrada no seguinte link. A linha azul representa um score da solução da PulseStage antes da nossa solução. A vermelha é depois da solução.
https://docs.google.com/spreadsheets/d/1LtYq537nlPPNWI9HjxhKuRpKz5RgWQ5IJ6Ca7A9WtiQ/edit?usp=sharing

### SCORES
Os scores para a PulseStage antes e depois da modernização do sistema foram definidos pelo grupo com base nos critérios e justificativas a seguir (um por ODS):

| ODS | Critério de avaliação | Por que "antes" teve esse score | Por que "depois" melhorou ou manteve |
|:---|:---|:---|:---|
| ODS 1 – Erradicação da Pobreza | Geração de renda na cadeia (organizadores, artistas, empregos sazonais) | Instabilidade e picos fora do ar limitavam vendas e receita (score 4) | ALB + ASG estáveis elevam disponibilidade e previsibilidade de receita (score 5) |
| ODS 2 – Fome Zero e Agricultura Sustentável | Relação direta com segurança alimentar | Produto não atua nessa cadeia (score 0) | Continuidade sem mudança de escopo (score 0) |
| ODS 3 – Saúde e Bem-Estar | Acesso fluido a eventos esportivos/culturais e redução de sobrecarga operacional | Quedas e filas longas prejudicavam experiência e exigiam esforço manual (score 4) | Escalonamento automático e monitoramento reduzem falhas e sobrecarga (score 6) |
| ODS 4 – Educação de Qualidade | Conexão com educação formal/treinamento | Sem foco educacional direto (score 0) | Escopo permanece fora de educação (score 0) |
| ODS 5 – Igualdade de Gênero | Design inclusivo, métricas por gênero, políticas antiviés | UI com pouca visibilidade de inclusão (score 5) | Melhorias de acessibilidade e relatórios de participação (score 6) |
| ODS 6 – Água Potável e Saneamento | Eficiência hídrica da infraestrutura | Operação anterior menos eficiente em data centers (score 2) | Uso de AWS com melhores práticas de resfriamento/gestão hídrica (score 4) |
| ODS 7 – Energia Limpa e Acessível | Uso de energia renovável e eficiência | Baixa eficiência e pouca automação (score 3) | Cloud gerenciada + auto-scaling reduz desperdício de energia (score 6) |
| ODS 8 – Trabalho Decente e Crescimento Econômico | Capacidade de escalar eventos e gerar empregos/receita | Instabilidade limitava crescimento e oportunidades (score 4) | Confiabilidade e automação ampliam oferta de eventos e cadeias de valor (score 7) |
| ODS 9 – Indústria, Inovação e Infraestrutura | Modernização (cloud, IaC, observabilidade, CDN) | Legado pouco automatizado e com baixa robustez (score 4) | Terraform, ALB, ASG, observabilidade e distribuição de conteúdo elevam robustez (score 8) |
| ODS 10 – Redução das Desigualdades | Acessibilidade, desempenho em redes lentas, alcance | Performance inconsistente e barreiras de acesso (score 5) | Otimizações de frontend e distribuição melhoram acesso inclusivo (score 7) |
| ODS 11 – Cidades e Comunidades Sustentáveis | Digitalização (tickets), menor deslocamento/resíduo | Processos mais físicos e deslocamentos maiores (score 3) | Tickets digitais e operação online reduzem impactos urbanos (score 6) |
| ODS 12 – Consumo e Produção Responsáveis | Uso eficiente de recursos e redução de e-lixo | Infra menos eficiente, dependência de hardware (score 2) | Cloud, autoscaling, e menor hardware próprio reduzem consumo (score 5) |
| ODS 13 – Ação Climática | Monitorar e reduzir emissões | Sem métricas/otimizações consistentes (score 3) | Métricas e otimizações na nuvem reduzem pegada (score 6) |
| ODS 14 – Vida na Água | Impacto ambiental indireto (energia/água) | Eficiência ambiental limitada (score 2) | Operação mais eficiente reduz externalidades negativas (score 3) |
| ODS 15 – Vida Terrestre | Redução de descarte/pegada terrestre | Dependência maior de hardware local (score 2) | Menos hardware e melhor eficiência energética (score 3) |
| ODS 16 – Paz, Justiça e Instituições Eficazes | Transparência, auditoria, segurança | Logs e trilhas limitados (score 4) | CloudWatch, alarmes e controles de acesso fortalecem governança (score 5) |
| ODS 17 – Parcerias para os Objetivos | Integrações e colaboração (APIs, ecossistemas) | Menor abertura e integração (score 4) | APIs/documentação e colaboração com provedores ampliadas (score 7) |

<div align="center">
  <p><b>Figura 5</b> - ODS</p>
  <img src="assets/ods.png" alt="ODS">
  <p><b>Fonte</b> - Elaborado Pelos Autores</p>
</div>

| **Metas da ODS** | **PulseStage antes** | **PulseStage depois** | **Justificativa** |
|:---|:---:|:---:|:---|
| **ODS 1 – Erradicação da Pobreza** | 4 | 5 | Plataforma estável aumenta receitas de produtores e empregos sazonais, gerando renda adicional. |
| **ODS 2 – Fome Zero e Agricultura Sustentável** | 0 | 0 | Não convém diretamente às operações da PulseStage; a mudança de infraestrutura não impacta esta meta. |
| **ODS 3 – Saúde e Bem-Estar** | 4 | 6 | Maior disponibilidade simplifica a venda de ingressos para eventos esportivos e culturais que promovem bem-estar, reduzindo sobrecarga da equipe. |
| **ODS 4 – Educação de Qualidade** | 0 | 0 | Não convém diretamente às operações da PulseStage; a migração para nuvem não altera a contribuição nessa meta. |
| **ODS 5 – Igualdade de Gênero** | 5 | 6 | UI livre de viés, relatórios de participação por gênero e políticas de diversidade internas fomentam ambientes mais inclusivos. |
| **ODS 6 – Água Potável e Saneamento** | 2 | 4 | Data centers AWS empregam técnicas de resfriamento e reciclagem de água, reduzindo consumo hídrico por transação. |
| **ODS 7 – Energia Limpa e Acessível** | 3 | 6 | Migração para AWS (meta 100 % renováveis) + auto-scaling minimizam uso desnecessário de energia. |
| **ODS 8 – Trabalho Decente e Crescimento Econômico** | 4 | 7 | Infraestrutura confiável permite mais eventos, cria empregos na cadeia de valor e apoia trabalho remoto na operação. |
| **ODS 9 – Indústria, Inovação e Infraestrutura** | 4 | 8 | Legado on-premise foi substituído por microsserviços, CDNs globais e DevOps, elevando robustez e inovação contínua. |
| **ODS 10 – Redução das Desigualdades** | 5 | 7 | CDN + escalabilidade mantêm acesso estável mesmo em internet lenta; UI com design universal inclui pessoas com deficiência. |
| **ODS 11 – Cidades e Comunidades Sustentáveis** | 3 | 6 | Tickets digitais e streaming reduzem deslocamentos e resíduos físicos; infraestrutura verde apoia comunidades resilientes. |
| **ODS 12 – Consumo e Produção Responsáveis** | 2 | 5 | Menos hardware próprio e instâncias spot diminuem e-lixo e uso de recursos desnecessários. |
| **ODS 13 – Ação Climática** | 3 | 6 | Métricas de carbono da AWS permitem rastrear e otimizar emissões, contribuindo para metas de neutralidade. |
| **ODS 14 – Vida na Água** | 2 | 3 | Redução indireta de emissões e consumo hídrico dos data centers ajuda a mitigar impactos nos ecossistemas marinhos. |
| **ODS 15 – Vida Terrestre** | 2 | 3 | Menor pegada de carbono e menos descarte de hardware reduzem pressão sobre recursos terrestres. |
| **ODS 16 – Paz, Justiça e Instituições Eficazes** | 4 | 5 | Logs imutáveis e trilhas de auditoria na nuvem reforçam transparência e confiança nas transações de ingressos. |
| **ODS 17 – Parcerias para os Objetivos** | 4 | 7 | APIs abertas e colaboração com AWS e organizações culturais fomentam parcerias globais e inovação conjunta. |

