package expensemoney.example.moneymanagement.service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.dto.category.CategoryRequestDTO;
import expensemoney.example.moneymanagement.dto.category.CategoryResponseDTO;
import expensemoney.example.moneymanagement.entity.Category;
import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.repository.CategoryRepository;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final CustomerRepository customerRepository;

    public CategoryResponseDTO save(CategoryRequestDTO dto) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        Category category = Category.builder()
                .categoryName(dto.getCategoryName())
                .categoryDescription(dto.getCategoryDescription())
                .categoryType(dto.getCategoryType())
                .customer(customer)
                .icon(dto.getIcon()) 
                .build();

        return mapToDTO(categoryRepository.save(category));
    }

    public List<CategoryResponseDTO> getAll() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        return categoryRepository.findByCustomerId(customer.getId())
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public CategoryResponseDTO getById(UUID id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category Not Found"));

        return mapToDTO(category);
    }

    public CategoryResponseDTO update(UUID id, CategoryRequestDTO dto) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category Not Found"));

        category.setCategoryName(dto.getCategoryName());
        category.setCategoryDescription(dto.getCategoryDescription());
        category.setCategoryType(dto.getCategoryType());
        category.setIcon(dto.getIcon());

        return mapToDTO(categoryRepository.save(category));
    }

    public void delete(UUID id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category Not Found"));

        categoryRepository.delete(category);
    }

    private CategoryResponseDTO mapToDTO(Category category) {

        return CategoryResponseDTO.builder()
                .id(category.getId())
                .customerId(category.getCustomer().getId())
                .categoryName(category.getCategoryName())
                .categoryDescription(category.getCategoryDescription())
                .categoryType(category.getCategoryType())
                .icon(category.getIcon())
                .build();
    }
}