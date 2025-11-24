import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Rate, Counter, Gauge } from 'k6/metrics';

// Métricas customizadas para RNF26 - Suporte a 50.000 requisições simultâneas
const responseTimeTrend = new Trend('response_time_detailed');
const errorRate = new Rate('error_rate');
const throughputRate = new Rate('throughput_rate');
const concurrentUsers = new Gauge('concurrent_users');
const systemLoad = new Gauge('system_load_estimate');
const memoryUsage = new Gauge('estimated_memory_usage');
const connectionErrors = new Counter('connection_errors');
const timeouts = new Counter('timeout_errors');

// Configuração para teste de alta concorrência (RNF26)
export const options = {
  scenarios: {
    // Cenário 1: Rampa gradual até alta concorrência
    high_concurrency_ramp: {
      executor: 'ramping-vus',
      startVUs: 100,
      stages: [
        { duration: '2m', target: 1000 },   // Aquecimento gradual
        { duration: '3m', target: 5000 },   // Crescimento moderado
        { duration: '5m', target: 15000 },  // Alta concorrência
        { duration: '10m', target: 25000 }, // Muito alta concorrência
        { duration: '15m', target: 50000 }, // Máximo: 50k usuários simultâneos
        { duration: '10m', target: 50000 }, // Sustentação do pico
        { duration: '5m', target: 25000 },  // Redução gradual
        { duration: '3m', target: 5000 },   // Cool down
        { duration: '2m', target: 0 },      // Finalização
      ],
    },
    
    // Cenário 2: Spike test para testar resistência
    spike_test: {
      executor: 'ramping-vus',
      startVUs: 1000,
      stages: [
        { duration: '1m', target: 1000 },   // Base
        { duration: '30s', target: 40000 }, // Spike súbito
        { duration: '2m', target: 40000 },  // Sustentação
        { duration: '30s', target: 1000 },  // Queda súbita
        { duration: '1m', target: 1000 },   // Estabilização
      ],
      startTime: '60m', // Inicia após o primeiro cenário
    }
  },
  
  // Thresholds rigorosos para 50k requisições simultâneas
  thresholds: {
    'response_time_detailed': [
      'p(50)<1000',   // 50% das requisições < 1s
      'p(90)<3000',   // 90% das requisições < 3s
      'p(95)<5000',   // 95% das requisições < 5s
      'p(99)<10000'   // 99% das requisições < 10s
    ],
    'error_rate': ['rate<0.05'],              // Menos de 5% de erro
    'http_req_failed': ['rate<0.03'],         // Menos de 3% de falhas HTTP
    'throughput_rate': ['rate>1000'],         // Mínimo 1000 RPS
    'connection_errors': ['count<1000'],      // Máximo 1000 erros de conexão
    'timeout_errors': ['count<500'],          // Máximo 500 timeouts
    'http_req_duration': ['p(95)<8000'],      // P95 < 8s para requisições HTTP
  },
  
  // Configurações para alta performance
  discardResponseBodies: false, // Manter para análise de erros
  noConnectionReuse: false,     // Reutilizar conexões
  userAgent: 'K6-RNF26-LoadTest/1.0',
};

const BASE_URL = "http://apps-alb-249746425.us-east-1.elb.amazonaws.com";
const BASE_URL = "http://apps-alb-249746425.us-east-1.elb.amazonaws.com";

// Endpoints distribuídos por peso para simular uso real
const endpoints = [
  { method: 'GET', url: '/user', weight: 40 },      // Endpoint mais leve
  { method: 'GET', url: '/event', weight: 35 },     // Endpoint principal
  { method: 'GET', url: '/health', weight: 25 },    // Health check
];

// Pool de dados para variação
const testData = {
  userIds: Array.from({length: 1000}, (_, i) => i + 1),
  eventIds: Array.from({length: 500}, (_, i) => i + 1),
};

