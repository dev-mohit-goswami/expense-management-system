package expensemoney.example.moneymanagement.dto.transaction;

import java.time.LocalDate;
import java.util.UUID;

import lombok.Data;

@Data
public class TransactionFilterDTO {

    private UUID categoryId;

    private String operator;

    private LocalDate startDate;

    private LocalDate endDate;
}