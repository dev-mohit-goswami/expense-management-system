package expensemoney.example.moneymanagement.dto.transaction;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import lombok.Data;

@Data
public class TransactionRequestDTO {

    private UUID categoryId;

    private BigDecimal amount;

    private String comment;

    private LocalDateTime transactionTime;


}