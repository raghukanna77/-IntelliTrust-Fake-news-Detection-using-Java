package com.intellitrust.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "news_analysis")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NewsAnalysis {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 500)
    private String title;
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;
    
    @Column(name = "fake_probability")
    private Double fakeProbability;
    
    @Column(name = "credibility_score")
    private Double credibilityScore;
    
    @Column(name = "risk_level")
    private String riskLevel;
    
    @Column(columnDefinition = "TEXT")
    private String explanation;
    
    @Column(name = "source_url", length = 1000)
    private String sourceUrl;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "user_id")
    private Long userId;
}
