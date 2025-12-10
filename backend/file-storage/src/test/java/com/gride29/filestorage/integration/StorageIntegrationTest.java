package com.gride29.filestorage.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.filestorage.repository.FileRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class StorageIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private FileRepository fileRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private MockMvc mockMvc;

    private String baseUrl;
    private String fileId;

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        baseUrl = "/v1/file-storage";
    }

    @AfterEach
    public void tearDown() throws Exception {
        if (fileId != null) {
            mockMvc.perform(delete(baseUrl + "/delete/" + fileId)
                            .contentType(MediaType.APPLICATION_JSON));

            if (fileRepository.existsById(fileId)) {
                fileRepository.deleteById(fileId);
            }
            
            String basePath = System.getProperty("user.dir") + "/file-storage/src/main/resources/attachments/" + fileId;
            Files.deleteIfExists(Paths.get(basePath));
            Files.deleteIfExists(Paths.get(basePath + ".pdf"));

            fileId = null;
        }
    }

    @Test
    public void testUploadImageToFileSystem() throws Exception {
        MockMultipartFile file = new MockMultipartFile("image", "image.jpg", "image/jpeg", "image content".getBytes());

        MvcResult result = mockMvc.perform(multipart(baseUrl + "/upload")
                        .file(file))
                .andExpect(status().isOk())
                .andReturn();

        fileId = result.getResponse().getContentAsString();
        assertTrue(Files.exists(Paths.get(System.getProperty("user.dir") + "/file-storage/src/main/resources/attachments/" + fileId)));
    }

    @Test
    public void testUploadPdfToFileSystem() throws Exception {
        MockMultipartFile file = new MockMultipartFile("pdf", "file.pdf", "application/pdf", "pdf content".getBytes());

        MvcResult result = mockMvc.perform(multipart(baseUrl + "/upload-pdf")
                        .file(file))
                .andExpect(status().isOk())
                .andReturn();

        fileId = result.getResponse().getContentAsString();
        assertTrue(Files.exists(Paths.get(System.getProperty("user.dir") + "/file-storage/src/main/resources/attachments/" + fileId + ".pdf")));
    }

    @Test
    public void testUploadInvalidFileType() throws Exception {
        MockMultipartFile file = new MockMultipartFile("pdf", "image.jpg", "image/jpeg", "content".getBytes());

        mockMvc.perform(multipart(baseUrl + "/upload-pdf")
                        .file(file))
                .andExpect(status().isBadRequest());
    }

    @Test
    public void testDownloadPdfFromFileSystem() throws Exception {
        MockMultipartFile file = new MockMultipartFile("pdf", "file.pdf", "application/pdf", "pdf content".getBytes());

        MvcResult uploadResult = mockMvc.perform(multipart(baseUrl + "/upload-pdf")
                        .file(file))
                .andExpect(status().isOk())
                .andReturn();

        fileId = uploadResult.getResponse().getContentAsString();

        mockMvc.perform(get(baseUrl + "/download/{id}", fileId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_PDF))
                .andExpect(content().bytes("pdf content".getBytes()));
    }

    @Test
    public void testDownloadNonExistentFile() throws Exception {
        mockMvc.perform(get(baseUrl + "/download/{id}", "non-existent-id")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    public void testDeleteImageFromFileSystem() throws Exception {
        MockMultipartFile file = new MockMultipartFile("image", "image.jpg", "image/jpeg", "image content".getBytes());

        MvcResult uploadResult = mockMvc.perform(multipart(baseUrl + "/upload")
                        .file(file))
                .andExpect(status().isOk())
                .andReturn();

        fileId = uploadResult.getResponse().getContentAsString();

        mockMvc.perform(delete(baseUrl + "/delete/{id}", fileId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());

        assertTrue(Files.notExists(Paths.get(System.getProperty("user.dir") + "/file-storage/src/main/resources/attachments/" + fileId)));

        fileId = null; 
    }

    @Test
    public void testDeleteNonExistentFile() throws Exception {
        mockMvc.perform(delete(baseUrl + "/delete/{id}", "non-existent-id")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }
}
