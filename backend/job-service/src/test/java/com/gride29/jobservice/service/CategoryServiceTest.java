package com.gride29.jobservice.service;

import com.gride29.jobservice.client.FileStorageClient;
import com.gride29.jobservice.exc.NotFoundException;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.repository.CategoryRepository;
import com.gride29.jobservice.request.category.CategoryCreateRequest;
import com.gride29.jobservice.request.category.CategoryUpdateRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class CategoryServiceTest {

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private FileStorageClient fileStorageClient;

    @Mock
    private ModelMapper modelMapper;

    @InjectMocks
    private CategoryService categoryService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateCategory() {
        CategoryCreateRequest request = new CategoryCreateRequest();
        request.setName("Engineering");
        request.setDescription("Engineering jobs");

        Category category = Category.builder()
                .name("Engineering")
                .description("Engineering jobs")
                .build();

        when(categoryRepository.save(any(Category.class))).thenReturn(category);

        Category createdCategory = categoryService.createCategory(request);

        assertNotNull(createdCategory);
        assertEquals("Engineering", createdCategory.getName());
        verify(categoryRepository, times(1)).save(any(Category.class));
    }

    @Test
    public void testGetAll() {
        Category category = Category.builder().name("Engineering").build();
        when(categoryRepository.findAll()).thenReturn(List.of(category));

        List<Category> result = categoryService.getAll();

        assertEquals(1, result.size());
        assertEquals("Engineering", result.get(0).getName());
    }

    @Test
    public void testGetCategoryById() {
        Category category = Category.builder().name("Engineering").build();
        when(categoryRepository.findById("1")).thenReturn(Optional.of(category));

        Category result = categoryService.getCategoryById("1");

        assertNotNull(result);
        assertEquals("Engineering", result.getName());
    }

    @Test
    public void testGetCategoryById_NotFound() {
        when(categoryRepository.findById("1")).thenReturn(Optional.empty());

        assertThrows(NotFoundException.class, () -> categoryService.getCategoryById("1"));
    }

    @Test
    public void testUpdateCategoryById() {
        CategoryUpdateRequest request = new CategoryUpdateRequest();
        request.setId("1");
        request.setName("Updated Name");

        Category category = Category.builder().name("Old Name").build();

        when(categoryRepository.findById("1")).thenReturn(Optional.of(category));
        when(categoryRepository.save(category)).thenReturn(category);

        Category updatedCategory = categoryService.updateCategoryById(request);

        verify(modelMapper, times(1)).map(request, category);
        verify(categoryRepository, times(1)).save(category);
    }

    @Test
    public void testDeleteCategoryById() {
        categoryService.deleteCategoryById("1");
        verify(categoryRepository, times(1)).deleteById("1");
    }
}

