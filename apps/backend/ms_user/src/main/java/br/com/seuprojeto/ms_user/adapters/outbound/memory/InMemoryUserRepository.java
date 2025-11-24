package br.com.seuprojeto.ms_user.adapters.outbound.memory;

import br.com.seuprojeto.ms_user.domain.model.User;
import br.com.seuprojeto.ms_user.domain.port.UserRepository;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class InMemoryUserRepository implements UserRepository{

    private final Map<UUID, User> users = new ConcurrentHashMap<>();

    @Override
    public User save(User user) {
        if (user.getId() == null) {
            user = new User(UUID.randomUUID(), user.getName(), user.getEmail(), user.getPassword(), user.getBirthday());
        }
        users.put(user.getId(), user);
        return user;
    }

    @Override
    public List<User> findAll() {
        return new ArrayList<>(users.values());
    }

    @Override
    public Optional<User> findById(UUID id) {
        return Optional.ofNullable(users.get(id));
    }
    
    @Override
    public Optional<User> findByEmail(String email) {
        return users.values().stream().filter(user -> user.getEmail().equalsIgnoreCase(email)).findFirst();
    }

    @Override
    public void updatePassword(UUID id, String password) {
        User user = users.get(id);
        if (user != null) {
            User updatedUser = new User(user.getId(), user.getName(), user.getEmail(), password, user.getBirthday());
            users.put(id, updatedUser);
        }
    }

    @Override
    public void deleteById(UUID id) {
        users.remove(id);
    }

}
