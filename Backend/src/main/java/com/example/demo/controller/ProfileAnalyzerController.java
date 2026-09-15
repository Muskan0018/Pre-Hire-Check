package com.example.demo.controller;

import com.example.demo.dto.ProfileRequest;
import com.example.demo.service.OpenAIService;
import com.example.demo.service.ProfileAnalyzerService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ProfileAnalyzerController {

    private final ProfileAnalyzerService analyzer;
    private final OpenAIService openAIService;

    public ProfileAnalyzerController(ProfileAnalyzerService analyzer, OpenAIService openAIService) {
        this.analyzer = analyzer;
        this.openAIService = openAIService;
    }

    // MULTIPART (JSON + FILE)
    @PostMapping(value = "/analyze", consumes = "multipart/form-data")
    public Map<String, Object> analyzeProfile(
            @RequestPart("profile") ProfileRequest request,
            @RequestPart("resume") MultipartFile resume
    ) {
        // Step 1 — Raw analysis
        Map<String, Object> github = analyzer.analyzeGithub(request.getGithubUrl());
        Map<String, Object> linkedin = analyzer.analyzeLinkedIn(request.getLinkedInUrl());
        Map<String, Object> resumeData = analyzer.analyzeResume(resume);

        // Step 2 — Build AI prompt
        String prompt =
                "Analyze this candidate's profile:\n\n" +
                "LinkedIn Data: " + linkedin + "\n\n" +
                "GitHub Data: " + github + "\n\n" +
                "Resume Extracted Skills: " + resumeData + "\n\n" +
                "Applying for job at: " + request.getCompany() + "\n\n" +
                "Give strong insights & improvement suggestions.";

        String aiResponse = openAIService.callOpenAI(prompt);

        // Step 3 — Final combined output
        return Map.of(
                "github", github,
                "linkedin", linkedin,
                "resume", resumeData,
                "ai_analysis", aiResponse
        );
    }
}











