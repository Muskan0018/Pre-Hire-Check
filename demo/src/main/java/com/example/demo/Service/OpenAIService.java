package com.example.demo.Service;

import com.google.gson.Gson;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import okhttp3.*;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class OpenAIService {

    @Value("${openai.api.key}")
    private String apiKey;

    // Simple in-memory cache (prompt -> response)
    private final Map<String, String> cache = new HashMap<>();

    public String callOpenAI(String prompt) {
        // 1. Check cache first
        if (cache.containsKey(prompt)) {
            return cache.get(prompt);
        }

        OkHttpClient client = new OkHttpClient();
        MediaType mediaType = MediaType.parse("application/json; charset=utf-8");

        Map<String, Object> requestMap = new HashMap<>();
        requestMap.put("model", "gpt-3.5-turbo");

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "user",
                "content", "\""+ prompt +"\""));
        requestMap.put("messages", messages);

        String json = new Gson().toJson(requestMap);

        System.out.println(json);

        System.out.println(json);
        System.out.println(json);
        RequestBody body = RequestBody.create(mediaType, json);

//        RequestBody body = RequestBody.create("{\n  \"model\": \"gpt-3.5-turbo\", \n  \"messages\": [{\"role\": \"user\", \"content\": \"" + prompt + "\"}] \n}", mediaType);

        Request request = new Request.Builder()
                .url("https://api.openai.com/v1/chat/completions")
                .post(body)
                .addHeader("Authorization", "Bearer " + apiKey)
                .addHeader("Content-Type", "application/json")
                .build();

        int retries = 3;
        int delay = 2000; // start with 2 seconds

        for (int i = 0; i < retries; i++) {
            try (Response response = client.newCall(request).execute()) {
                if (response.code() == 429) {
                    // Too many requests → backoff & retry
                    Thread.sleep(delay);
                    delay *= 2; // exponential backoff
                    continue;
                }

                if (!response.isSuccessful()) {
                    return "Error: " + response.code() + " - " + response.message();
                }

                String result = response.body().string();

                // 2. Save in cache before returning
                cache.put(prompt, result);

                return result;
            } catch (IOException | InterruptedException e) {
                return "Error: " + e.getMessage();
            }
        }
        return "Error: Too many requests, try again later.";
    }
}