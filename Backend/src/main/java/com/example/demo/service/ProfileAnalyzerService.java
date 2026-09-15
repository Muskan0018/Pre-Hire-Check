package com.example.demo.service;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

@Service
public class ProfileAnalyzerService {

    // ------------------------
    // 1. GitHub Analysis
    // ------------------------
    public Map<String, Object> analyzeGithub(String githubUrl) {
        try {
            String username = githubUrl.replace("https://github.com/", "").trim();

            RestTemplate rest = new RestTemplate();
            String userApi = "https://api.github.com/users/" + username;
            String repoApi = "https://api.github.com/users/" + username + "/repos";

            Map userData = rest.getForObject(userApi, Map.class);
            List<Map> repos = rest.getForObject(repoApi, List.class);

            int repoCount = repos.size();
            int followers = (int) userData.get("followers");

            Set<String> languages = new HashSet<>();
            for (Map repo : repos) {
                if (repo.get("language") != null) {
                    languages.add(repo.get("language").toString());
                }
            }

            return Map.of(
                    "repos", repoCount,
                    "followers", followers,
                    "languages", languages
            );

        } catch (Exception e) {
            return Map.of("error", "GitHub analysis failed");
        }
    }

    // ------------------------
    // 2. LinkedIn Scraping
    // ------------------------
    // public Map<String, Object> analyzeLinkedIn(String linkedinUrl) {
    //     try {
    //         Document doc = Jsoup.connect(linkedinUrl).get();
    //         String headline = doc.select("h1").text();
    //         String about = doc.select("section.pv-about-section").text();

    //         return Map.of(
    //                 "headline", headline,
    //                 "about", about
    //         );

    //     } catch (Exception e) {
    //         return Map.of("error", "LinkedIn scraping failed");
    //     }
    // }
    public Map<String, Object> analyzeLinkedIn(String profileUrl) {
        Map<String, Object> linkedinData = new HashMap<>();
        if (profileUrl == null || profileUrl.isEmpty()) {
             linkedinData.put("error", "No URL provided");
              return linkedinData;
        }
        try {
            Document doc = Jsoup.connect(profileUrl)
                .userAgent("Mozilla/5.0")
                .timeout(10000)
                .get();

                linkedinData.put("name", doc.select("li.inline.t-24.t-black.t-normal.break-words").text());
                linkedinData.put("title", doc.select("h2.mt1.t-18.t-black.t-normal").text());
                linkedinData.put("location", doc.select("li.t-16.t-black.t-normal.inline-block").text());
        } catch (Exception e) {
            linkedinData.put("error", "Failed to scrape public LinkedIn profile");
        }
        return linkedinData;
   }

    // ------------------------
    // 4. Resume PDF Parsing
    // ------------------------
    public Map<String, Object> analyzeResume(MultipartFile file) {
        try {
            PDDocument document = PDDocument.load(file.getInputStream());
            PDFTextStripper stripper = new PDFTextStripper();
            String text = stripper.getText(document);
            document.close();

            // Skills extract example
            List<String> skills = new ArrayList<>();
            if (text.contains("Java")) skills.add("Java");
            if (text.contains("Spring")) skills.add("Spring");
            if (text.contains("React")) skills.add("React");

            return Map.of(
                    "skills", skills,
                    "summary", text.substring(0, Math.min(text.length(), 500))
            );

        } catch (Exception e) {
            return Map.of("error", "Resume parsing failed");
        }
    }
}
