package com.intellitrust.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsResponse {
    private Long totalAnalyses;
    private Long fakeCount;
    private Long realCount;
    private Long highRiskCount;
    private Long mediumRiskCount;
    private Long lowRiskCount;
}
