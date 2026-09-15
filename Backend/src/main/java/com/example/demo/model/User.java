package com.example.demo.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;
    private String gender;
    private String phone;
    private String profileImage;

    @Column(length = 2000)
    private String aboutMe;

    private String jobTitle;
    private String location;

    // Skills as a list of strings
    @ElementCollection
    @CollectionTable(name = "user_skills", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "skill")
    private List<String> skills = new ArrayList<>();

    // Documents (list of file URLs)
    @ElementCollection
    @CollectionTable(name = "user_documents", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "document")
    private List<String> documents = new ArrayList<>();

    // Social links
    private String linkedin;
    private String github;
    private String leetcode;
    private String other;

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getProfileImage() { return profileImage; }
    public void setProfileImage(String profileImage) { this.profileImage = profileImage; }

    public String getAboutMe() { return aboutMe; }
    public void setAboutMe(String aboutMe) { this.aboutMe = aboutMe; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }

    public List<String> getDocuments() { return documents; }
    public void setDocuments(List<String> documents) { this.documents = documents; }

    public String getLinkedin() { return linkedin; }
    public void setLinkedin(String linkedin) { this.linkedin = linkedin; }

    public String getGithub() { return github; }
    public void setGithub(String github) { this.github = github; }

    public String getLeetcode() { return leetcode; }
    public void setLeetcode(String leetcode) { this.leetcode = leetcode; }

    public String getOther() { return other; }
    public void setOther(String other) { this.other = other; }
}




// package com.example.demo.model;

// import java.util.ArrayList;

// import jakarta.persistence.*;
// import java.util.List;

// @Entity
// @Table(name = "users")
// public class User {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String name;

//     @Column(unique = true)
//     private String email;

//     private String password;

//     private String gender;
//     private String phone;
//     private String profileImage;

//     @Column(length = 2000)
//     private String aboutMe;

//     // getters & setters

//     public Long getId() {
//         return id;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public String getName() {
//         return name;
//     }

//     public void setName(String name) {
//         this.name = name;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public String getPassword() {
//         return password;
//     }

//     public void setPassword(String password) {
//         this.password = password;
//     }

//     public String getGender() {
//         return gender;
// }

//     public void setGender(String gender) {
//         this.gender = gender;
//     }

//     public String getPhone() {
//         return phone;
//     }

//     public void setPhone(String phone) {
//         this.phone = phone;
//     }

//     public String getProfileImage() {
//         return profileImage;
//     }

//     public void setProfileImage(String profileImage) {
//         this.profileImage = profileImage;
//     }

//     public String getAboutMe() {
//         return aboutMe;
//     }

//     public void setAboutMe(String aboutMe) {
//         this.aboutMe = aboutMe;
//     }

//     private String jobTitle;
//     private String location;

//     @ElementCollection
//     private List<String> skills = new ArrayList<>();

//     @ElementCollection
//     private List<String> documents = new ArrayList<>(); // store URLs or filenames

//     // getters and setters for all fields
//     // ...
//     public String getJobTitle() { return jobTitle; }
//     public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

//     public String getLocation() { return location; }
//     public void setLocation(String location) { this.location = location; }

//     public List<String> getSkills() { return skills; }
//     public void setSkills(List<String> skills) { this.skills = skills; }

//     public List<String> getDocuments() { return documents; }
//     public void setDocuments(List<String> documents) { this.documents = documents; }
// }