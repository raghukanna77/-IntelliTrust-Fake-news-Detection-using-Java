package com.intellitrust.config;

import com.intellitrust.entity.DomainBlacklist;
import com.intellitrust.entity.User;
import com.intellitrust.repository.DomainBlacklistRepository;
import com.intellitrust.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DomainBlacklistRepository domainBlacklistRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        // Check if admin user exists
        if (!userRepository.existsByEmail("admin@intellitrust.com")) {
            // Create admin user
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@intellitrust.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✓ Admin user created: admin@intellitrust.com / admin123");
        }
        
        // Check if demo user exists
        if (!userRepository.existsByEmail("demo@intellitrust.com")) {
            // Create demo user
            User demo = new User();
            demo.setName("Demo User");
            demo.setEmail("demo@intellitrust.com");
            demo.setPassword(passwordEncoder.encode("demo123"));
            demo.setRole(User.Role.USER);
            userRepository.save(demo);
            System.out.println("✓ Demo user created: demo@intellitrust.com / demo123");
        }
        
        // Add sample blacklisted domains
        if (domainBlacklistRepository.count() == 0) {
            addBlacklistDomain("fakenews.com", "Known fake news propagator");
            addBlacklistDomain("clickbaitnews.net", "Clickbait content source");
            addBlacklistDomain("unreliablenews.org", "Consistently unreliable source");
            addBlacklistDomain("hoaxnews.com", "Spreads hoaxes and misinformation");
            System.out.println("✓ Sample blacklist domains added");
        }
        
        System.out.println("\n╔════════════════════════════════════════════════════════╗");
        System.out.println("║   IntelliTrust - Database Initialized Successfully    ║");
        System.out.println("║   Login: admin@intellitrust.com / admin123             ║");
        System.out.println("╚════════════════════════════════════════════════════════╝\n");
    }
    
    private void addBlacklistDomain(String domain, String reason) {
        if (!domainBlacklistRepository.existsByDomain(domain)) {
            DomainBlacklist blacklist = new DomainBlacklist();
            blacklist.setDomain(domain);
            blacklist.setReason(reason);
            blacklist.setAddedBy(1L);
            domainBlacklistRepository.save(blacklist);
        }
    }
}
