package br.com.seuprojeto.ms_user.domain.model;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDate;
import java.util.UUID;

@Schema(description = "Represents a user in the system")
public record User(
    @Schema(description = "Unique identifier of the user", example = "123e4567-e89b-12d3-a456-426614174000")
    UUID id,
    @Schema(description = "Name of the user", example = "John Doe")
    String name,
    @Schema(description = "Email of the user", example = "john.doe@example.com")
    String email,
    @Schema(description = "Password of the user", example = "password123", writeOnly = true)
    String password,
    @Schema(description = "Birthday of the user", example = "2000-01-01")
    LocalDate birthday
) {
    
    public User(UUID id, String name, String email, String password, LocalDate birthday) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.birthday = birthday;
    }

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }
    
    public LocalDate getBirthday() {
        return birthday;
    }
}
