Link para o vídeo:

https://drive.google.com/file/d/1x3r42_KP4YKgMZ78Y1aRDCY9Kjj22WnI/view?usp=sharing

## Aplicação final

O backend da nossa aplicação foi desenvolvido seguindo uma arquitetura de microsserviços para garantir escalabilidade, resiliência e manutenibilidade. Ele é composto por três serviços principais: o `ms_user`, responsável pelo gerenciamento de usuários e autenticação, desenvolvido em Java com o framework Spring Boot; o `ms_events`, que cuida de toda a lógica de criação e gerenciamento de eventos, escrito em Go para alta performance e concorrência; e o `ms_notifications`, também em Go, que gerencia o envio de notificações aos usuários. Essa abordagem nos permitiu escolher a tecnologia mais adequada para cada domínio de negócio e desenvolver e implantar cada serviço de forma independente.

O frontend foi construído como uma Single Page Application (SPA) moderna e responsiva, utilizando TypeScript e o framework React com Vite para uma experiência de desenvolvimento rápida e eficiente. A interface do usuário é rica e interativa, com uma biblioteca de componentes reutilizáveis que garantem consistência visual e agilidade na criação de novas telas. A comunicação com os microsserviços do backend é feita de forma assíncrona através de chamadas a uma API RESTful, proporcionando uma experiência de usuário fluida e dinâmica.

Toda a infraestrutura da aplicação é gerenciada como código (IaC) utilizando Terraform, o que garante a reprodutibilidade e o versionamento do nosso ambiente. Os microsserviços e o frontend são containerizados com Docker e orquestrados em um cluster Kubernetes (utilizando a distribuição leve k3s), o que nos confere alta disponibilidade e escalabilidade automática. Para monitoramento e observabilidade, utilizamos o Prometheus para coletar métricas de todos os componentes da aplicação e o Grafana para visualizá-las em dashboards, permitindo-nos acompanhar a saúde do sistema em tempo real e identificar problemas proativamente.


