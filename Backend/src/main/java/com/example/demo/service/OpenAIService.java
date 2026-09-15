package com.example.demo.service;

import com.google.gson.*;
import okhttp3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.*;

@Service
public class OpenAIService {

    @Value("${openai.api.key}")
    private String apiKey;

    private final Map<String, String> cache = new HashMap<>();

    public String callOpenAI(String prompt) {

        // Cache check
        if (cache.containsKey(prompt)) {
            return cache.get(prompt);
        }

        OkHttpClient client = new OkHttpClient();
        MediaType JSON = MediaType.get("application/json; charset=utf-8");

        // Body map
        Map<String, Object> requestMap = new HashMap<>();
        requestMap.put("model", "gpt-4o-mini");   // updated recommended model

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "user", "content", prompt));
        requestMap.put("messages", messages);

        String json = new Gson().toJson(requestMap);

        RequestBody body = RequestBody.create(json, JSON);

        Request request = new Request.Builder()
                .url("https://api.openai.com/v1/chat/completions")
                .post(body)
                .addHeader("Authorization", "Bearer " + apiKey)
                .addHeader("Content-Type", "application/json")
                .build();

        try (Response response = client.newCall(request).execute()) {

            if (!response.isSuccessful()) {
                return "OpenAI Error: " + response.code() + " - " + response.message();
            }

            String responseJson = response.body().string();

            // Extract only AI text
            JsonObject root = JsonParser.parseString(responseJson).getAsJsonObject();
            JsonArray choices = root.getAsJsonArray("choices");
            JsonObject firstChoice = choices.get(0).getAsJsonObject();
            JsonObject message = firstChoice.getAsJsonObject("message");

            String content = message.get("content").getAsString();

            // Store in cache
            cache.put(prompt, content);

            return content;

        } catch (IOException e) {
            return "OpenAI Request Failed: " + e.getMessage();
        }
    }
}








// package com.example.demo.service;

// import com.google.gson.Gson;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;
// import okhttp3.*;

// import java.io.IOException;
// import java.util.*;

// @Service
// public class OpenAIService {

//     @Value("${openai.api.key}")
//     private String apiKey;

//     // Simple in-memory cache (prompt -> response)
//     private final Map<String, String> cache = new HashMap<>();

//     public String callOpenAI(String prompt) {

//         // 1. Check cache first
//         if (cache.containsKey(prompt)) {
//             return cache.get(prompt);
//         }

//         OkHttpClient client = new OkHttpClient();
//         MediaType JSON = MediaType.get("application/json; charset=utf-8");

//         // Create request body
//         Map<String, Object> requestMap = new HashMap<>();
//         requestMap.put("model", "gpt-3.5-turbo");

//         List<Map<String, String>> messages = new ArrayList<>();
//         messages.add(Map.of("role", "user", "content", prompt));
//         requestMap.put("messages", messages);

//         String json = new Gson().toJson(requestMap);
//         System.out.println(json);

//         // FIX: updated method signature
//         RequestBody body = RequestBody.create(json, JSON);

//         Request request = new Request.Builder()
//                 .url("https://api.openai.com/v1/chat/completions")
//                 .post(body)
//                 .addHeader("Authorization", "Bearer " + apiKey)
//                 .addHeader("Content-Type", "application/json")
//                 .build();

//         int retries = 3;
//         int delay = 2000;

//         for (int i = 0; i < retries; i++) {
//             try (Response response = client.newCall(request).execute()) {

//                 if (response.code() == 429) {
//                     Thread.sleep(delay);
//                     delay *= 2;
//                     continue;
//                 }

//                 if (!response.isSuccessful()) {
//                     return "Error: " + response.code() + " - " + response.message();
//                 }

//                 String result = response.body().string();

//                 // Save to cache
//                 cache.put(prompt, result);

//                 return result;

//             } catch (IOException | InterruptedException e) {
//                 return "Error: " + e.getMessage();
//             }
//         }

//         return "Error: Too many requests, try again later.";
//     }
// }


