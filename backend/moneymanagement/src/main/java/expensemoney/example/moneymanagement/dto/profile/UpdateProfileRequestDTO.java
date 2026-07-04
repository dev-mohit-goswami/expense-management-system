package expensemoney.example.moneymanagement.dto.profile;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class UpdateProfileRequestDTO {

    private BigDecimal monthlyIncome;

    private BigDecimal monthlyBudget;

}