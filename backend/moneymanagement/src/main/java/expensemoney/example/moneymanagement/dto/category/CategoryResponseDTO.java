package expensemoney.example.moneymanagement.dto.category;

import java.util.UUID;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryResponseDTO {

    private String icon;

    private UUID id;

    private UUID customerId;

    private String categoryName;

    private String categoryDescription;

    private String categoryType;
}