package com.intellitrust.service;

import com.intellitrust.dto.AnalyticsResponse;
import com.intellitrust.dto.BlacklistRequest;
import com.intellitrust.entity.DomainBlacklist;
import com.intellitrust.entity.User;
import com.intellitrust.repository.DomainBlacklistRepository;
import com.intellitrust.repository.NewsAnalysisRepository;
import com.intellitrust.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {
    
    @Autowired
    private DomainBlacklistRepository domainBlacklistRepository;
    
    @Autowired
    private NewsAnalysisRepository newsAnalysisRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public DomainBlacklist addBlacklistedDomain(BlacklistRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User admin = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (domainBlacklistRepository.existsByDomain(request.getDomain())) {
            throw new RuntimeException("Domain already blacklisted");
        }
        
        DomainBlacklist blacklist = new DomainBlacklist();
        blacklist.setDomain(request.getDomain());
        blacklist.setReason(request.getReason());
        blacklist.setAddedBy(admin.getId());
        
        return domainBlacklistRepository.save(blacklist);
    }
    
    public List<DomainBlacklist> getAllBlacklistedDomains() {
        return domainBlacklistRepository.findAll();
    }
    
    public void removeBlacklistedDomain(Long id) {
        domainBlacklistRepository.deleteById(id);
    }
    
    public AnalyticsResponse getAnalytics() {
        Long totalAnalyses = newsAnalysisRepository.count();
        Long fakeCount = newsAnalysisRepository.countFakeNews();
        Long realCount = newsAnalysisRepository.countRealNews();
        Long highRiskCount = newsAnalysisRepository.countByRiskLevel("HIGH");
        Long mediumRiskCount = newsAnalysisRepository.countByRiskLevel("MEDIUM");
        Long lowRiskCount = newsAnalysisRepository.countByRiskLevel("LOW");
        
        return new AnalyticsResponse(
                totalAnalyses,
                fakeCount,
                realCount,
                highRiskCount,
                mediumRiskCount,
                lowRiskCount
        );
    }
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}
