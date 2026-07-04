package expensemoney.example.moneymanagement.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.dto.auth.AuthResponseDTO;
import expensemoney.example.moneymanagement.dto.auth.LoginRequest;
import expensemoney.example.moneymanagement.dto.auth.RegisterRequestDTO;
import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.jwt.JwtUtil;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private  final JwtUtil jwtUtil;

    public String register(RegisterRequestDTO request){

        if (customerRepository.findByEmail(request.getEmail()).isPresent()){
            throw new RuntimeException("Email already exists");
        }

        Customer customer = Customer.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .status("ACTIVE")
                .monthlyBudget(request.getMonthlyBudget())
                .monthlyIncome(request.getMonthlyIncome())
                .build();

        customerRepository.save(customer);

        return "Registration Successful";
    }

    public AuthResponseDTO login(LoginRequest request){

        Customer customer = customerRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                    new RuntimeException("Invalid  Email or Passowrd!"));
        
        if(!passwordEncoder.matches(
            request.getPassword(),
            customer.getPassword())){

        throw new RuntimeException("Invalid Email or Password!");
    }

    String token = jwtUtil.generateToken(
            customer.getEmail()); 
    
    return new AuthResponseDTO(
        token,
        "Login successful"
    );      
}
}

