// teste_escalabilidade_horizontal.js
import http from 'k6/http';
import { check } from 'k6';
import { Trend, Rate } from 'k6/metrics';

const responseTime = new Trend('response_time_trend');
const successRate = new Rate('success_rate');

export const options = {
  stages: [
    // Escalabilidade horizontal - aumento progressivo
    { duration: '1m', target: 200 },   // 200 usuários
    { duration: '1m', target: 500 },   // 500 usuários
    { duration: '1m', target: 1000 },  // 1000 usuários
    { duration: '1m', target: 500 },   // Redução para 500
    { duration: '1m', target: 0 },     // Ramp down
  ]
};

const BASE_URL = "http://apps-alb-249746425.us-east-1.elb.amazonaws.com";

export default function () {
  const responses = [
    http.get(`${BASE_URL}/event/v1/events`),
    http.get(`${BASE_URL}/user/v1/users`),
  ];
  
  responses.forEach(response => {
    responseTime.add(response.timings.duration);
    successRate.add(response.status >= 200 && response.status < 400);
    
    check(response, {
      'status 200-399': (r) => r.status >= 200 && r.status < 400,
      'response time < 2s': (r) => r.timings.duration < 2000,
    });
  });
}

export function handleSummary(data) {
  return {
    'rnf03.json': JSON.stringify(data, null, 2),
    stdout: `
=== TESTE DE ESCALABILIDADE HORIZONTAL ===
Pico de usuários: 1000 VUs
P95 Response Time: ${data.metrics.response_time_trend.values['p(95)']}ms
Success Rate: ${(data.metrics.success_rate.values.rate * 100).toFixed(2)}%
Requests/sec no pico: ${data.metrics.http_reqs.values.rate}
    `,
  };
}