package com.intellitrust.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.intellitrust.entity.DomainBlacklist;
import com.intellitrust.repository.DomainBlacklistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.net.MalformedURLException;
import java.net.URL;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Service
public class DetectionService {
    
    @Autowired
    private DomainBlacklistRepository domainBlacklistRepository;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Random random = new Random();
    
    // Suspicious keywords for Layer 1
    private static final List<String> FAKE_KEYWORDS = Arrays.asList(
        "shocking", "breaking", "secret", "exposed", "revealed", 
        "unbelievable", "exclusive", "leaked", "scandal", "alert"
    );
    
    // Emotional words for Layer 2
    private static final List<String> EMOTIONAL_WORDS = Arrays.asList(
        "amazing", "terrible", "horrifying", "devastating", "outrageous",
        "incredible", "stunning", "alarming", "urgent", "catastrophic"
    );
    
    // Clickbait patterns for Layer 3
    private static final List<String> CLICKBAIT_PATTERNS = Arrays.asList(
        "you won't believe", "this will shock you", "what happened next",
        "doctors hate", "one simple trick", "they don't want you to know",
        "number 7 will shock you", "this is what happens when"
    );
    
    public DetectionResult analyzeNews(String content, String url) {
        List<String> reasons = new ArrayList<>();
        
        // Layer 1: Fake Probability Based on Keywords
        double fakeProbability = calculateFakeProbability(content, reasons);
        
        // Layer 2: Emotion Score
        fakeProbability += calculateEmotionScore(content, reasons);
        
        // Layer 3: Clickbait Detection
        fakeProbability += detectClickbait(content, reasons);
        
        // Layer 4: Source Credibility
        double credibilityScore = calculateSourceCredibility(url, reasons);
        
        // Adjust fake probability based on credibility
        if (credibilityScore < 30) {
            fakeProbability += 20;
            reasons.add("Source has low credibility score");
        }
        
        // Normalize fake probability to 0-100
        fakeProbability = Math.min(100, Math.max(0, fakeProbability));
        
        // Layer 5: Risk Level Assessment
        String riskLevel = assessRiskLevel(fakeProbability);
        
        return new DetectionResult(fakeProbability, credibilityScore, riskLevel, reasons);
    }
    
    private double calculateFakeProbability(String content, List<String> reasons) {
        String lowerContent = content.toLowerCase();
        long keywordCount = FAKE_KEYWORDS.stream()
                .filter(lowerContent::contains)
                .count();
        
        double baseScore = 20 + random.nextInt(20); // 20-40% base
        
        if (keywordCount > 0) {
            double keywordBonus = keywordCount * 8;
            baseScore += keywordBonus;
            reasons.add("Found " + keywordCount + " suspicious keyword(s)");
        }
        
        return baseScore;
    }
    
    private double calculateEmotionScore(String content, List<String> reasons) {
        String lowerContent = content.toLowerCase();
        long emotionalCount = EMOTIONAL_WORDS.stream()
                .filter(lowerContent::contains)
                .count();
        
        if (emotionalCount > 3) {
            reasons.add("High emotional language detected (" + emotionalCount + " emotional words)");
            return emotionalCount * 5;
        } else if (emotionalCount > 1) {
            reasons.add("Moderate emotional language detected");
            return emotionalCount * 3;
        }
        
        return 0;
    }
    
    private double detectClickbait(String content, List<String> reasons) {
        String lowerContent = content.toLowerCase();
        long clickbaitCount = CLICKBAIT_PATTERNS.stream()
                .filter(lowerContent::contains)
                .count();
        
        if (clickbaitCount > 0) {
            reasons.add("Clickbait pattern detected");
            return clickbaitCount * 15;
        }
        
        return 0;
    }
    
    private double calculateSourceCredibility(String url, List<String> reasons) {
        if (url == null || url.trim().isEmpty()) {
            reasons.add("No source URL provided");
            return 50.0;
        }
        
        try {
            URL urlObj = new URL(url);
            String domain = urlObj.getHost();
            
            // Remove www. prefix
            if (domain.startsWith("www.")) {
                domain = domain.substring(4);
            }
            
            // Check if domain is blacklisted
            if (domainBlacklistRepository.existsByDomain(domain)) {
                DomainBlacklist blacklist = domainBlacklistRepository.findByDomain(domain).orElse(null);
                if (blacklist != null) {
                    reasons.add("Domain is blacklisted: " + blacklist.getReason());
                }
                return 10.0;
            }
            
            // Check for trusted domains (example list)
            List<String> trustedDomains = Arrays.asList(
                "bbc.com", "reuters.com", "apnews.com", "theguardian.com",
                "nytimes.com", "washingtonpost.com", "cnn.com"
            );
            
            for (String trusted : trustedDomains) {
                if (domain.contains(trusted)) {
                    reasons.add("Source from trusted domain");
                    return 90.0;
                }
            }
            
            // Default credibility for unknown domains
            return 60.0 + random.nextInt(20);
            
        } catch (MalformedURLException e) {
            reasons.add("Invalid URL format");
            return 40.0;
        }
    }
    
    private String assessRiskLevel(double fakeProbability) {
        if (fakeProbability > 70) {
            return "HIGH";
        } else if (fakeProbability >= 40) {
            return "MEDIUM";
        } else {
            return "LOW";
        }
    }
    
    public String reasonsToJson(List<String> reasons) {
        try {
            return objectMapper.writeValueAsString(reasons);
        } catch (JsonProcessingException e) {
            return "[]";
        }
    }
    
    public List<String> jsonToReasons(String json) {
        try {
            return objectMapper.readValue(json, List.class);
        } catch (JsonProcessingException e) {
            return new ArrayList<>();
        }
    }
    
    public static class DetectionResult {
        public double fakeProbability;
        public double credibilityScore;
        public String riskLevel;
        public List<String> reasons;
        
        public DetectionResult(double fakeProbability, double credibilityScore, 
                             String riskLevel, List<String> reasons) {
            this.fakeProbability = fakeProbability;
            this.credibilityScore = credibilityScore;
            this.riskLevel = riskLevel;
            this.reasons = reasons;
        }
    }
}