export default function() {
  const vuId = __VU;
  const iterationId = __ITER;
  const startTime = Date.now();
  
  // Selecionar endpoint baseado em peso
  const randomValue = Math.random() * 100;
  let cumulativeWeight = 0;
  let selectedEndpoint = null;
  
  for (const endpoint of endpoints) {
    cumulativeWeight += endpoint.weight;
    if (randomValue <= cumulativeWeight) {
      selectedEndpoint = endpoint;
      break;
    }
  }
  
  // Registrar usuário concorrente atual
  concurrentUsers.add(1);
  
  const requestStart = Date.now();
  let response;
  
  try {
    // Configurar timeout baseado na carga atual
    const currentLoad = __VU;
    let timeout = '10s';
    if (currentLoad > 30000) timeout = '15s';
    if (currentLoad > 40000) timeout = '20s';
    
    // Fazer requisição com configurações otimizadas para alta concorrência
    response = http.get(`${BASE_URL}${selectedEndpoint.url}`, {
      headers: {
        'Connection': 'keep-alive',
        'User-Agent': `K6-RNF26-VU${vuId}-IT${iterationId}`,
        'Accept-Encoding': 'gzip, deflate',
      },
      timeout: timeout,
      tags: {
        endpoint: selectedEndpoint.url,
        method: selectedEndpoint.method,
        concurrent_users: Math.floor(__VU / 1000) * 1000, // Agrupamento por milhares
      }
    });
    
    const requestDuration = Date.now() - requestStart;
    const responseSize = response.body ? response.body.length : 0;
    
    // Coletar métricas específicas para alta concorrência
    responseTimeTrend.add(requestDuration);
    errorRate.add(response.status >= 400);
    throughputRate.add(1);
    
    // Estimar carga do sistema baseado na performance
    const loadFactor = requestDuration / 1000; // Converter para segundos
    systemLoad.add(loadFactor * __VU); // Carga proporcional a VUs e tempo de resposta
    
    // Estimar uso de memória baseado no número de VUs e tamanho das respostas
    const estimatedMemory = (__VU * 0.1) + (responseSize * 0.001); // MB estimados
    memoryUsage.add(estimatedMemory);
    
    // Validações específicas para alta concorrência
    const concurrencyChecks = check(response, {
      'status_successful': (r) => r.status >= 200 && r.status < 400,
      'response_time_acceptable': (r) => r.timings.duration < 10000, // 10s max
      'no_server_errors': (r) => r.status < 500,
      'connection_established': (r) => !r.error,
      'response_has_content': (r) => r.body && r.body.length > 0,
      'load_balancer_responding': (r) => r.headers['Server'] !== undefined,
    }, {
      endpoint: selectedEndpoint.url,
      concurrent_level: __VU > 25000 ? 'extreme' : __VU > 10000 ? 'high' : 'moderate'
    });
    
    // Detectar tipos específicos de erros em alta concorrência
    if (response.error) {
      if (response.error.includes('timeout')) {
        timeouts.add(1);
      } else if (response.error.includes('connection')) {
        connectionErrors.add(1);
      }
    }
    
    // Log específico para marcos de concorrência
    if (__VU % 10000 === 0 && __ITER % 100 === 0) {
      console.log(`🚀 RNF26 - Usuários simultâneos: ${__VU}, Status: ${response.status}, Tempo: ${requestDuration}ms`);
    }
    
    // Log crítico para 50k usuários
    if (__VU >= 50000 && __ITER % 50 === 0) {
      console.log(`🎯 RNF26 MÁXIMO - 50k usuários! Status: ${response.status}, Tempo: ${requestDuration}ms, Endpoint: ${selectedEndpoint.url}`);
    }
    
  } catch (error) {
    console.error(`💥 Erro RNF26 (VU: ${__VU}): ${error}`);
    errorRate.add(true);
    connectionErrors.add(1);
  }
  
  // Think time adaptativo baseado na carga
  let thinkTime = 1;
  if (__VU > 30000) thinkTime = 0.5;   // Menos think time em alta carga
  if (__VU > 45000) thinkTime = 0.1;   // Mínimo em carga extrema
  
  sleep(Math.random() * thinkTime + 0.1);
}

