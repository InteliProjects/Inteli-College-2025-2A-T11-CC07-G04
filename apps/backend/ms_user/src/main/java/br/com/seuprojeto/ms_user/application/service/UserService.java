package br.com.seuprojeto.ms_user.application.service;

import br.com.seuprojeto.ms_user.domain.model.User;
import br.com.seuprojeto.ms_user.domain.port.UserRepository;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import java.util.Optional;

import br.com.seuprojeto.ms_user.config.security.JwtTokenProvider;
import br.com.seuprojeto.ms_user.adapters.inbound.web.dto.LoginRequest;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class UserService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    // Dependecy Injection
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public String login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        final UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        return jwtTokenProvider.generateToken(userDetails);
    }

    public User createUser(User user) {
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        User newUser = new User(user.getId(), user.getName(), user.getEmail(), encodedPassword, user.getBirthday());
        return userRepository.save(newUser);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<User> getUserById(UUID id) {
        return userRepository.findById(id);
    }
    
    public Optional<User> getUserByEmail(String mail) {
        return userRepository.findByEmail(mail);
    }

    public void updatePassword(UUID id, String newPassword) {
        userRepository.updatePassword(id, newPassword);
    }

    public void deleteUser(UUID id) {
        userRepository.deleteById(id);
    }
}
