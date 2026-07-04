package expensemoney.example.moneymanagement.service;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.dto.profile.ProfileResponseDTO;
import expensemoney.example.moneymanagement.dto.profile.UpdateProfileRequestDTO;
import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final CustomerRepository customerRepository;

    // GET PROFILE
    public ProfileResponseDTO getProfile() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        return ProfileResponseDTO.builder()
                .firstName(customer.getFirstName())
                .lastName(customer.getLastName())
                .email(customer.getEmail())
                .monthlyIncome(customer.getMonthlyIncome())
                .monthlyBudget(customer.getMonthlyBudget())
                .status(customer.getStatus())
                .build();
    }

    // UPDATE PROFILE
    public ProfileResponseDTO updateProfile(UpdateProfileRequestDTO dto) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        customer.setMonthlyIncome(dto.getMonthlyIncome());
        customer.setMonthlyBudget(dto.getMonthlyBudget());

        customerRepository.save(customer);

        return ProfileResponseDTO.builder()
                .firstName(customer.getFirstName())
                .lastName(customer.getLastName())
                .email(customer.getEmail())
                .monthlyIncome(customer.getMonthlyIncome())
                .monthlyBudget(customer.getMonthlyBudget())
                .status(customer.getStatus())
                .build();
    }
}