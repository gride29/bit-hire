package com.gride29.jobservice.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.dto.CategoryDto;
import com.gride29.jobservice.request.category.CategoryCreateRequest;
import com.gride29.jobservice.request.category.CategoryUpdateRequest;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class CategoryIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    private MockMvc mockMvc;
    private String baseUrl = "/v1/job-service/category";
    private String categoryId;

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testCreateCategory() throws Exception {
        CategoryCreateRequest request = new CategoryCreateRequest();
        request.setName("New Category");
        request.setDescription("Description");

        MvcResult result = mockMvc.perform(post(baseUrl + "/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("New Category"))
                .andReturn();

        String responseString = result.getResponse().getContentAsString();
        CategoryDto categoryDto = objectMapper.readValue(responseString, CategoryDto.class);
        categoryId = categoryDto.getId();
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetAllCategories() throws Exception {
        testCreateCategory();

        mockMvc.perform(get(baseUrl + "/getAll")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetCategoryById() throws Exception {
        testCreateCategory();
        mockMvc.perform(get(baseUrl + "/getCategoryById/{id}", categoryId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(categoryId));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testUpdateCategory() throws Exception {
        testCreateCategory();
        CategoryUpdateRequest request = new CategoryUpdateRequest();
        request.setId(categoryId);
        request.setName("Updated Category");
        request.setDescription("Updated Description");

        mockMvc.perform(put(baseUrl + "/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Updated Category"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testDeleteCategoryById() throws Exception {
        testCreateCategory();
        mockMvc.perform(delete(baseUrl + "/deleteCategoryById/{id}", categoryId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }
}
