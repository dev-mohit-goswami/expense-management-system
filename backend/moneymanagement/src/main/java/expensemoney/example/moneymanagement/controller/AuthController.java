package expensemoney.example.moneymanagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import expensemoney.example.moneymanagement.dto.auth.AuthResponseDTO;
import expensemoney.example.moneymanagement.dto.auth.LoginRequest;
import expensemoney.example.moneymanagement.dto.auth.RegisterRequestDTO;
import expensemoney.example.moneymanagement.service.AuthService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody RegisterRequestDTO dto) {

        authService.register(dto);

        return ResponseEntity.ok("Registration Successful");
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(
            @RequestBody LoginRequest dto) {

        return ResponseEntity.ok(authService.login(dto));
    }
}