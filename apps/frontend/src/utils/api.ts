import axios from 'axios';
import API_CONFIG from './apiConfig';

// API para usuários e autenticação
const userApi = axios.create({
  baseURL: API_CONFIG.userAPI
});

// API para eventos
const eventsApi = axios.create({
  baseURL: API_CONFIG.eventsAPI
});

// Configurando interceptors para adicionar token de autenticação
const setupInterceptors = (apiInstance) => {
  apiInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  apiInstance.interceptors.response.use(
    response => response,
    error => {
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('token');
        // Adicionar redirecionamento para a página inicial
        window.location.href = '/';
      }
      return Promise.reject(error);
    }
  );

  return apiInstance;
};

// Aplicar interceptors a ambas as instâncias
setupInterceptors(userApi);
setupInterceptors(eventsApi);

// API principal para compatibilidade com o código existente
// Por padrão, aponta para a API de usuários
const api = userApi;

// Exportando todas as instâncias
export { userApi, eventsApi };
export default api;
