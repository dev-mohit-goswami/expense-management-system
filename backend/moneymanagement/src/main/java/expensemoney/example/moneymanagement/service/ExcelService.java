package expensemoney.example.moneymanagement.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.entity.Transaction;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import expensemoney.example.moneymanagement.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExcelService {

    private final TransactionRepository transactionRepository;
    private final CustomerRepository customerRepository;

    public byte[] exportExcel() throws IOException {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        List<Transaction> transactions =
                transactionRepository.findByCustomerId(customer.getId());

        XSSFWorkbook workbook = new XSSFWorkbook();

        XSSFSheet sheet =
                workbook.createSheet("Transactions");

        int rowNum = 0;

        Row header = sheet.createRow(rowNum++);

        header.createCell(0).setCellValue("Category");
        header.createCell(1).setCellValue("Type");
        header.createCell(2).setCellValue("Amount");
        header.createCell(3).setCellValue("Comment");
        header.createCell(4).setCellValue("Date");
                for (Transaction transaction : transactions) {

            Row row = sheet.createRow(rowNum++);

            row.createCell(0)
                    .setCellValue(
                            transaction.getCategory().getCategoryName());

            row.createCell(1)
                    .setCellValue(
                            transaction.getCategory().getCategoryType());

            row.createCell(2)
                    .setCellValue(
                            transaction.getAmount().doubleValue());

            row.createCell(3)
                    .setCellValue(
                            transaction.getComment() == null
                                    ? "-"
                                    : transaction.getComment());

            row.createCell(4)
                    .setCellValue(
                            transaction.getTransactionTime().toString());
        }

        double totalIncome = transactions.stream()
                .filter(t -> t.getCategory()
                        .getCategoryType()
                        .equalsIgnoreCase("INCOME"))
                .mapToDouble(t -> t.getAmount().doubleValue())
                .sum();

        double totalExpense = transactions.stream()
                .filter(t -> t.getCategory()
                        .getCategoryType()
                        .equalsIgnoreCase("EXPENSE"))
                .mapToDouble(t -> t.getAmount().doubleValue())
                .sum();

        Row incomeRow = sheet.createRow(rowNum++);
        incomeRow.createCell(0).setCellValue("Total Income");
        incomeRow.createCell(1).setCellValue(totalIncome);

        Row expenseRow = sheet.createRow(rowNum++);
        expenseRow.createCell(0).setCellValue("Total Expense");
        expenseRow.createCell(1).setCellValue(totalExpense);

        Row balanceRow = sheet.createRow(rowNum++);
        balanceRow.createCell(0).setCellValue("Balance");
        balanceRow.createCell(1).setCellValue(totalIncome - totalExpense);
        for (int i = 0; i < 5; i++) {
            sheet.autoSizeColumn(i);
        }

        ByteArrayOutputStream out = new ByteArrayOutputStream();

        workbook.write(out);

        workbook.close();

        return out.toByteArray();
    }
}