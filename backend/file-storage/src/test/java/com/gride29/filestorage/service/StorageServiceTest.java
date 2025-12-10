package com.gride29.filestorage.service;

import com.gride29.filestorage.exc.GenericErrorResponse;
import com.gride29.filestorage.model.File;
import com.gride29.filestorage.repository.FileRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class StorageServiceTest {

    @Mock
    private FileRepository fileRepository;

    @Mock
    private MultipartFile multipartFile;

    @InjectMocks
    private StorageService storageService;

    private String folderPath;
    private String fileId;
    private String filePath;

    @BeforeEach
    public void setUp() {
        folderPath = System.getProperty("user.dir") + "/file-storage/src/main/resources/attachments";
        storageService.init();

        fileId = UUID.randomUUID().toString();
        filePath = folderPath + "/" + fileId;

        java.io.File targetFolder = new java.io.File(folderPath);
        if (!targetFolder.exists()) {
            targetFolder.mkdirs();
        }
    }

    @Test
    public void testUploadImageToFileSystem() throws IOException {
        when(multipartFile.getContentType()).thenReturn("image/jpeg");

        String fileId = storageService.uploadImageToFileSystem(multipartFile);

        assertNotNull(fileId);
        verify(multipartFile, times(1)).transferTo(any(java.io.File.class));
        verify(fileRepository, times(1)).save(any(File.class));
    }

    @Test
    public void testUploadImageToFileSystemIOException() throws IOException {
        doThrow(new IOException("Disk full")).when(multipartFile).transferTo(any(java.io.File.class));

        GenericErrorResponse exception = assertThrows(GenericErrorResponse.class, () -> {
            storageService.uploadImageToFileSystem(multipartFile);
        });

        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, exception.getHttpStatus());
        assertEquals("Unable to save file to storage", exception.getMessage());
    }

    @Test
    public void testUploadPdfToFileSystem() throws IOException {
        when(multipartFile.getContentType()).thenReturn("application/pdf");

        String fileId = storageService.uploadPdfToFileSystem(multipartFile);

        assertNotNull(fileId);
        verify(multipartFile, times(1)).transferTo(any(java.io.File.class));
        verify(fileRepository, times(1)).save(any(File.class));
    }

    @Test
    public void testUploadPdfToFileSystemWithInvalidFileType() {
        when(multipartFile.getContentType()).thenReturn("image/jpeg");

        GenericErrorResponse exception = assertThrows(GenericErrorResponse.class, () -> {
            storageService.uploadPdfToFileSystem(multipartFile);
        });

        assertEquals(HttpStatus.BAD_REQUEST, exception.getHttpStatus());
        assertEquals("Invalid file type. Only PDF files are allowed.", exception.getMessage());
    }

    @Test
    public void testDownloadFileFromFileSystem() throws IOException {
        File file = File.builder().id(fileId).filePath(filePath).build();
        when(fileRepository.findById(fileId)).thenReturn(Optional.of(file));
        java.io.File physicalFile = new java.io.File(filePath);
        physicalFile.createNewFile();

        byte[] data = storageService.downloadFileFromFileSystem(fileId);

        assertNotNull(data);
        verify(fileRepository, times(1)).findById(fileId);

        physicalFile.delete();
    }

    @Test
    public void testDownloadFileFromFileSystemFileNotFound() {
        when(fileRepository.findById(fileId)).thenReturn(Optional.empty());

        GenericErrorResponse exception = assertThrows(GenericErrorResponse.class, () -> {
            storageService.downloadFileFromFileSystem(fileId);
        });

        assertEquals(HttpStatus.NOT_FOUND, exception.getHttpStatus());
        assertEquals("File not found", exception.getMessage());
    }

    @Test
    public void testFindFileById() {
        File file = File.builder().id(fileId).filePath(filePath).build();
        when(fileRepository.findById(fileId)).thenReturn(Optional.of(file));

        File foundFile = storageService.findFileById(fileId);

        assertNotNull(foundFile);
        assertEquals(fileId, foundFile.getId());
        verify(fileRepository, times(1)).findById(fileId);
    }

    @Test
    public void testFindFileByIdFileNotFound() {
        when(fileRepository.findById(fileId)).thenReturn(Optional.empty());

        GenericErrorResponse exception = assertThrows(GenericErrorResponse.class, () -> {
            storageService.findFileById(fileId);
        });

        assertEquals(HttpStatus.NOT_FOUND, exception.getHttpStatus());
        assertEquals("File not found", exception.getMessage());
    }

    @Test
    public void testDeleteImageFromFileSystem() throws IOException {
        File file = File.builder().id(fileId).filePath(filePath).build();
        when(fileRepository.findById(fileId)).thenReturn(Optional.of(file));
        java.io.File physicalFile = new java.io.File(filePath);
        physicalFile.createNewFile();

        storageService.deleteImageFromFileSystem(fileId);

        verify(fileRepository, times(1)).deleteById(fileId);
    }

    @Test
    public void testDeleteImageFromFileSystemFileNotFound() {
        when(fileRepository.findById(fileId)).thenReturn(Optional.empty());
        
        GenericErrorResponse exception = assertThrows(GenericErrorResponse.class, () -> {
            storageService.deleteImageFromFileSystem(fileId);
        });

        assertEquals(HttpStatus.NOT_FOUND, exception.getHttpStatus());
        assertEquals("File not found", exception.getMessage());
    }

    @Test
    public void testDeleteImageFromFileSystemDeletionFailure() throws IOException {
        File file = File.builder().id(fileId).filePath(filePath).build();
        when(fileRepository.findById(fileId)).thenReturn(Optional.of(file));
        
        java.io.File physicalFile = new java.io.File(filePath);
        if(physicalFile.exists()) {
            physicalFile.delete();
        }
        
        GenericErrorResponse exception = assertThrows(GenericErrorResponse.class, () -> {
            storageService.deleteImageFromFileSystem(fileId);
        });
        
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, exception.getHttpStatus());
        assertEquals("Unable to delete file from storage", exception.getMessage());
    }
}
