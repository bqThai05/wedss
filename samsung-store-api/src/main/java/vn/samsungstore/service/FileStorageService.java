// src/main/java/vn/samsungstore/service/FileStorageService.java
package vn.samsungstore.service;

import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Path;
import org.springframework.core.io.Resource;

public interface FileStorageService {
    String storeFile(MultipartFile file);
    Resource loadFileAsResource(String fileName);
    Path getFileStorageLocation();
}