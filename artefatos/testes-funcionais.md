# Testes Funcionais

## Sumário

- [1. Testes de Integração - Microserviço de Usuário](#1-testes-de-integração---microserviço-de-usuário)
- [2. Teste Funcional - Microsserviço de Eventos](#2-teste-funcional---microsserviço-de-eventos)
- [3. Teste Unitaŕios - Microserviço de Usuário e User](#3-testes-unitários---microsserviço-de-usuários-e-eventos)

## 1. Testes de Integração - Microserviço de Usuário

### O que são Testes de Integração

Testes de integração validam o funcionamento conjunto de múltiplos componentes do sistema, verificando se diferentes módulos, serviços e infraestrutura trabalham corretamente em conjunto.

Diferente dos testes unitários que testam componentes isolados, os testes de integração verificam a comunicação e funcionamento end-to-end do sistema completo.

### Arquitetura Testada

```
Testes → Internet → ALB AWS → Kubernetes → Spring Boot → DynamoDB
```

### Testes Implementados

#### 1. MonitoringIntegrationTest

Testa observabilidade e monitoramento do sistema.

- **testHealthEndpoint()**
  - Rota: `GET /v1/health`
  - Função: Verifica se a aplicação está funcionando
  - Integração: Testa toda a stack (ALB → Kubernetes → Spring Boot)

- **testErrorHandling()**
  - Rota: `GET /v1/nonexistent`
  - Função: Valida tratamento de endpoints inexistentes
  - Integração: Testa robustez da infraestrutura contra requisições inválidas

- **testAdvancedMonitoring()**
  - Rota: `GET /v1/integration-test/monitoring`
  - Função: Relatório detalhado de saúde do sistema
  - Integração: Testa conectividade com banco de dados e recursos do sistema

#### 2. SecurityAndCorsIntegrationTest

Valida políticas de segurança e configurações CORS.

- **testSecurityHeaders()**
  - Rota: `GET /v1/integration-test/security-headers`
  - Função: Verifica presença de headers de segurança HTTP
  - Integração: Testa configurações de segurança end-to-end

- **testInvalidEndpoints()**
  - Rota: `GET /v1/invalid-endpoint`
  - Função: Confirma rejeição de endpoints inválidos
  - Integração: Testa políticas de segurança da infraestrutura completa

#### 3. UserCrudIntegrationTest

Valida operações CRUD completas com banco de dados.

- **testCreateAndGetUser()**
  - Rota: `POST /v1/integration-test/crud`
  - Função: Executa ciclo completo Create → Read → Delete
  - Integração: Testa toda a stack incluindo persistência no DynamoDB

### Execução dos Testes

```bash
# Executar todos os testes de integração dentro do microserviço de usuário
./mvnw test -Dtest="*IntegrationTest"
```

## 2. Teste Funcional - Eventos 

### Objetivo

Validar o funcionamento das principais rotas do microsserviço Events, garantindo que os endpoints retornem respostas corretas tanto para casos válidos quanto para erros.

### Preparação para Execução

O teste está localizado em:

```
apps/backend/testes_de_carga/testes-de-mcrosservico/teste-get-event.js
```

Edite a rota base no arquivo:

```javascript
const BASE_URL = "http://<rota do ALB>/event/v1/event"
```

Execute o teste com o `k6`:

```bash
cd apps/backend/testes_de_carga/testes-de-mcrosservico/
k6 run teste-get-events.js
```

### Rotas Testadas

1. `GET /event/v1/event` — Recupera todos os eventos.
2. `POST /event/v1/event` — Cria um novo evento.
3. `GET /event/v1/event/{id}` — Recupera um evento específico por ID.
4. `GET/POST` com dados inválidos — Valida tratamento de erros.

### Resultados

| Rota / Cenário        | Verificação                                          | Resultado |
|-----------------------|------------------------------------------------------|-----------|
| GET all eventos       | Status 200, lista contém pelo menos 1 evento         | Sucesso   |
| POST evento válido    | Status 201, evento criado                            | Sucesso   |
| GET by ID válido      | Status 200, campos do evento corretos               | Sucesso   |
| GET by ID inválido    | Status 404/400, mensagem `"event not found"`         | Sucesso   |
| POST inválido         | Status 400, mensagem de erro em JSON (`invalid`)     | Sucesso   |

### Exemplo de Verificação no Código

```js
// === GET BY ID - ERRO (ID inválido) ===
const resNotFound = http.get(`${BASE_URL}/inexistente`);
check(resNotFound, {
  "GET BY ID inválido - status 404/400": (r) => r.status === 404 || r.status === 400,
  "GET BY ID inválido - mensagem 'event not found'": (r) => JSON.parse(r.body).message === "event not found",
});

// === POST - ERRO (corpo inválido) ===
const resBadPost = http.post(BASE_URL, "{ invalidJson }", { headers });
check(resBadPost, {
  "POST inválido - status 400": (r) => r.status === 400,
  "POST inválido - mensagem de erro em JSON": (r) =>
    JSON.parse(r.body).message.includes("invalid"),
});
```

### Observações

- Tipo de teste: funcional de microsserviço (foco em rotas isoladas)
- Não gera carga real
- Tempo de resposta médio < 20ms

### Conclusão

Este teste é classificado como teste funcional de microsserviço, porque:

- Verifica endpoints individualmente
- Valida comportamento esperado para inputs válidos e inválidos
- Não depende de outros microsserviços
- Garante integridade de rotas expostas pela API


## 3. Testes unitários - Microsserviço de Usuários e Eventos

### O que são Testes de unitários

&ensp; Os testes unitários verificam se cada unidade do software funciona conforme esperado, de forma isolada e automatizada, garantindo detecção precoce de erros.

&ensp;Como a solução foi desenvolvida seguindo uma arquitetura de microserviços, diferentes tecnologias foram utilizadas em cada contexto. Para o microserviço de eventos, desenvolvido em Go (Golang), adotou-se a biblioteca nativa testing, em conjunto com a criação de mocks para os repositórios, possibilitando simular dependências externas e validar exclusivamente a lógica de negócio.

&ensp;Já para o microserviço de usuários, implementado em Java com Spring Boot, os testes unitários foram construídos utilizando o JUnit e automatizados com o Maven.

### Testes unitários microserviço User
&ensp; Para a execução dos testes utilize os seguinte comandos:

```bash
cd apps/backend/ms_user
mvn -Dtest=UserControllerTest test
mvn -Dtest=UserServiceTest test
```

&ensp; No primeiro teste do microserviço user, foi testada a função de busca de um usário através do ID, para isso foi desenvolvido o código a seguir:

```java
class UserControllerTest {
    
    @Test
    void getUserById_shouldReturnUserWhenExists() {
        UUID id = UUID.randomUUID();
        User user = new User(id, "Bob", "bob@example.com", "secret", LocalDate.of(1990, 5, 20));

        UserService userService = Mockito.mock(UserService.class);
        when(userService.getUserById(id)).thenReturn(Optional.of(user));

        UserController controller = new UserController(userService);
        ResponseEntity<Optional<User>> response = controller.getUserById(id);

        assertEquals(200, response.getStatusCode().value());
        assertTrue(response.getBody().isPresent());
        assertEquals("Bob", response.getBody().get().getName());
    }
}
```

&ensp; No segundo teste do microserviço user, foi testada a função de criação do de um usário, para isso foi desenvolvido o código a seguir:

```java
class UserServiceTest {
    
    private UserRepository userRepository;
    private UserService userService;

    @BeforeEach
    void setUp() {
        userRepository = Mockito.mock(UserRepository.class);
        userService = new UserService(userRepository);
    }

    @Test
    void createUser_shouldSaveAndReturnUser() {
        User user = new User(
            UUID.randomUUID(),
                "Alice",
                "alice@example.com",
                "123456",
                LocalDate.of(1995, 1, 1)
        );

        when(userRepository.save(user)).thenReturn(user);

        User result = userService.createUser(user);

        assertNotNull(result);
        assertEquals("Alice", result.getName());
        verify(userRepository, times(1)).save(user);
    }
}
```

### Testes unitários microserviço events
&ensp; Para a execução dos testes utilize os seguinte comandos:

```bash
cd apps/backend/ms_events
go test ./... -v
```

&ensp; No primeiro teste do microserviço events, foi testada a função de criar um evento, para isso foi desenvolvido o código a seguir:

```go
func TestExecute_Success(t *testing.T) {
	mockRepo := &mockEventRepository{
		createFunc: func(event *ent.Event) (string, error) {
			if event.Name != "Go Meetup" {
				t.Errorf("expected event name 'Go Meetup', got %s", event.Name)
			}
			return "event-123", nil
		},
	}

	uc := &CreateEventUseCase{EventRepository: mockRepo}
	eventDto := &dto.CreateEventRepositoryDto{
		Name:        "Go Meetup",
		Description: "Community meetup",
		Date: "2025-10-10T00:00:00Z",
		Location:    vo.EventLocation{City: "São Paulo", Country: "BR"},
		Tags:        []string{"golang", "meetup"},
		ItsPublic:   true,
		OrganizerID: "org-1",
	}

	result, err := uc.Execute(eventDto)
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if result != "event-123" {
        t.Errorf("expected 'event-123', got %s", result)
	}
}

func TestExecute_InvalidDate(t *testing.T) {
	mockRepo := &mockEventRepository{}

	uc := &CreateEventUseCase{EventRepository: mockRepo}
	eventDto := &dto.CreateEventRepositoryDto{
		Name:        "Go Meetup",
		Description: "Community meetup",
		Date:        "invalid-date",
		Location:    vo.EventLocation{City: "São Paulo", Country: "BR"},
		Tags:        []string{"golang"},
		ItsPublic:   true,
		OrganizerID: "org-1",
	}

	_, err := uc.Execute(eventDto)
	if err == nil {
        t.Fatalf("expected error for invalid date, got nil")
	}
}

func TestExecute_RepositoryError(t *testing.T) {
    mockRepo := &mockEventRepository{
        createFunc: func(event *ent.Event) (string, error) {
            return "", errors.New("db error")
		},
	}

	uc := &CreateEventUseCase{EventRepository: mockRepo}
	eventDto := &dto.CreateEventRepositoryDto{
		Name:        "Go Meetup",
		Description: "Community meetup",
		Date: "2025-10-10T00:00:00Z",
		Location:    vo.EventLocation{City: "São Paulo", Country: "BR"},
		Tags:        []string{"golang"},
		ItsPublic:   true,
		OrganizerID: "org-1",
	}

	_, err := uc.Execute(eventDto)
	if err == nil {
		t.Fatalf("expected db error, got nil")
	}
}

```

&ensp; No segundo teste do microserviço events, foi testada a função de criar um evento, para isso foi desenvolvido o código a seguir:

```go
package event_test

import (
	"errors"
	"testing"

	ent "ms_events/internal/domain/entity/event"
	vo "ms_events/internal/domain/value-object"
	usecase "ms_events/internal/usecase/event"
)

// mock do EventRepository
type mockEventRepository struct {
	eventToReturn *ent.Event
	errToReturn   error
}

func (m *mockEventRepository) FindByID(id string) (*ent.Event, error) {
	return m.eventToReturn, m.errToReturn
}
func (m *mockEventRepository) Create(event *ent.Event) (string, error) { return "", nil }
func (m *mockEventRepository) Update(event *ent.Event) error          { return nil }
func (m *mockEventRepository) Delete(id string) error                 { return nil }
func (m *mockEventRepository) FindByOrganizerID(organizerID string) ([]*ent.Event, error) {
	return nil, nil
}
func (m *mockEventRepository) FindByFilter(partitionKey *string, prefix *string) ([]*ent.Event, error) {
	return nil, nil
}

func TestGetEventDetailsUseCase_Execute_Success(t *testing.T) {
	date, _ := vo.NewIsoDate("2025-10-10T00:00:00Z")
	event := &ent.Event{
		ID:          "123",
		Name:        "Test Event",
		Description: "Description",
		Date:        *date,
		Tags:        []string{"tag1"},
		OrganizerID: "org1",
	}

	mockRepo := &mockEventRepository{eventToReturn: event}
	uc := usecase.GetEventDetailsUseCase{EventRepository: mockRepo}

	result, err := uc.Execute("123")
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}

	if result.ID != "123" {
		t.Errorf("expected ID %s, got %s", "123", result.ID)
	}
	if result.Name != "Test Event" {
		t.Errorf("expected Name %s, got %s", "Test Event", result.Name)
	}
}

func TestGetEventDetailsUseCase_Execute_RepositoryError(t *testing.T) {
	mockRepo := &mockEventRepository{errToReturn: errors.New("not found")}
	uc := usecase.GetEventDetailsUseCase{EventRepository: mockRepo}

	result, err := uc.Execute("invalid-id")
	if err == nil {
		t.Fatal("expected error, got nil")
	}
	if result != nil {
		t.Errorf("expected nil result, got %+v", result)
	}
}

```

### Conclusão
&ensp; Com isso, foi possível verificar a consistência das principais funcionalidades do sistema, garantir a detecção antecipada de falhas e aumentar a confiança no processo de desenvolvimento. Além disso, a utilização de mocks para simular dependências externas contribuiu para reduzir a complexidade dos testes e manter o foco na lógica central de cada serviço.

