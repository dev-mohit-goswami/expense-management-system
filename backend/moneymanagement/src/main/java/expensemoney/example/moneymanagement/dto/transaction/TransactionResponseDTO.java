package expensemoney.example.moneymanagement.dto.transaction;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionResponseDTO {

    private UUID id;

    private UUID customerId;

    private UUID categoryId;

    private String icon;

    private String categoryName;

    private String categoryType;

    private BigDecimal amount;

    private String comment;

    private LocalDateTime transactionTime;
}