package com.example.demo.controller;

import com.example.demo.Service.OpenAIService;
import com.example.demo.dto.ProfileRequest;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")

public class ProfileAnalyzerController {

    private final OpenAIService openAIService;

    // Constructor injection (good practice)
    public ProfileAnalyzerController(OpenAIService openAIService) {
        this.openAIService = openAIService;
    }

    @PostMapping("/analyze")
    public Map<String, Object> analyzeProfile(@RequestBody ProfileRequest request) {
        String prompt = String.format(
                "Analyze my LinkedIn profile: %s\nGitHub profile: %s\nI'm applying for a job at: %s\nGive personalized suggestions based on these profiles.",
                request.getLinkedInUrl(),
                request.getGithubUrl(),
                request.getCompany()
        );

        String aiResponse = openAIService.callOpenAI(prompt);

        return Map.of(
                "company", request.getCompany(),
                "linkedin", request.getLinkedInUrl(),
                "github", request.getGithubUrl(),
                "analysis", aiResponse
        );
    }

}
