package org.example.modules.auth.controller;

import jakarta.validation.Valid;
import org.example.modules.auth.dto.*;
import org.example.modules.auth.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping({ "/auth", "/api/auth" })
public class AuthController {
    private final AuthService service;

    public AuthController(AuthService s) {
        service = s;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest r) {
        return service.login(r);
    }
}
