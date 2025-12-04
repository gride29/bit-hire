package com.gride29.jobservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.dto.CategoryDto;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.request.category.CategoryCreateRequest;
import com.gride29.jobservice.request.category.CategoryUpdateRequest;
import com.gride29.jobservice.service.CategoryService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class CategoryControllerTest {

    @Mock
    private CategoryService categoryService;

    @Mock
    private ModelMapper modelMapper;

    private CategoryController categoryController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        categoryController = new CategoryController(categoryService, modelMapper);
        mockMvc = MockMvcBuilders.standaloneSetup(categoryController).build();
    }

    @Test
    public void testCreateCategory() throws Exception {
        CategoryCreateRequest request = new CategoryCreateRequest();
        request.setName("Engineering");
        request.setDescription("Engineering jobs");

        Category category = Category.builder()
                .name("Engineering")
                .description("Engineering jobs")
                .build();
        
        CategoryDto categoryDto = new CategoryDto();
        categoryDto.setName("Engineering");

        when(categoryService.createCategory(any(CategoryCreateRequest.class))).thenReturn(category);
        when(modelMapper.map(category, CategoryDto.class)).thenReturn(categoryDto);

        mockMvc.perform(post("/v1/job-service/category/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Engineering"));
    }

    @Test
    public void testGetAllCategories() throws Exception {
        Category category = Category.builder().name("Engineering").build();
        CategoryDto categoryDto = new CategoryDto();
        
        when(categoryService.getAll()).thenReturn(List.of(category));
        when(modelMapper.map(category, CategoryDto.class)).thenReturn(categoryDto);

        mockMvc.perform(get("/v1/job-service/category/getAll"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testGetCategoryById() throws Exception {
        Category category = Category.builder().name("Engineering").build();
        CategoryDto categoryDto = new CategoryDto();
        categoryDto.setName("Engineering");
        
        when(categoryService.getCategoryById("1")).thenReturn(category);
        when(modelMapper.map(category, CategoryDto.class)).thenReturn(categoryDto);

        mockMvc.perform(get("/v1/job-service/category/getCategoryById/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Engineering"));
    }

    @Test
    public void testUpdateCategory() throws Exception {
        CategoryUpdateRequest request = new CategoryUpdateRequest();
        request.setId("1");
        request.setName("Updated Name");

        Category category = Category.builder().name("Updated Name").build();
        CategoryDto categoryDto = new CategoryDto();
        categoryDto.setName("Updated Name");

        when(categoryService.updateCategoryById(any(CategoryUpdateRequest.class))).thenReturn(category);
        when(modelMapper.map(category, CategoryDto.class)).thenReturn(categoryDto);

        mockMvc.perform(put("/v1/job-service/category/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Updated Name"));
    }

    @Test
    public void testDeleteCategoryById() throws Exception {
        mockMvc.perform(delete("/v1/job-service/category/deleteCategoryById/1"))
                .andExpect(status().isOk());
    }
}
