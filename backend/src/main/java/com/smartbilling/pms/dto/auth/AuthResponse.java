package com.smartbilling.pms.dto.auth;

public record AuthResponse(String token, String tokenType, String email, String fullName) {
}
