package expensemoney.example.moneymanagement.dto.auth;

import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class AuthResponseDTO {

    private String token;

    private String message;


}
