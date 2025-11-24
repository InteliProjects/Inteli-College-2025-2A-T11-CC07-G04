import http from 'k6/http';
import { check } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Define as métricas customizadas que serão coletadas durante o teste.
const responseTime = new Trend('response_time');
const successRate = new Rate('success_rate');

// URL base do AWS Load Balancer, para onde as requisições serão enviadas.
const BASE_URL = "http://apps-alb-249746425.us-east-1.elb.amazonaws.com";
const TARGET_ENDPOINT = `${BASE_URL}/event/v1/events`;

/**
 * Configuração do teste (options).
 * Define o comportamento e a carga do teste de performance.
 *
 * Executor: ramping-arrival-rate
 * Este executor é ideal para controlar a taxa de iterações (requisições) ao longo do tempo,
 * permitindo modelar uma curva de carga específica, como a Gaussiana solicitada.
 * O objetivo é iniciar um número específico de iterações por unidade de tempo.
 *
 * Stages:
 * O teste é dividido em três estágios para simular uma curva de carga:
 * 1. Ramp-up (2 minutos): A carga aumenta gradualmente até atingir o pico.
 * 2. Pico de Carga (6 minutos): A carga máxima é mantida de forma constante.
 * 3. Ramp-down (2 minutos): A carga diminui gradualmente até zero.
 *
 * Cálculo da Carga:
 * - Duração total: 10 minutos (600 segundos).
 * - Requisições desejadas: ~16.700.
 * - Taxa média necessária: 16.700 / 600s ≈ 27.8 req/s.
 * - A taxa de pico (target) foi definida como 35 req/s para garantir que o total de requisições seja atingido,
 *   considerando a aceleração e desaceleração das rampas.
 *
 * VUs (Virtual Users):
 * - preAllocatedVUs: 50 VUs são iniciados no começo do teste para lidar com a carga inicial.
 * - maxVUs: Permite que o k6 crie até 200 VUs se a taxa de requisições exigir, evitando gargalos.
 */
export const options = {
  executor: 'ramping-arrival-rate',
  timeUnit: '1s', // A taxa de 'target' é medida em iterações por segundo.
  
  preAllocatedVUs: 50,
  maxVUs: 200,

  stages: [
    { duration: '2m', target: 35 }, // Ramp-up: sobe de 0 a 35 req/s em 2 minutos.
    { duration: '6m', target: 35 }, // Pico: mantém 35 req/s por 6 minutos.
    { duration: '2m', target: 0 },   // Ramp-down: desce de 35 a 0 req/s em 2 minutos.
  ],

  thresholds: {
    // Define os critérios de sucesso do teste.
    'http_req_duration': ['p(95)<2000'], // 95% das requisições devem ser concluídas em menos de 2 segundos.
    'success_rate': ['rate>0.95'],       // A taxa de sucesso deve ser maior que 95%.
  },
  noProgress: true,
};

// A função 'default' é o corpo principal do teste, executado repetidamente pelos VUs.
export default function () {
  // Realiza uma requisição GET para o endpoint alvo.
  const response = http.get(TARGET_ENDPOINT);

  // Adiciona o tempo de duração da requisição à métrica de tendência 'response_time'.
  responseTime.add(response.timings.duration);

  // Verifica se a requisição foi bem-sucedida (status 200) e adiciona o resultado (1 para sucesso, 0 para falha) à métrica 'success_rate'.
  const isSuccess = check(response, {
    'status is 200': (r) => r.status === 200,
  });
  successRate.add(isSuccess);
}

// A função 'handleSummary' é executada no final do teste para gerar um relatório customizado.
export function handleSummary(data) {
  console.log('\n=== Relatório do Teste de Carga (16.7k reqs / 10 min) ===\n');
  
  const metrics = data.metrics;
  const responseTimeMetrics = metrics.response_time.values;
  const successRateValue = metrics.success_rate.values.rate;

  console.log(`Endpoint Testado: ${TARGET_ENDPOINT}`);
  console.log(`Duração Total do Teste: 10 minutos`);
  console.log(`Total de Requisições: ${metrics.http_reqs.values.count}`);
  console.log(`Taxa de Sucesso: ${(successRateValue * 100).toFixed(2)}%`);
  console.log('\n--- Métricas de Tempo de Resposta ---');
  console.log(`  Mínimo: ${responseTimeMetrics.min.toFixed(2)} ms`);
  console.log(`  Médio: ${responseTimeMetrics.avg.toFixed(2)} ms`);
  console.log(`  P95 (95% abaixo de): ${responseTimeMetrics['p(95)'].toFixed(2)} ms`);
  console.log(`  Máximo: ${responseTimeMetrics.max.toFixed(2)} ms`);
  
  // Retorna um objeto que pode ser usado para salvar o relatório em um arquivo JSON.
  return {
    'rnf16k_10min_summary.json': JSON.stringify({
      test: 'Teste de Carga Gaussiano - 16.7k requisições em 10 minutos',
      endpoint: TARGET_ENDPOINT,
      total_requests: metrics.http_reqs.values.count,
      success_rate: (successRateValue * 100).toFixed(2) + '%',
      response_time: {
        min: `${responseTimeMetrics.min.toFixed(2)} ms`,
        avg: `${responseTimeMetrics.avg.toFixed(2)} ms`,
        p95: `${responseTimeMetrics['p(95)'].toFixed(2)} ms`,
        max: `${responseTimeMetrics.max.toFixed(2)} ms`,
      }
    }, null, 2),
  };
}
