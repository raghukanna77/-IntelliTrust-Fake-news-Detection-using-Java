package com.intellitrust;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class IntelliTrustApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(IntelliTrustApplication.class, args);
        System.out.println("╔════════════════════════════════════════════════════════╗");
        System.out.println("║   IntelliTrust - Fake News Detection System           ║");
        System.out.println("║   Backend Server Running on http://localhost:8080      ║");
        System.out.println("╚════════════════════════════════════════════════════════╝");
    }
}
