package com.example.demo.dto;

public class ProfileRequest {
    private String linkedInUrl;
    private String githubUrl;
    private String company;

    // No-args constructor
    public ProfileRequest() {}

    // Getters
    public String getLinkedInUrl() {
        return linkedInUrl;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public String getCompany() {
        return company;
    }

    // Setters
    public void setLinkedInUrl(String linkedInUrl) {
        this.linkedInUrl = linkedInUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public void setCompany(String company) {
        this.company = company;
    }
}