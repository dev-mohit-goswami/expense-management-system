package expensemoney.example.moneymanagement.dto.category;

import lombok.Data;

@Data
public class CategoryRequestDTO {

    private String icon;

    private String categoryName;
    
    private String categoryDescription;

    private String categoryType;

}
