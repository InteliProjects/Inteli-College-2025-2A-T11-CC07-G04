Link para o vídeo:

https://drive.google.com/file/d/1RxSIYMU-9H9i9f1lyKlzsD_d74SUcch2/view?usp=sharing

## Implementação e Estratégia de Conteinerização

Nossa solução foi desenvolvida utilizando uma arquitetura de microserviços, onde cada serviço (`ms-user`, `ms-events`, `ms-notifications`) é empacotado como um contêiner Docker. As imagens desses contêineres são armazenadas publicamente no Docker Hub. Essa abordagem nos traz diversas vantagens:

*   **Portabilidade e Consistência:** Os contêineres garantem que nossos microserviços rodem de forma consistente em qualquer ambiente, desde o desenvolvimento local até a produção na nuvem, eliminando problemas de "na minha máquina funciona".
*   **Isolamento:** Cada microserviço opera em seu próprio ambiente isolado, com suas dependências, o que evita conflitos e facilita a manutenção.
*   **Agilidade:** O uso do Docker Hub como nosso registry centraliza o armazenamento das imagens, simplificando o processo de build e deploy automatizado. Qualquer atualização em um serviço pode ser rapidamente buildada, enviada ao Docker Hub e implantada no cluster sem afetar os outros serviços.

Para orquestrar nossos contêineres, adotamos o **Kubernetes (k3s)**, que é implantado em um cluster de instâncias EC2 na AWS. O Kubernetes automatiza a implantação, o escalonamento e a gestão dos nossos contêineres. A principal vantagem é a resiliência e a eficiência que ele proporciona, garantindo que o número desejado de réplicas de cada microserviço esteja sempre em execução e distribuindo a carga de trabalho de forma inteligente entre os nós do cluster.

Dentro do nosso cluster Kubernetes, utilizamos o **Ingress-Nginx** como nosso controlador de entrada. Ele atua como um ponto central de acesso para todo o tráfego externo, funcionando como um proxy reverso. Isso nos oferece duas grandes vantagens:
1.  **Centralização de Portas:** Em vez de expor uma porta para cada serviço, o Ingress-Nginx expõe apenas as portas padrão (80/443) e roteia as requisições para o serviço correto com base no caminho da URL (ex: `/user`, `/event`). Isso simplifica a configuração de rede e segurança.
2.  **Proxy Interno:** Ele gerencia o tráfego internamente, direcionando as requisições para os pods corretos, o que facilita o balanceamento de carga e a descoberta de serviços dentro do cluster.

Para garantir alta disponibilidade e uma distribuição equilibrada dos nossos pods, configuramos o `topologySpreadConstraints` em nossos manifestos de implantação. Essa configuração instrui o Kubernetes a espalhar os pods de cada microserviço através dos diferentes nós (EC2 workers) do cluster. O parâmetro `maxSkew: 2` define o grau máximo de desbalanceamento permitido, ou seja, a diferença no número de pods por nó não pode ser maior que dois. Isso é crucial para evitar que todos os pods de um serviço sejam alocados em um único nó, o que criaria um ponto único de falha e gargalos de desempenho.

Finalmente, a escalabilidade da nossa infraestrutura é gerenciada em duas camadas. Enquanto o Kubernetes lida com o escalonamento dos pods, o **Auto Scaling Group (ASG)** da AWS cuida da escalabilidade horizontal da infraestrutura subjacente. Configuramos o ASG para operar com um mínimo de 3 e um máximo de 6 instâncias EC2 (workers). Se a carga de CPU em todo o cluster aumentar, o ASG adiciona novas instâncias automaticamente, fornecendo mais recursos para o Kubernetes alocar novos pods. Da mesma forma, ele remove instâncias quando a carga diminui, otimizando os custos. Essa abordagem simultânea garante que nossa aplicação seja resiliente e elástica, adaptando-se dinamicamente à demanda.


