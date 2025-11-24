import http from 'k6/http';
import { check, group } from 'k6';
import { Trend } from 'k6/metrics';

// Métricas customizadas para cada rota
const routeMetrics = {
  // User Service
  'GET_users': new Trend('latency_GET_users'),
  'POST_users': new Trend('latency_POST_users'),
  'GET_users_id': new Trend('latency_GET_users_id'),
  'DELETE_users_id': new Trend('latency_DELETE_users_id'),
  'PUT_users_password': new Trend('latency_PUT_users_password'),
  'POST_login': new Trend('latency_POST_login'),
  'GET_me': new Trend('latency_GET_me'),
  
  // Events Service
  'GET_health_events': new Trend('latency_GET_health_events'),
  'POST_event': new Trend('latency_POST_event'),
  'GET_event_id': new Trend('latency_GET_event_id'),
  'GET_events': new Trend('latency_GET_events'),
  
  // Notifications Service
  'GET_health_notifications': new Trend('latency_GET_health_notifications'),
  'POST_notification': new Trend('latency_POST_notification'),
  'GET_notifications': new Trend('latency_GET_notifications'),
  'GET_notification_id': new Trend('latency_GET_notification_id'),
};

export const options = {
  vus: 100,
  duration: '10s',
};

// URL base do AWS Load Balancer
const BASE_URL = "http://apps-alb-249746425.us-east-1.elb.amazonaws.com";

// URLs dos microserviços através do Load Balancer
const ROUTES = {
  // User Service
  users: `${BASE_URL}/user/v1/users`,
  users_id: `${BASE_URL}/user/v1/users/1`,
  users_password: `${BASE_URL}/user/v1/users/1/password`,
  login: `${BASE_URL}/user/v1/auth/login`,
  me: `${BASE_URL}/user/v1/users/me`,
  
  // Events Service
  event: `${BASE_URL}/event/v1/events`,
  event_id: `${BASE_URL}/event/v1/events/1`,
  health_events: `${BASE_URL}/event/v1/health-check`,
  
  // Notifications Service
  notification: `${BASE_URL}/notification/v1/notifications`,
  notification_id: `${BASE_URL}/notification/v1/notifications/1`,
  health_notifications: `${BASE_URL}/notification/v1/health-check`,
};

// Dados de teste
const testUser = {
  name: 'Test User K6',
  email: `test${Math.random()}@k6test.com`,
  password: 'password123',
  cpf: '12345678901',
  dateOfBirth: '1990-01-01'
};

const testEvent = {
  name: 'K6 Test Event',
  description: 'Event created by K6 test',
  date: '2025-12-31'
};

const testNotification = {
  to: ['k6test@example.com'],
  subject: 'K6 Test Notification',
  text: 'This is a test notification from K6',
  send_at: '2025-12-31T10:00:00Z',
  idempotency_key: `k6-test-${Math.random()}`
};

let authToken = '';
let createdUserId = '';
let createdEventId = '';

