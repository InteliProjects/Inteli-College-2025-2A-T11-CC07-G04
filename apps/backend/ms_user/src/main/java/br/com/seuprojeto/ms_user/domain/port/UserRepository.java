package br.com.seuprojeto.ms_user.domain.port;

import br.com.seuprojeto.ms_user.domain.model.User;
import java.util.UUID;
import java.util.List;
import java.util.Optional;

public interface UserRepository {
    User save(User user);
    List<User> findAll();
    Optional<User> findById(UUID id);
    Optional<User> findByEmail(String email);
    void updatePassword(UUID id, String password);
    void deleteById(UUID id);
}
