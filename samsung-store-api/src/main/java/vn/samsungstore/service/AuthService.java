package vn.samsungstore.service;

import vn.samsungstore.dto.LoginRequest;
import vn.samsungstore.dto.LoginResponse;
import vn.samsungstore.dto.RegisterRequest;

public interface AuthService {
    String register(RegisterRequest request);
    LoginResponse login(LoginRequest request);
}