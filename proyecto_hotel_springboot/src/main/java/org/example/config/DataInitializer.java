package org.example.config;

import org.example.modules.usuario.entity.Usuario;
import org.example.modules.usuario.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seed(UsuarioRepository users, PasswordEncoder enc) {
        return args -> {
            if (users.findByEmail("admin@hotel.com").isEmpty()) {
                Usuario u = new Usuario();
                u.setNombre("Administrador");
                u.setEmail("admin@hotel.com");
                u.setContrasena(enc.encode("admin123"));
                u.setRol("ROLE_ADMIN");
                u.setActivo(true);
                users.save(u);
            }
        };
    }
}
