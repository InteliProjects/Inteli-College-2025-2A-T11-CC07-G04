// Configurações da API
const baseUrl = "http://apps-alb-249746425.us-east-1.elb.amazonaws.com";

export const API_CONFIG = {
  // API de usuários e autenticação
  userAPI: baseUrl,
  // API de eventos
  eventsAPI: baseUrl,
  // URL base local para desenvolvimento
  localAPI: baseUrl
};

export default API_CONFIG;