export function handleSummary(data) {
  const totalRequests = data.metrics.http_reqs?.values?.count || 0;
  const failedRequests = data.metrics.http_req_failed?.values?.fails || 0;
  const successfulRequests = totalRequests - failedRequests;
  const actualSuccessRate = totalRequests > 0 ? (successfulRequests / totalRequests * 100) : 0;
  
  // Calcular métricas específicas de concorrência
  const maxConcurrentUsers = data.metrics.concurrent_users?.values?.max || 0;
  const avgThroughput = data.metrics.http_reqs?.values?.rate || 0;
  const peakLoad = data.metrics.system_load_estimate?.values?.max || 0;
  const maxMemoryUsage = data.metrics.estimated_memory_usage?.values?.max || 0;
  const totalConnectionErrors = data.metrics.connection_errors?.values?.count || 0;
  const totalTimeouts = data.metrics.timeout_errors?.values?.count || 0;
  
  const metrics = {
    test_info: {
      test_name: 'RNF26 - Suporte a até 50.000 requisições simultâneas',
      duration: data.state.testRunDurationMs / 1000,
      timestamp: new Date().toISOString(),
      test_description: 'Validação da capacidade do sistema para suportar 50k usuários simultâneos',
      max_concurrent_users_target: 50000,
    },
    concurrency_metrics: {
      max_concurrent_users_achieved: maxConcurrentUsers,
      target_achievement_percentage: ((maxConcurrentUsers / 50000) * 100).toFixed(1),
      avg_throughput_rps: avgThroughput.toFixed(2),
      peak_system_load: peakLoad.toFixed(2),
      max_memory_usage_mb: maxMemoryUsage.toFixed(2),
    },
    performance_metrics: {
      response_times: {
        avg: data.metrics.response_time_detailed?.values?.avg || 0,
        p50: data.metrics.response_time_detailed?.values?.['p(50)'] || 0,
        p90: data.metrics.response_time_detailed?.values?.['p(90)'] || 0,
        p95: data.metrics.response_time_detailed?.values?.['p(95)'] || 0,
        p99: data.metrics.response_time_detailed?.values?.['p(99)'] || 0,
        max: data.metrics.response_time_detailed?.values?.max || 0,
      },
      reliability_metrics: {
        total_requests: totalRequests,
        successful_requests: successfulRequests,
        failed_requests: failedRequests,
        success_rate: actualSuccessRate.toFixed(2),
        connection_errors: totalConnectionErrors,
        timeout_errors: totalTimeouts,
        error_rate: ((failedRequests / totalRequests * 100) || 0).toFixed(2),
      }
    },
    resource_analysis: {
      data_transferred_gb: ((data.metrics.data_received?.values?.count || 0) / (1024 * 1024 * 1024)).toFixed(2),
      avg_response_size_kb: ((data.metrics.data_transfer_rate?.values?.avg || 0) / 1024).toFixed(2),
      estimated_bandwidth_mbps: (avgThroughput * (data.metrics.data_transfer_rate?.values?.avg || 0) / (1024 * 1024) * 8).toFixed(2),
    },
    rnf26_validation: {
      concurrent_users_target_met: maxConcurrentUsers >= 50000,
      performance_acceptable: (data.metrics.response_time_detailed?.values?.['p(95)'] || 0) < 8000,
      error_rate_acceptable: actualSuccessRate > 95,
      throughput_adequate: avgThroughput > 1000,
      system_stability: totalConnectionErrors < 1000 && totalTimeouts < 500,
      overall_rnf26_compliance: maxConcurrentUsers >= 50000 && actualSuccessRate > 95 && avgThroughput > 1000,
    }
  };

  return {
    'rnf26_resultados_50k_usuarios.json': JSON.stringify(metrics, null, 2),
    'rnf26_dados_completos.json': JSON.stringify(data, null, 2),
    stdout: `
╔════════════════════════════════════════════════════════════════════════════════╗
║                 RNF26 - SUPORTE A ATÉ 50.000 REQUISIÇÕES SIMULTÂNEAS         ║
╠════════════════════════════════════════════════════════════════════════════════╣
║ OBJETIVO: Validar capacidade do sistema para suportar 50k usuários simultâneos║
║ TESTE: Rampa gradual + Spike test + Sustentação de carga                      ║
╚════════════════════════════════════════════════════════════════════════════════╝

🚀 ANÁLISE DE CONCORRÊNCIA:
┌──────────────────────────────────────────────────────────────────────────────┐
│ Usuários Simultâneos:                                                       │
│ • Meta RNF26:          ${String(50000).padStart(8)}                                          │
│ • Máximo atingido:     ${String(maxConcurrentUsers).padStart(8)} (${metrics.concurrency_metrics.target_achievement_percentage}% da meta)     │
│ • Throughput médio:    ${metrics.concurrency_metrics.avg_throughput_rps.padStart(8)} RPS                                    │
│ • Carga do sistema:    ${metrics.concurrency_metrics.peak_system_load.padStart(8)} (estimada)                              │
│ • Memória máxima:      ${metrics.concurrency_metrics.max_memory_usage_mb.padStart(8)} MB                                    │
└──────────────────────────────────────────────────────────────────────────────┘

⚡ ANÁLISE DE PERFORMANCE SOB ALTA CARGA:
┌──────────────────────────────────────────────────────────────────────────────┐
│ Tempos de Resposta (ms):                                                    │
│ • Média:               ${metrics.performance_metrics.response_times.avg.toFixed(2).padStart(8)} ms                                          │
│ • P50:                 ${metrics.performance_metrics.response_times.p50.toFixed(2).padStart(8)} ms                                          │
│ • P90:                 ${metrics.performance_metrics.response_times.p90.toFixed(2).padStart(8)} ms ← Threshold < 3000ms    │
│ • P95:                 ${metrics.performance_metrics.response_times.p95.toFixed(2).padStart(8)} ms ← Threshold < 5000ms    │
│ • P99:                 ${metrics.performance_metrics.response_times.p99.toFixed(2).padStart(8)} ms ← Threshold < 10000ms   │
│ • Máximo:              ${metrics.performance_metrics.response_times.max.toFixed(2).padStart(8)} ms                                          │
└──────────────────────────────────────────────────────────────────────────────┘

📊 ANÁLISE DE CONFIABILIDADE:
┌──────────────────────────────────────────────────────────────────────────────┐
│ Requisições:                                                                 │
│ • Total:               ${String(metrics.performance_metrics.reliability_metrics.total_requests).padStart(8)}                                               │
│ • Sucessos:            ${String(metrics.performance_metrics.reliability_metrics.successful_requests).padStart(8)} (${metrics.performance_metrics.reliability_metrics.success_rate}%)               │
│ • Falhas:              ${String(metrics.performance_metrics.reliability_metrics.failed_requests).padStart(8)} (${metrics.performance_metrics.reliability_metrics.error_rate}%)                │
│ • Erros conexão:       ${String(metrics.performance_metrics.reliability_metrics.connection_errors).padStart(8)}                                               │
│ • Timeouts:            ${String(metrics.performance_metrics.reliability_metrics.timeout_errors).padStart(8)}                                               │
└──────────────────────────────────────────────────────────────────────────────┘

💾 ANÁLISE DE RECURSOS:
┌──────────────────────────────────────────────────────────────────────────────┐
│ Transferência de Dados:                                                      │
│ • Dados transferidos:  ${metrics.resource_analysis.data_transferred_gb.padStart(8)} GB                                           │
│ • Tamanho médio resp:  ${metrics.resource_analysis.avg_response_size_kb.padStart(8)} KB                                           │
│ • Bandwidth estimada:  ${metrics.resource_analysis.estimated_bandwidth_mbps.padStart(8)} Mbps                                        │
└──────────────────────────────────────────────────────────────────────────────┘

🎯 VALIDAÇÃO RNF26:
┌──────────────────────────────────────────────────────────────────────────────┐
│ Critérios de Aceitação:                                                     │
│ • 50k usuários simult.:    ${metrics.rnf26_validation.concurrent_users_target_met ? '✅ APROVADO' : '❌ REPROVADO'}                      │
│ • Performance aceitável:   ${metrics.rnf26_validation.performance_acceptable ? '✅ APROVADO' : '❌ REPROVADO'}                      │
│ • Taxa erro < 5%:          ${metrics.rnf26_validation.error_rate_acceptable ? '✅ APROVADO' : '❌ REPROVADO'}                      │
│ • Throughput > 1000 RPS:   ${metrics.rnf26_validation.throughput_adequate ? '✅ APROVADO' : '❌ REPROVADO'}                      │
│ • Estabilidade sistema:    ${metrics.rnf26_validation.system_stability ? '✅ APROVADO' : '❌ REPROVADO'}                      │
│ • CONFORMIDADE RNF26:      ${metrics.rnf26_validation.overall_rnf26_compliance ? '✅ APROVADO' : '❌ REPROVADO'}                      │
└──────────────────────────────────────────────────────────────────────────────┘

💡 CONCLUSÃO RNF26:
   ${metrics.rnf26_validation.overall_rnf26_compliance 
     ? '✅ RNF26 VALIDADA - Sistema suporta 50k requisições simultâneas com performance adequada'
     : `❌ RNF26 NECESSITA AJUSTES - Máximo atingido: ${maxConcurrentUsers} usuários (${metrics.concurrency_metrics.target_achievement_percentage}% da meta)`}
   
   Usuários simultâneos: ${maxConcurrentUsers.toLocaleString()} / 50.000
   Taxa de sucesso: ${metrics.performance_metrics.reliability_metrics.success_rate}%
   Throughput médio: ${metrics.concurrency_metrics.avg_throughput_rps} RPS
   
═══════════════════════════════════════════════════════════════════════════════════
    `,
  };
}
