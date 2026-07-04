package com.smartbilling.pms.service;

import com.smartbilling.pms.dto.auth.AuthResponse;
import com.smartbilling.pms.dto.auth.LoginRequest;
import com.smartbilling.pms.dto.auth.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
