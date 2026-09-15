package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:5173") // React dev server
public class UserController {

    private final UserRepository userRepo;

    public UserController(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    // 👉 Fetch user by ID (For Profile Page)
    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(user);
    }

    // 👉 UPDATE user profile details
    @PutMapping("/update/{id}")
public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
    User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));

    user.setName(updatedUser.getName());
    user.setGender(updatedUser.getGender());
    user.setPhone(updatedUser.getPhone());
    user.setProfileImage(updatedUser.getProfileImage());
    user.setAboutMe(updatedUser.getAboutMe());
    user.setJobTitle(updatedUser.getJobTitle());
    user.setLocation(updatedUser.getLocation());
    user.setSkills(updatedUser.getSkills());
    user.setDocuments(updatedUser.getDocuments());
    // user.setDocuments(
    //     updatedUser.getDocuments().stream().map(doc -> doc).toList() // Only strings are saved
    // );

    // ✅ Save socials
    user.setLinkedin(updatedUser.getLinkedin());
    user.setGithub(updatedUser.getGithub());
    user.setLeetcode(updatedUser.getLeetcode());
    user.setOther(updatedUser.getOther());

    User savedUser = userRepo.save(user);
    return ResponseEntity.ok(savedUser);
}


    // 👉 CHANGE PASSWORD
    @PutMapping("/change-password/{id}")
    public ResponseEntity<String> changePassword(@PathVariable Long id, @RequestBody Map<String, String> passwords) {
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));

        String current = passwords.get("current");
        String newPass = passwords.get("new");

        if (!user.getPassword().equals(current)) {
            return ResponseEntity.badRequest().body("Current password incorrect");
        }

        user.setPassword(newPass);
        userRepo.save(user);
        return ResponseEntity.ok("Password updated successfully");
    }

    // 👉 DELETE user account
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        userRepo.deleteById(id);
        return ResponseEntity.ok("User deleted successfully");
    }
}






// package com.example.demo.controller;

// import com.example.demo.model.User;
// import com.example.demo.repository.UserRepository;
// import org.springframework.web.bind.annotation.*;

// @RestController
// @RequestMapping("/user")
// @CrossOrigin(origins = "http://localhost:5173")
// public class UserController {

//     private final UserRepository userRepo;

//     public UserController(UserRepository userRepo) {
//         this.userRepo = userRepo;
//     }

//     // 👉 Fetch user by ID (For Profile Page)
//     @GetMapping("/{id}")
//     public User getUser(@PathVariable Long id) {
//         return userRepo.findById(id).orElse(null);
//     }

//     // 👉 UPDATE user profile details
//     @PutMapping("/update/{id}")
//     public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
//         User user = userRepo.findById(id).orElseThrow();

//         user.setName(updatedUser.getName());
//         user.setGender(updatedUser.getGender());
//         user.setPhone(updatedUser.getPhone());
//         user.setProfileImage(updatedUser.getProfileImage());
//         user.setAboutMe(updatedUser.getAboutMe());

//         return userRepo.save(user);
//     }

//     // 👉 DELETE user account
//     @DeleteMapping("/delete/{id}")
//     public String deleteUser(@PathVariable Long id) {
//         userRepo.deleteById(id);
//         return "User deleted";
//     }

// }

