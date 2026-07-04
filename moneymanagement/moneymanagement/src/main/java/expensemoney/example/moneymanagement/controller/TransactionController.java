package expensemoney.example.moneymanagement.controller;
import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import expensemoney.example.moneymanagement.dto.transaction.TransactionFilterDTO;
import expensemoney.example.moneymanagement.dto.transaction.TransactionRequestDTO;
import expensemoney.example.moneymanagement.dto.transaction.TransactionResponseDTO;
import expensemoney.example.moneymanagement.service.TransactionService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
@CrossOrigin("*")
public class TransactionController {

    private final TransactionService service;

    @PostMapping
    public TransactionResponseDTO save(@RequestBody TransactionRequestDTO dto) {
        return service.save(dto);
    }

    @GetMapping
    public List<TransactionResponseDTO> getAll() {
        return service.getAll();
    }
    @PutMapping("/{id}")
    public TransactionResponseDTO update(
            @PathVariable UUID id,
            @RequestBody TransactionRequestDTO dto) {

        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable UUID id) {
        service.delete(id);
        return "Transaction Deleted Successfully";
    }

    @PostMapping("/filter")
    public List<TransactionResponseDTO> filterTransactions(
            @RequestBody TransactionFilterDTO filterDTO) {

        return service.filterTransactions(filterDTO);
    }
}