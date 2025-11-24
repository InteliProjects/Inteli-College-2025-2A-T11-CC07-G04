package br.com.seuprojeto.ms_user.adapters.inbound.web;

import br.com.seuprojeto.ms_user.application.service.UserService;
import br.com.seuprojeto.ms_user.domain.model.User;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.http.ResponseEntity;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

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
