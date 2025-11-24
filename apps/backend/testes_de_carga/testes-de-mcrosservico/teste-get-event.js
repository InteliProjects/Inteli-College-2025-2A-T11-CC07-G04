import http from 'k6/http';
import { check } from 'k6';

// Configuração: apenas 1 usuário, 1 iteração
export const options = {
  vus: 1,
  iterations: 1,
};

const BASE_URL = "http://apps-alb-1554695738.us-east-1.elb.amazonaws.com/event/v1/event";

export default function () {
  // === GET ALL ===
  const resAll = http.get(BASE_URL);
  check(resAll, {
    "GET ALL - status 200": (r) => r.status === 200,
    "GET ALL - tem eventos": (r) => {
      const body = JSON.parse(r.body);
      return Array.isArray(body.events) && body.events.length > 0;
    },
  });

  // === POST ===
  const payload = JSON.stringify({
    date: "2025-09-27T15:30:00Z",
    description: "Reunião de alinhamento semanal",
    guest_list: [123, 456],
    is_public_attendees: true,
    is_public_location: true,
    its_public: true,
    location: { address: "Av. Paulista, 1000, São Paulo - SP" },
    name: "Reunião Semanal",
    organizer_id: "user_001",
    tags: ["alinhamento", "projeto", "interno"]
  });
  const headers = { "Content-Type": "application/json" };

  const resPost = http.post(BASE_URL, payload, { headers });
  check(resPost, {
    "POST - status 201": (r) => r.status === 201,
  });

  // Extrai o ID criado (se existir na resposta)
  let eventId;
  try {
    eventId = JSON.parse(resPost.body).id;
    console.log("Evento criado com id:", eventId);
  } catch (_) {
    console.log("POST não retornou id esperado");
  }

  // === GET BY ID ===
  if (eventId) {
    const resById = http.get(`${BASE_URL}/${eventId}`);
    check(resById, {
      "GET BY ID - status 200": (r) => r.status === 200,
      "GET BY ID - nome correto": (r) => JSON.parse(r.body).name === "Reunião Semanal",
    });
  }

  // === GET BY ID - ERRO (id inválido) ===
  const resNotFound = http.get(`${BASE_URL}/inexistente`);
  check(resNotFound, {
    "GET BY ID inválido - status 404/400": (r) => r.status === 404 || r.status === 400,
    "GET BY ID inválido - mensagem not found": (r) => JSON.parse(r.body).message === "event not found",
  });

  // === POST - ERRO (body inválido) ===
  const resBadPost = http.post(BASE_URL, "{ invalidJson }", { headers });
  check(resBadPost, {
    "POST inválido - status 400": (r) => r.status === 400,
    "POST inválido - mensagem de erro JSON": (r) =>
      JSON.parse(r.body).message.includes("invalid"),
  });
}
