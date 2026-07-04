package expensemoney.example.moneymanagement.dto.auth;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class RegisterRequestDTO {

    private String firstName;
    
    private String lastName;

    private String email;
    
    private String password;

    private BigDecimal monthlyBudget;
    
    private BigDecimal monthlyIncome;

}
