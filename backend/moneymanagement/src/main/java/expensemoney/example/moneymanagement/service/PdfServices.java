package expensemoney.example.moneymanagement.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.itextpdf.text.BaseColor;
import com.itextpdf.text.Document;
import com.itextpdf.text.Font;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;

import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.entity.Transaction;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import expensemoney.example.moneymanagement.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PdfServices {

    private final TransactionRepository transactionRepository;
    private final CustomerRepository customerRepository;

    public byte[] exportPdf() throws IOException {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        List<Transaction> transactions =
                transactionRepository.findByCustomerId(customer.getId());

        ByteArrayOutputStream out = new ByteArrayOutputStream();

        Document document = new Document();

        try {

            PdfWriter.getInstance(document, out);

            document.open();

            Font title =
                    new Font(Font.FontFamily.HELVETICA, 20, Font.BOLD);

            Paragraph heading =
                    new Paragraph("Expense Management Report", title);

            heading.setSpacingAfter(20);

            document.add(heading);

            PdfPTable table = new PdfPTable(5);

            table.setWidthPercentage(100);

            table.setSpacingBefore(10);

            table.setWidths(new float[]{3,2,2,3,3});

            addHeader(table,"Category");
            addHeader(table,"Type");
            addHeader(table,"Amount");
            addHeader(table,"Comment");
            addHeader(table,"Date");
                        for (Transaction transaction : transactions) {

                table.addCell(transaction.getCategory().getCategoryName());

                table.addCell(transaction.getCategory().getCategoryType());

                table.addCell("₹ " + transaction.getAmount());

                table.addCell(
                        transaction.getComment() == null
                                ? "-"
                                : transaction.getComment());

                table.addCell(
                        transaction.getTransactionTime().toString());
            }

            document.add(table);

            document.add(new Paragraph(" "));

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

            document.add(
                    new Paragraph(
                            "Total Income : ₹ " + totalIncome));

            document.add(
                    new Paragraph(
                            "Total Expense : ₹ " + totalExpense));

            document.add(
                    new Paragraph(
                            "Balance : ₹ " + (totalIncome - totalExpense)));

            document.close();

        } catch (Exception e) {

            throw new RuntimeException(e);

        }

        return out.toByteArray();
    }
        private void addHeader(PdfPTable table, String title) {

        PdfPCell cell = new PdfPCell();

        cell.setBackgroundColor(BaseColor.LIGHT_GRAY);

        cell.setPadding(8);

        cell.setPhrase(
                new Phrase(
                        title,
                        new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD)));

        table.addCell(cell);
        }
    

}