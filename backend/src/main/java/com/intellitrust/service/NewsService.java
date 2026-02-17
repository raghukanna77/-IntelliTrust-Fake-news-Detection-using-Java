package com.intellitrust.service;

import com.intellitrust.dto.AnalysisRequest;
import com.intellitrust.dto.AnalysisResponse;
import com.intellitrust.entity.NewsAnalysis;
import com.intellitrust.entity.User;
import com.intellitrust.repository.NewsAnalysisRepository;
import com.intellitrust.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NewsService {
    
    @Autowired
    private NewsAnalysisRepository newsAnalysisRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DetectionService detectionService;
    
    public AnalysisResponse analyzeNews(AnalysisRequest request) {
        // Get current user
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Perform detection analysis
        DetectionService.DetectionResult result = detectionService.analyzeNews(
                request.getContent(), request.getUrl());
        
        // Create and save analysis
        NewsAnalysis analysis = new NewsAnalysis();
        analysis.setTitle(extractTitle(request.getContent()));
        analysis.setContent(request.getContent());
        analysis.setSourceUrl(request.getUrl());
        analysis.setFakeProbability(result.fakeProbability);
        analysis.setCredibilityScore(result.credibilityScore);
        analysis.setRiskLevel(result.riskLevel);
        analysis.setExplanation(detectionService.reasonsToJson(result.reasons));
        analysis.setUserId(user.getId());
        
        newsAnalysisRepository.save(analysis);
        
        // Return response
        return mapToResponse(analysis);
    }
    
    public List<AnalysisResponse> getUserHistory() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        List<NewsAnalysis> analyses = newsAnalysisRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        
        return analyses.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    private AnalysisResponse mapToResponse(NewsAnalysis analysis) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        
        return new AnalysisResponse(
                analysis.getId(),
                analysis.getTitle(),
                analysis.getFakeProbability(),
                analysis.getCredibilityScore(),
                analysis.getRiskLevel(),
                detectionService.jsonToReasons(analysis.getExplanation()),
                analysis.getCreatedAt().format(formatter)
        );
    }
    
    private String extractTitle(String content) {
        if (content == null || content.isEmpty()) {
            return "Untitled Analysis";
        }
        
        // Extract first sentence or first 100 characters as title
        String[] sentences = content.split("\\.");
        if (sentences.length > 0) {
            String title = sentences[0].trim();
            return title.length() > 100 ? title.substring(0, 100) + "..." : title;
        }
        
        return content.length() > 100 ? content.substring(0, 100) + "..." : content;
    }
}
