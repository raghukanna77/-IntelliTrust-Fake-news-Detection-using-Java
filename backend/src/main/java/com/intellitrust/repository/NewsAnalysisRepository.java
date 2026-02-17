package com.intellitrust.repository;

import com.intellitrust.entity.NewsAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NewsAnalysisRepository extends JpaRepository<NewsAnalysis, Long> {
    List<NewsAnalysis> findByUserIdOrderByCreatedAtDesc(Long userId);
    
    @Query("SELECT COUNT(n) FROM NewsAnalysis n WHERE n.fakeProbability > 50")
    Long countFakeNews();
    
    @Query("SELECT COUNT(n) FROM NewsAnalysis n WHERE n.fakeProbability <= 50")
    Long countRealNews();
    
    @Query("SELECT COUNT(n) FROM NewsAnalysis n WHERE n.riskLevel = :riskLevel")
    Long countByRiskLevel(String riskLevel);
}
