package com.gride29.filestorage.controller;

import com.gride29.filestorage.exc.GenericErrorResponse;
import com.gride29.filestorage.exc.GeneralExceptionHandler;
import com.gride29.filestorage.service.StorageService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.multipart.MultipartFile;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class StorageControllerTest {

    @Mock
    private StorageService storageService;

    @InjectMocks
    private StorageController storageController;

    private MockMvc mockMvc;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        this.mockMvc = MockMvcBuilders.standaloneSetup(storageController)
                .setControllerAdvice(new GeneralExceptionHandler())
                .build();
    }

    @Test
    public void testUploadImageToFileSystem() throws Exception {
        MockMultipartFile file = new MockMultipartFile("image", "image.jpg", "image/jpeg", "image content".getBytes());
        when(storageService.uploadImageToFileSystem(any(MultipartFile.class))).thenReturn("fileId");

        mockMvc.perform(multipart("/v1/file-storage/upload")
                        .file(file))
                .andExpect(status().isOk())
                .andExpect(content().string("fileId"));

        verify(storageService, times(1)).uploadImageToFileSystem(any(MultipartFile.class));
}

    @Test
    public void testUploadPdfToFileSystem() throws Exception {
        MockMultipartFile file = new MockMultipartFile("pdf", "file.pdf", "application/pdf", "pdf content".getBytes());
        when(storageService.uploadPdfToFileSystem(any(MultipartFile.class))).thenReturn("fileId");

        mockMvc.perform(multipart("/v1/file-storage/upload-pdf")
                        .file(file))
                .andExpect(status().isOk())
                .andExpect(content().string("fileId"));

        verify(storageService, times(1)).uploadPdfToFileSystem(any(MultipartFile.class));
}

    @Test
    public void testDownloadPdfFromFileSystem() throws Exception {
        byte[] fileContent = "file content".getBytes();
        when(storageService.downloadFileFromFileSystem(anyString())).thenReturn(fileContent);

        mockMvc.perform(get("/v1/file-storage/download/{id}", "fileId"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_PDF))
                .andExpect(content().bytes(fileContent));

        verify(storageService, times(1)).downloadFileFromFileSystem("fileId");
    }

    @Test
    public void testDownloadPdfFromFileSystemNotFound() throws Exception {
        when(storageService.downloadFileFromFileSystem(anyString()))
                .thenThrow(GenericErrorResponse.builder()
                        .httpStatus(HttpStatus.NOT_FOUND)
                        .message("File not found")
                        .build());

        mockMvc.perform(get("/v1/file-storage/download/{id}", "fileId"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("File not found"));
    }

    @Test
    public void testDeleteImageFromFileSystem() throws Exception {
        doNothing().when(storageService).deleteImageFromFileSystem(anyString());

        mockMvc.perform(delete("/v1/file-storage/delete/{id}", "fileId"))
                .andExpect(status().isOk());

        verify(storageService, times(1)).deleteImageFromFileSystem("fileId");
    }
}
