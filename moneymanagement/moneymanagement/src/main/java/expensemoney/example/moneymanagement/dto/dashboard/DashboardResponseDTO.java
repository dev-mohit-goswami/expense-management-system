package expensemoney.example.moneymanagement.dto.dashboard;

import java.math.BigDecimal;
import java.util.List;

import expensemoney.example.moneymanagement.dto.transaction.TransactionResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponseDTO {

    private BigDecimal totalIncome;

    private BigDecimal totalExpense;

    private BigDecimal monthlyIncome;

    private BigDecimal monthlyBudget;

    private BigDecimal remainingBudget;

    private BigDecimal savings;

    private List<TransactionResponseDTO> recentTransactions;
}