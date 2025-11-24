package br.com.seuprojeto.ms_user.adapters.inbound.web.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Response object containing the JWT token")
public class LoginResponse {
    @Schema(description = "JWT token")
    private String token;

    public LoginResponse(String token) {
        this.token = token;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
