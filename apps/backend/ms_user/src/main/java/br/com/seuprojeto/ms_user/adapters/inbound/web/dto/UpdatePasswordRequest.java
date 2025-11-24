package br.com.seuprojeto.ms_user.adapters.inbound.web.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Request object for updating user password")
public class UpdatePasswordRequest {

    @Schema(description = "New password", example = "newPassword456")
    private String password;

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}

