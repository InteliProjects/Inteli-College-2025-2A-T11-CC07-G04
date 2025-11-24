package br.com.seuprojeto.ms_user.application.service;

import br.com.seuprojeto.ms_user.domain.model.User;
import br.com.seuprojeto.ms_user.domain.port.UserRepository;
import br.com.seuprojeto.ms_user.config.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserServiceTest {

    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;
    private AuthenticationManager authenticationManager;
    private JwtTokenProvider jwtTokenProvider;

    private UserService userService;

    @BeforeEach
    void setUp() {
        userRepository = Mockito.mock(UserRepository.class);
        passwordEncoder = Mockito.mock(PasswordEncoder.class);
        authenticationManager = Mockito.mock(AuthenticationManager.class);
        jwtTokenProvider = Mockito.mock(JwtTokenProvider.class);

        // passa os 4 mocks no construtor
        userService = new UserService(userRepository, passwordEncoder, authenticationManager, jwtTokenProvider);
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
        when(passwordEncoder.encode("123456")).thenReturn("encoded-password");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User result = userService.createUser(user);

        assertNotNull(result);
        assertEquals("Alice", result.getName());
        verify(userRepository, times(1)).save(any(User.class));
    }
}
