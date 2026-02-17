package com.intellitrust.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnalysisResponse {
    private Long id;
    private String title;
    private Double fakeProbability;
    private Double credibilityScore;
    private String riskLevel;
    private List<String> reasons;
    private String createdAt;
}
