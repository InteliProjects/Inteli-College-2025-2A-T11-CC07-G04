package br.com.seuprojeto.ms_user.adapters.inbound.web;

import br.com.seuprojeto.ms_user.adapters.inbound.web.dto.UpdatePasswordRequest;
import br.com.seuprojeto.ms_user.application.service.UserService;
import br.com.seuprojeto.ms_user.domain.model.User;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;



import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/")
@Tag(name = "Users", description = "Endpoints for managing users")
public class UserController {
    
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @Operation(summary = "Create a new user")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "User created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input")
    })
    @PostMapping("/v1/users")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User created = userService.createUser(user);
        return ResponseEntity.status(201).body(created);
    }

    
    @Operation(summary = "Get all users")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "List of users returned successfully")
    })
    @GetMapping("/v1/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @Operation(summary = "Get a user by ID")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "User found"),
        @ApiResponse(responseCode = "404", description = "User not found")
    })
    @GetMapping("/v1/users/{id}")
    public ResponseEntity<Optional<User>> getUserById(@PathVariable UUID id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @Operation(summary = "Get a user by email")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "User found"),
        @ApiResponse(responseCode = "404", description = "User not found")
    })
    @GetMapping("/v1/users/by-email")
    public ResponseEntity<User> getUserByEmail(@RequestParam String email) {
        return userService.getUserByEmail(email)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());

    }

    @Operation(summary = "Update a user's password")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Password updated successfully"),
        @ApiResponse(responseCode = "404", description = "User not found")
    })
    @PutMapping("/v1/users/{id}/password")
    public ResponseEntity<Void> updatePassword(@PathVariable UUID id, @RequestBody UpdatePasswordRequest request) {
        userService.updatePassword(id, request.getPassword());
        return ResponseEntity.noContent().build();
        
    }
    
    @Operation(summary = "Delete a user")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "User deleted successfully"),
        @ApiResponse(responseCode = "404", description = "User not found")
    })
    @DeleteMapping("/v1/users/{id}") 
    public ResponseEntity<Void> deleteUser(@PathVariable UUID id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
    
    // Endpoint para checar a saúde da aplicação/pod.
    @Operation(
        summary = "Health Check",
        description = "Verifica se a aplicação está funcionando corretamente. Retorna 'OK' se tudo estiver normal."
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Aplicação funcionando normalmente")
    })

    @GetMapping("/v1/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("OK");
    }
    
    // Endpoint específico para testes de integração CRUD
    @Operation(
        summary = "Teste de Integração CRUD",
        description = "Executa um teste completo de CRUD (Create-Read-Delete) para validação de integração. Cria um usuário, verifica se foi criado corretamente e depois o remove automaticamente."
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Teste CRUD executado com sucesso"),
        @ApiResponse(responseCode = "500", description = "Erro durante execução do teste CRUD")
    })
    @PostMapping("/v1/integration-test/crud")
    public ResponseEntity<String> integrationTestCrud(
        @Parameter(description = "Dados do usuário para teste") @RequestBody User testUser) {
        try {
            // Step 1: Criar usuário
            User createdUser = userService.createUser(testUser);
            
            // Step 2: Buscar usuário criado
            Optional<User> foundUser = userService.getUserById(createdUser.getId());
            
            if (foundUser.isPresent()) {
                // Step 3: Deletar usuário de teste (cleanup)
                userService.deleteUser(createdUser.getId());
                
                return ResponseEntity.ok(
                    "CRUD Test SUCCESS: Created user " + createdUser.getId() + 
                    ", found user " + foundUser.get().getName() + 
                    ", deleted user successfully"
                );
            } else {
                return ResponseEntity.status(500).body("CRUD Test FAILED: User created but not found");
            }
            
        } catch (Exception e) {
            return ResponseEntity.status(500).body("CRUD Test ERROR: " + e.getMessage());
        }
    }
    
    // Endpoint para análise de headers de segurança
    @Operation(
        summary = "Análise de Headers de Segurança",
        description = "Retorna informações sobre headers de segurança HTTP recomendados e aplica headers de segurança na resposta para testes de integração."
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Análise de headers retornada com sucesso")
    })
    @GetMapping("/v1/integration-test/security-headers")
    public ResponseEntity<String> integrationTestSecurityHeaders() {
        // Simula análise de headers de segurança para testes
        StringBuilder headerAnalysis = new StringBuilder("Security Headers Analysis:\n");
        
        // Headers que deveriam estar presentes para segurança
        String[] expectedHeaders = {
            "X-Frame-Options: DENY/SAMEORIGIN", 
            "X-Content-Type-Options: nosniff",
            "X-XSS-Protection: 1; mode=block",
            "Cache-Control: no-cache, no-store",
            "Pragma: no-cache"
        };
        
        for (String header : expectedHeaders) {
            headerAnalysis.append("- ").append(header).append("\n");
        }
        
        headerAnalysis.append("\nNote: This endpoint provides security header recommendations for integration testing.");
        
        return ResponseEntity.ok()
            .header("X-Content-Type-Options", "nosniff")
            .header("X-Frame-Options", "DENY")
            .header("Cache-Control", "no-cache, no-store, must-revalidate")
            .header("Pragma", "no-cache")
            .body(headerAnalysis.toString());
    }
    
    // Endpoint para teste de conectividade e monitoramento avançado
    @Operation(
        summary = "Monitoramento Avançado do Sistema",
        description = "Executa verificações de saúde do sistema incluindo conectividade com banco de dados, uso de memória e tempo de resposta."
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Sistema saudável - relatório de monitoramento retornado"),
        @ApiResponse(responseCode = "500", description = "Problemas detectados no sistema")
    })
    @GetMapping("/v1/integration-test/monitoring")
    public ResponseEntity<String> integrationTestMonitoring() {
        try {
            // Simular verificações de monitoramento
            long startTime = System.currentTimeMillis();
            
            // Test 1: Database connectivity (através do service)
            List<User> users = userService.getAllUsers();
            long dbResponseTime = System.currentTimeMillis() - startTime;
            
            // Test 2: Memory check
            Runtime runtime = Runtime.getRuntime();
            long totalMemory = runtime.totalMemory();
            long freeMemory = runtime.freeMemory();
            long usedMemory = totalMemory - freeMemory;
            
            String monitoringReport = String.format(
                "Monitoring Report:\n" +
                "- Database: CONNECTED (response: %dms, users: %d)\n" +
                "- Memory: %d/%d MB used (%.1f%%)\n" +
                "- Status: HEALTHY\n" +
                "- Timestamp: %d",
                dbResponseTime,
                users.size(),
                usedMemory / 1024 / 1024,
                totalMemory / 1024 / 1024,
                (double) usedMemory / totalMemory * 100,
                System.currentTimeMillis()
            );
            
            return ResponseEntity.ok(monitoringReport);
            
        } catch (Exception e) {
            return ResponseEntity.status(500).body(
                "Monitoring ERROR: " + e.getMessage() + "\nStatus: UNHEALTHY"
            );
        }
    }
    
}
