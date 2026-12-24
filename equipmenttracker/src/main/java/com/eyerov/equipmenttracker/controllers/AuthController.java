package com.eyerov.equipmenttracker.controllers;

import com.eyerov.equipmenttracker.dtos.AuthResponseDTO;
import com.eyerov.equipmenttracker.dtos.LoginRequestDTO;
import com.eyerov.equipmenttracker.dtos.RegisterRequestDTO;
import com.eyerov.equipmenttracker.entity.AppUser;
import com.eyerov.equipmenttracker.services.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.beans.factory.config.CustomEditorConfigurer;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }


    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(
            @Valid @RequestBody RegisterRequestDTO dto) {

        AuthResponseDTO user = authService.registerNewUser(dto);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(user);
    }


    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(
            @Valid @RequestBody LoginRequestDTO dto,
            HttpServletRequest request) {

        AuthResponseDTO user = authService.login(dto);


        HttpSession oldSession = request.getSession(false);

        if (oldSession != null) {
            oldSession.invalidate();
        }


        HttpSession session = request.getSession(true);

        session.setAttribute("userId", user.getId());

        return ResponseEntity.ok(user);
    }


    @GetMapping("/me")
    public ResponseEntity<AuthResponseDTO> currentUser(
            HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .build();
        }

        AuthResponseDTO user = authService.getUserById(userId);

        return ResponseEntity.ok(user);
    }


    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(
            HttpServletRequest request) {

        HttpSession session = request.getSession(false);

        if (session != null) {
            session.invalidate();
        }

        return ResponseEntity.ok(
                Map.of("message", "Logged out successfully")
        );
    }
}