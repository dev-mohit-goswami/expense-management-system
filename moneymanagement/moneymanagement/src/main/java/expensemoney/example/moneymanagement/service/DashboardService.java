package expensemoney.example.moneymanagement.service;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.dto.dashboard.DashboardResponseDTO;
import expensemoney.example.moneymanagement.dto.transaction.TransactionResponseDTO;
import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.entity.Transaction;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import expensemoney.example.moneymanagement.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final CustomerRepository customerRepository;
    private final TransactionRepository transactionRepository;

    public DashboardResponseDTO getDashboard() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        List<Transaction> transactions =
                transactionRepository.findByCustomerId(customer.getId());

        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpense = BigDecimal.ZERO;

        for (Transaction transaction : transactions) {

            if ("INCOME".equalsIgnoreCase(transaction.getCategory().getCategoryType())) {

                totalIncome = totalIncome.add(transaction.getAmount());

            } else {

                totalExpense = totalExpense.add(transaction.getAmount());

            }
        }

        BigDecimal monthlyIncome =
                customer.getMonthlyIncome() == null
                        ? BigDecimal.ZERO
                        : customer.getMonthlyIncome();

        BigDecimal monthlyBudget =
                customer.getMonthlyBudget() == null
                        ? BigDecimal.ZERO
                        : customer.getMonthlyBudget();

        BigDecimal remainingBudget =
                monthlyBudget.subtract(totalExpense);

        BigDecimal savings =
                monthlyIncome.subtract(totalExpense);

        List<TransactionResponseDTO> recentTransactions =
                transactions.stream()
                        .sorted(
                                Comparator.comparing(Transaction::getTransactionTime)
                                        .reversed())
                        .limit(5)
                        .map(this::mapToDTO)
                        .collect(Collectors.toList());

        return DashboardResponseDTO.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .monthlyIncome(monthlyIncome)
                .monthlyBudget(monthlyBudget)
                .remainingBudget(remainingBudget)
                .savings(savings)
                .recentTransactions(recentTransactions)
                .build();
    }

    private TransactionResponseDTO mapToDTO(Transaction transaction) {

        return TransactionResponseDTO.builder()
                .id(transaction.getId())
                .customerId(transaction.getCustomer().getId())
                .categoryId(transaction.getCategory().getId())
                .categoryName(transaction.getCategory().getCategoryName())
                .categoryType(transaction.getCategory().getCategoryType())
                .amount(transaction.getAmount())
                .icon(transaction.getCategory().getIcon()) 
                .comment(transaction.getComment())
                .transactionTime(transaction.getTransactionTime())
                .build();
    }
}