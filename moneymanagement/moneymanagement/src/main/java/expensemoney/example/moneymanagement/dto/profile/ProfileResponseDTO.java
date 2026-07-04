package expensemoney.example.moneymanagement.dto.profile;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProfileResponseDTO {

    private String firstName;
    private String lastName;
    private String email;
    private BigDecimal monthlyIncome;
    private BigDecimal monthlyBudget;
    private String status;
}