export default function () {
  // Cada VU executa todas as rotas sequencialmente
  
  // 1. USER SERVICE ROUTES
  group('User Service Routes', function () {
    
    // GET /users - Listar usuários
    let response = http.get(ROUTES.users);
    routeMetrics['GET_users'].add(response.timings.duration);
    check(response, { 'GET /users status 200': (r) => r.status === 200 });
    
    // POST /users - Criar usuário
    response = http.post(ROUTES.users, JSON.stringify(testUser), {
      headers: { 'Content-Type': 'application/json' }
    });
    routeMetrics['POST_users'].add(response.timings.duration);
    check(response, { 'POST /users success': (r) => r.status === 201 || r.status === 200 });
    
    if (response.status === 201 || response.status === 200) {
      try {
        const userResponse = JSON.parse(response.body);
        if (userResponse.id) {
          createdUserId = userResponse.id;
        }
      } catch (e) {
        // Ignore JSON parse errors
      }
    }
    
// POST /login - Login
    response = http.post(ROUTES.login, JSON.stringify({
      email: testUser.email,
      password: testUser.password
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
    routeMetrics['POST_login'].add(response.timings.duration);
    check(response, { 'POST /login success': (r) => r.status === 200 });
    
    if (response.status === 200) {
      try {
        const loginResponse = JSON.parse(response.body);
        if (loginResponse.token) {
          authToken = loginResponse.token;
        }
      } catch (e) {
        // Ignore JSON parse errors
      }
    }
    
    // GET /users/:id - Buscar usuário por ID
    response = http.get(ROUTES.users_id);
    routeMetrics['GET_users_id'].add(response.timings.duration);
    check(response, { 'GET /users/:id response': (r) => r.status === 200 || r.status === 404 });
    
    // GET /me - Perfil do usuário (protegida)
    if (authToken) {
      response = http.get(ROUTES.me, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      routeMetrics['GET_me'].add(response.timings.duration);
      check(response, { 'GET /me success': (r) => r.status === 200 });
    }
    
    // PUT /users/:id/password - Atualizar senha
    response = http.put(ROUTES.users_password, JSON.stringify({
      newPassword: 'newpassword123'
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
    routeMetrics['PUT_users_password'].add(response.timings.duration);
    check(response, { 'PUT /users/:id/password response': (r) => r.status >= 200 && r.status < 500 });
    
    // DELETE /users/:id - Deletar usuário
    response = http.del(`${BASE_URL}/users/999`); // ID que provavelmente não existe
    routeMetrics['DELETE_users_id'].add(response.timings.duration);
    check(response, { 'DELETE /users/:id response': (r) => r.status >= 200 && r.status < 500 });
  });
// 2. EVENTS SERVICE ROUTES
  group('Events Service Routes', function () {
    
    // GET /health-check - Health check (events)
    let response = http.get(ROUTES.health_events);
    routeMetrics['GET_health_events'].add(response.timings.duration);
    check(response, { 'GET /health-check events status 200': (r) => r.status === 200 });
    
    // GET /event - Listar eventos
    response = http.get(ROUTES.event);
    routeMetrics['GET_events'].add(response.timings.duration);
    check(response, { 'GET /event status 200': (r) => r.status === 200 });
    
    // POST /event - Criar evento
    response = http.post(ROUTES.event, JSON.stringify(testEvent), {
      headers: { 'Content-Type': 'application/json' }
    });
    routeMetrics['POST_event'].add(response.timings.duration);
    check(response, { 'POST /event success': (r) => r.status === 201 || r.status === 200 });
    
    if (response.status === 201 || response.status === 200) {
      try {
        const eventResponse = JSON.parse(response.body);
        if (eventResponse.id) {
          createdEventId = eventResponse.id;
        }
      } catch (e) {
        // Ignore JSON parse errors
      }
    }
    
    // GET /event/:eventId - Buscar evento por ID
    response = http.get(ROUTES.event_id);
    routeMetrics['GET_event_id'].add(response.timings.duration);
    check(response, { 'GET /event/:eventId response': (r) => r.status === 200 || r.status === 404 });
  });
  
  // 3. NOTIFICATIONS SERVICE ROUTES
  group('Notifications Service Routes', function () {
    
    // GET /health-check - Health check (notifications)
    let response = http.get(ROUTES.health_notifications);
    routeMetrics['GET_health_notifications'].add(response.timings.duration);
    check(response, { 'GET /health-check notifications status 200': (r) => r.status === 200 });
    
    // GET /notification - Listar notificações
    response = http.get(ROUTES.notification);
    routeMetrics['GET_notifications'].add(response.timings.duration);
    check(response, { 'GET /notification status 200': (r) => r.status === 200 });
    
    // POST /notification - Criar notificação
    response = http.post(ROUTES.notification, JSON.stringify(testNotification), {
      headers: { 'Content-Type': 'application/json' }
    });
    routeMetrics['POST_notification'].add(response.timings.duration);
    check(response, { 'POST /notification success': (r) => r.status === 201 || r.status === 200 });
    
// GET /notification/:id - Buscar notificação por ID
    response = http.get(ROUTES.notification_id);
    routeMetrics['GET_notification_id'].add(response.timings.duration);
    check(response, { 'GET /notification/:id response': (r) => r.status === 200 || r.status === 404 });
  });
}

export function handleSummary(data) {
  console.log('\n=== RELATÓRIO DE LATÊNCIA POR ROTA ===\n');
  
  const routes = [
    // User Service
    { name: 'GET /users', key: 'latency_GET_users' },
    { name: 'POST /users', key: 'latency_POST_users' },
    { name: 'GET /users/:id', key: 'latency_GET_users_id' },
    { name: 'DELETE /users/:id', key: 'latency_DELETE_users_id' },
    { name: 'PUT /users/:id/password', key: 'latency_PUT_users_password' },
    { name: 'POST /login', key: 'latency_POST_login' },
    { name: 'GET /me', key: 'latency_GET_me' },
    
    // Events Service
    { name: 'GET /health-check (events)', key: 'latency_GET_health_events' },
    { name: 'POST /event', key: 'latency_POST_event' },
    { name: 'GET /event/:eventId', key: 'latency_GET_event_id' },
    { name: 'GET /event', key: 'latency_GET_events' },
    
    // Notifications Service
    { name: 'GET /health-check (notifications)', key: 'latency_GET_health_notifications' },
    { name: 'POST /notification', key: 'latency_POST_notification' },
    { name: 'GET /notification', key: 'latency_GET_notifications' },
    { name: 'GET /notification/:id', key: 'latency_GET_notification_id' },
  ];
  
  routes.forEach(route => {
    const metric = data.metrics[route.key];
    if (metric && metric.values) {
      console.log(`${route.name}:`);
      console.log(`  Min: ${metric.values.min.toFixed(2)}ms`);
      console.log(`  Avg: ${metric.values.avg.toFixed(2)}ms`);
      console.log(`  Max: ${metric.values.max.toFixed(2)}ms`);
      console.log(`  P95: ${metric.values['p(95)'].toFixed(2)}ms`);
      console.log('');
    }
  });

  return {
      'stdout': '',
      'latency-report.json': JSON.stringify({
        summary: 'Latency test results for all routes via AWS Load Balancer',
        load_balancer: 'aws-lab-minimal-alb-1431775927.us-east-1.elb.amazonaws.com',
        test_config: {
          vus: 100,
          duration: '10s'
        },
        results: routes.map(route => {
          const metric = data.metrics[route.key];
          return {
            route: route.name,
            latency: metric && metric.values ? {
              min: parseFloat(metric.values.min.toFixed(2)),
              avg: parseFloat(metric.values.avg.toFixed(2)),
              max: parseFloat(metric.values.max.toFixed(2)),
              p95: parseFloat(metric.values['p(95)'].toFixed(2))
            } : null
          };
        }).filter(r => r.latency !== null)
      }, null, 2)
    };
  }
