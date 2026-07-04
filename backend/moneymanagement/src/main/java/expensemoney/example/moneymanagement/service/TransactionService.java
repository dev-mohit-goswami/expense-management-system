package expensemoney.example.moneymanagement.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.dto.transaction.TransactionFilterDTO;
import expensemoney.example.moneymanagement.dto.transaction.TransactionRequestDTO;
import expensemoney.example.moneymanagement.dto.transaction.TransactionResponseDTO;
import expensemoney.example.moneymanagement.entity.Category;
import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.entity.Transaction;
import expensemoney.example.moneymanagement.repository.CategoryRepository;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import expensemoney.example.moneymanagement.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final CustomerRepository customerRepository;
    private final CategoryRepository categoryRepository;

    public TransactionResponseDTO save(TransactionRequestDTO dto) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category Not Found"));

        Transaction transaction = Transaction.builder()
        .amount(dto.getAmount())
        .comment(dto.getComment())
        .transactionTime(dto.getTransactionTime())
        .customer(customer)
        .category(category)
        .build();

        Transaction saved = transactionRepository.save(transaction);

        return mapToDTO(saved);
    }

    public List<TransactionResponseDTO> getAll() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));
                

        return transactionRepository.findByCustomerId(customer.getId())
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public void delete(java.util.UUID id) {
        transactionRepository.deleteById(id);
    }

    
        private TransactionResponseDTO mapToDTO(Transaction transaction) {

        return TransactionResponseDTO.builder()
                .id(transaction.getId())
                .customerId(transaction.getCustomer().getId())
                .categoryId(transaction.getCategory().getId())
                .categoryName(transaction.getCategory().getCategoryName())
                .categoryType(transaction.getCategory().getCategoryType())
                .amount(transaction.getAmount())
                .comment(transaction.getComment())
                .icon(transaction.getCategory().getIcon())
                .transactionTime(transaction.getTransactionTime())
                .build();
        }
        public List<TransactionResponseDTO> filterTransactions(TransactionFilterDTO filterDTO) {

    Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

    String email = authentication.getName();

    Customer customer = customerRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Customer Not Found"));

    List<Transaction> transactions =
            transactionRepository.findByCustomerId(customer.getId());

    return transactions.stream()

            .filter(t -> filterDTO.getCategoryId() == null
                    || t.getCategory().getId().equals(filterDTO.getCategoryId()))

            .filter(t -> {

                if (filterDTO.getStartDate() == null)
                    return true;

                LocalDate date = t.getTransactionTime().toLocalDate();

                String op = filterDTO.getOperator();

                if (op == null || op.equals("is"))
                    return date.equals(filterDTO.getStartDate());

                if (op.equals("before"))
                    return date.isBefore(filterDTO.getStartDate());

                if (op.equals("after"))
                    return date.isAfter(filterDTO.getStartDate());

                if (op.equals("onOrBefore"))
                    return !date.isAfter(filterDTO.getStartDate());

                if (op.equals("onOrAfter"))
                    return !date.isBefore(filterDTO.getStartDate());

                if (op.equals("between")) {

                    if (filterDTO.getEndDate() == null)
                        return true;

                    return !date.isBefore(filterDTO.getStartDate())
                            && !date.isAfter(filterDTO.getEndDate());
                }

                return true;

            })

            .map(this::mapToDTO)
            .toList();
}
public TransactionResponseDTO update(UUID id, TransactionRequestDTO dto) {

    Transaction transaction = transactionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Transaction Not Found"));

    Category category = categoryRepository.findById(dto.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Category Not Found"));

    transaction.setCategory(category);
    transaction.setAmount(dto.getAmount());
    transaction.setComment(dto.getComment());
    transaction.setTransactionTime(dto.getTransactionTime());

    Transaction updated = transactionRepository.save(transaction);

    return mapToDTO(updated);
}
}