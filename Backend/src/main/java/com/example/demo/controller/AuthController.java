package com.example.demo.controller;

import com.example.demo.model.User;
// import com.example.demo.model.User;
// import com.example.demo.repository.UserRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, String> body) {

        String name = body.get("name");
        String email = body.get("email");
        String password = body.get("password");

        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email already exists"));
        }

        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));

        User savedUser = userRepository.save(user);

        return ResponseEntity.ok(Map.of(
            "message", "User registered",
            "id", savedUser.getId(),
            "name", savedUser.getName(),
            "email", savedUser.getEmail()
            ));
    }

    @PostMapping("/signin")
    public ResponseEntity<?> signin(@RequestBody Map<String, String> body) {
    String email = body.get("email");
    String password = body.get("password");

    System.out.println("Login attempt for email: " + email);

    try {
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            System.out.println("User not found");
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }

        if (user.getPassword() == null || user.getPassword().isEmpty()) {
            System.out.println("User must login with Google");
            return ResponseEntity.status(400).body(Map.of("error", "This account must login with Google"));
        }

        boolean matches = false;
        try {
            matches = passwordEncoder.matches(password, user.getPassword());
        } catch (Exception e) {
            System.out.println("Error matching password: " + e.getMessage());
            return ResponseEntity.status(500).body(Map.of("error", "Internal Server Error"));
        }

        if (!matches) {
            System.out.println("Password mismatch");
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }

        System.out.println("Login successful");
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("id", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        return ResponseEntity.ok(response);
        // Alternatively, you can use:
        // return ResponseEntity.ok(Map.of(
        //         "message", "Login successful",
        //         "id", user.getId(),
        //         "name", user.getName(),
        //         "email", user.getEmail()
        // ));
    } catch (Exception e) {
        e.printStackTrace(); // This will print the exact line causing 500
        return ResponseEntity.status(500).body(Map.of("error", "Internal Server Error"));
    }
}



    // @PostMapping("/signin")
    // public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
    //     String email = body.get("email");
    //     String password = body.get("password");
        
    //     User user = userRepository.findByEmail(email).orElse(null);
        
    //     if (user == null) {
    //          return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
    //    }
    //    if (user.getPassword() == null) {
    //     return ResponseEntity.status(400).body(Map.of("error", "This account must login with Google"));
    //    }
    //    if (!passwordEncoder.matches(password, user.getPassword())) {
    //     return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
    //   }
      
    //   return ResponseEntity.ok(Map.of(
    //         "message", "Login successful",
    //         "id", user.getId(),
    //         "name", user.getName(),
    //         "email", user.getEmail()
    // ));


    // @PostMapping("/login")
    // public ResponseEntity<?> login(@RequestBody Map<String, String> body) {

    //     String email = body.get("email");
    //     String password = body.get("password");

    //     System.out.println("Login attempt for email: " + email);
    //     User user = userRepository.findByEmail(email).orElse(null);

    //     if (user == null || user.getPassword() == null || !passwordEncoder.matches(password, user.getPassword())) {
    //         return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
    //     }

    //     return ResponseEntity.ok(Map.of(
    //             "message", "Login successful",
    //             "id", user.getId(),
    //             "name", user.getName(),
    //             "email", user.getEmail()
    //     ));
    // }

    // ================= GOOGLE LOGIN =================
   @PostMapping("/google")
   public ResponseEntity<?> googleLogin(@RequestBody Map<String, String> body){
    
    String name = body.get("name");
    String email = body.get("email");
    String profileImage = body.get("profileImage");

    // Check if user already exists
    User user = userRepository.findByEmail(email).orElse(null);

    // If new Google user → create account
    if(user == null){
        user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setProfileImage(profileImage);

        user = userRepository.save(user);
    }
    return ResponseEntity.ok(Map.of(
        "message", "Login successful",
        "id", user.getId(),
        "name", user.getName(),
        "email", user.getEmail(),
        "profileImage", user.getProfileImage()
    ));
   }


    // ================= FETCH USER BY ID =================
    @GetMapping("/user/{id}")
    public ResponseEntity<?> getUser(@PathVariable Long id) {

        User user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.status(404).body(Map.of("error", "User not found"));
        }

        return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "gender", user.getGender(),
                "phone", user.getPhone(),
                "profileImage", user.getProfileImage(),
                "aboutMe", user.getAboutMe()
        ));
    }

    // ================= UPDATE PROFILE =================
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> body) {

        User user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.status(404).body(Map.of("error", "User not found"));
        }
        if(body.get("name")!= null){
            user.setName((String) body.get("name"));
        }

        // user.setName((String) body.get("name"));
        user.setGender((String) body.get("gender"));
        user.setPhone((String) body.get("phone"));
        user.setProfileImage((String) body.get("profileImage"));
        user.setAboutMe((String) body.get("aboutMe"));

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Profile updated successfully",
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "gender", user.getGender(),
                "phone", user.getPhone()));
    }

    // ================= DELETE ACCOUNT =================
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {

        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            return ResponseEntity.status(404).body(Map.of("error", "User not found"));
        }

        userRepository.delete(user);
        return ResponseEntity.ok(Map.of("message", "Account deleted"));
    }

}











// // package com.example.demo.controller;

// // import com.example.demo.Service.OpenAIService;
// // import com.example.demo.dto.ProfileRequest;
// // import org.springframework.web.bind.annotation.*;

// // import java.util.Map;

// // @RestController
// // @RequestMapping("/api")
// // @CrossOrigin(origins = "http://localhost:5173") // Allow CORS for React dev server

// // public class ProfileAnalyzerController {

// //     private final OpenAIService openAIService;

// //     // Constructor injection (good practice)
// //     public ProfileAnalyzerController(OpenAIService openAIService) {
// //         this.openAIService = openAIService;
// //     }

// //     @PostMapping("/analyze")
// //     public Map<String, Object> analyzeProfile(@RequestBody ProfileRequest request) {
// //         String prompt = String.format(
// //                 "Analyze my LinkedIn profile: %s\nGitHub profile: %s\nI'm applying for a job at: %s\nGive personalized suggestions based on these profiles.",
// //                 request.getLinkedInUrl(),
// //                 request.getGithubUrl(),
// //                 request.getCompany()
// //         );

// //         String aiResponse = openAIService.callOpenAI(prompt);

// //         return Map.of(
// //                 "company", request.getCompany(),
// //                 "linkedin", request.getLinkedInUrl(),
// //                 "github", request.getGithubUrl(),
// //                 "analysis", aiResponse
// //         );
// //     }

// // }
