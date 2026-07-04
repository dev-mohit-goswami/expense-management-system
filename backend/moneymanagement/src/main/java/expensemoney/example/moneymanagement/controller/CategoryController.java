package expensemoney.example.moneymanagement.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;

import expensemoney.example.moneymanagement.dto.category.CategoryRequestDTO;
import expensemoney.example.moneymanagement.dto.category.CategoryResponseDTO;
import expensemoney.example.moneymanagement.service.CategoryService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping
    public CategoryResponseDTO save(
            @RequestBody CategoryRequestDTO dto) {

        return categoryService.save(dto);
    }

    @GetMapping
    public List<CategoryResponseDTO> getAll() {

        return categoryService.getAll();
    }

    @GetMapping("/{id}")
    public CategoryResponseDTO getById(
            @PathVariable UUID id) {

        return categoryService.getById(id);
    }

    @PutMapping("/{id}")
    public CategoryResponseDTO update(
            @PathVariable UUID id,
            @RequestBody CategoryRequestDTO dto) {

        return categoryService.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public String delete(
            @PathVariable UUID id) {

        categoryService.delete(id);

        return "Category Deleted Successfully";
    }

}