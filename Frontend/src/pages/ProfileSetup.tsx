import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  Linkedin,
  FileText,
  Search,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

/* ---------------------------------------------------
   ✅ TRANSFORM RAW API → UI-FRIENDLY RESULT 
------------------------------------------------------ */
function transformAnalysis(raw: any) {
  console.log("LINKEDIN RAW:", raw.linkedin);
  const githubStatus = raw.github?.error ? "failed" : "verified";
  // const linkedinStatus = raw.linkedin?.error ? "failed" : "verified";
  const linkedinStatus = raw.linkedin ? "verified" : "failed";
  const resumeStatus = raw.resume ? "verified" : "failed";

  const verificationStatus = {
    github: githubStatus,
    linkedin: linkedinStatus,
    resume: resumeStatus,
  };

  const profilesAnalyzed =
    +(githubStatus !== "failed") +
    +(linkedinStatus !== "failed") +
    +(resumeStatus !== "failed");

  const skillsVerification = {
    technical: raw.github ? 80 : 20,
    leadership: raw.resume ? 60 : 30,
    communication: raw.resume ? 70 : 30,
  };

  const overallScore = Math.round(
    (skillsVerification.technical +
      skillsVerification.leadership +
      skillsVerification.communication) /
      3
  );

  const riskLevel =
    overallScore > 70 ? "Low" : overallScore > 40 ? "Medium" : "High";

  return {
    verificationStatus,
    profilesAnalyzed,
    totalChecks: 20,
    skillsVerification,
    overallScore,
    riskLevel,
    insights: [
      {
        type: "positive",
        title: "GitHub activity analyzed",
        description: "Your GitHub repositories and languages were evaluated.",
      },
    ],
  };
}

const ProfileSetup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    github: "",
    linkedin: "",
    instagram: "",
    resume: null as File | null,
    company: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, resume: file }));
      toast.success("Resume uploaded successfully!");
    }
  };

  const handleStartAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.github &&
      !formData.linkedin &&
      !formData.instagram &&
      !formData.resume
    ) {
      toast.error("Please provide at least one profile link or upload your resume");
      return;
    }

    if (!formData.company) {
      toast.error("Please enter company name");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();

      const profileJSON = {
        githubUrl: formData.github,
        linkedinUrl: formData.linkedin,
        company: formData.company,
      };

      data.append(
        "profile",
        new Blob([JSON.stringify(profileJSON)], { type: "application/json" })
      );
      if (formData.resume) {
        data.append("resume", formData.resume);
      }

      const response = await axios.post(
        "http://localhost:8080/api/analyze",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("API Response:", response.data);

      if (!response.data || Object.keys(response.data).length === 0) {
        toast.error("No data returned from analysis. Try again!");
        return;
      }

      /* -----------------------------------------------
         ⭐ CONVERT RAW RESULT → UI FORMAT
      ------------------------------------------------ */
      const finalResult = transformAnalysis(response.data);

      /* -----------------------------------------------
         ⭐ SAVE CLEAN RESULT IN SESSION STORAGE
      ------------------------------------------------ */
      sessionStorage.setItem("analysisResult", JSON.stringify(finalResult));

      toast.success("Analysis completed!");
      navigate("/results");
    } catch (error) {
      console.error("Analysis failed:", error);
      toast.error("Analysis failed, try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-smooth"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="font-bold text-foreground">Pre Hire Check</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-3xl font-bold">
              Profile Analysis Setup
            </CardTitle>
            <CardDescription className="text-lg">
              Provide your profile links and resume for comprehensive pre-hire
              screening
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            <form onSubmit={handleStartAnalysis} className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Company you are applying for
                </Label>
                <Input
                  type="text"
                  placeholder="Tesla, Google, Infosys..."
                  value={formData.company}
                  onChange={(e) =>
                    handleInputChange("company", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium flex items-center gap-2">
                  <Github className="h-5 w-5 text-primary" />
                  GitHub Profile
                </Label>
                <Input
                  type="url"
                  placeholder="https://github.com/yourusername"
                  value={formData.github}
                  onChange={(e) => handleInputChange("github", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium flex items-center gap-2">
                  <Linkedin className="h-5 w-5 text-primary" />
                  LinkedIn Profile
                </Label>
                <Input
                  type="url"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={formData.linkedin}
                  onChange={(e) => handleInputChange("linkedin", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Resume / CV
                </Label>
                <Input type="file" accept=".pdf" onChange={handleResumeUpload} />
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  "Analyzing..."
                ) : (
                  <>
                    <Search className="mr-2 h-5 w-5" /> Start Comprehensive
                    Analysis
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ProfileSetup;








// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Link, useNavigate } from "react-router-dom";
// import { ArrowLeft, Github, Linkedin, Instagram, FileText, Search, ShieldCheck } from "lucide-react";
// import { toast } from "sonner";

// const ProfileSetup = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     github: "",
//     linkedin: "",
//     instagram: "",
//     resume: null as File | null
//   });

//   const handleInputChange = (field: string, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setFormData(prev => ({
//         ...prev,
//         resume: file
//       }));
//       toast.success("Resume uploaded successfully!");
//     }
//   };

//   const handleStartAnalysis = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     const hasAtLeastOneInput = formData.github || formData.linkedin || formData.instagram || formData.resume;
    
//     if (!hasAtLeastOneInput) {
//       toast.error("Please provide at least one profile link or upload your resume");
//       return;
//     }

//     toast.success("Starting analysis...");
    
//     // Navigate to results page after a short delay
//     setTimeout(() => {
//       navigate("/results");
//     }, 2000);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
//       {/* Header */}
//       <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
//         <div className="container mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             <Link to="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-smooth">
//               <ArrowLeft className="h-5 w-5" />
//               <span>Back to Home</span>
//             </Link>
//             <div className="flex items-center space-x-2">
//               <ShieldCheck className="h-6 w-6 text-primary" />
//               <span className="font-bold text-foreground">Pre Hire Check</span>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="flex-1 flex items-center justify-center p-4">
//         <Card className="w-full max-w-2xl">
//           <CardHeader className="text-center space-y-2">
//             <CardTitle className="text-3xl font-bold">Profile Analysis Setup</CardTitle>
//             <CardDescription className="text-lg">
//               Provide your profile links and resume for comprehensive pre-hire screening
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-8">
//             <form onSubmit={handleStartAnalysis} className="space-y-6">
//               {/* GitHub */}
//               <div className="space-y-3">
//                 <Label htmlFor="github" className="text-base font-medium flex items-center gap-2">
//                   <Github className="h-5 w-5 text-primary" />
//                   GitHub Profile
//                 </Label>
//                 <Input
//                   id="github"
//                   type="url"
//                   placeholder="https://github.com/yourusername"
//                   value={formData.github}
//                   onChange={(e) => handleInputChange("github", e.target.value)}
//                   className="text-base"
//                 />
//                 <p className="text-sm text-muted-foreground">
//                   We'll analyze your repositories, contributions, and coding patterns
//                 </p>
//               </div>

//               {/* LinkedIn */}
//               <div className="space-y-3">
//                 <Label htmlFor="linkedin" className="text-base font-medium flex items-center gap-2">
//                   <Linkedin className="h-5 w-5 text-primary" />
//                   LinkedIn Profile
//                 </Label>
//                 <Input
//                   id="linkedin"
//                   type="url"
//                   placeholder="https://linkedin.com/in/yourprofile"
//                   value={formData.linkedin}
//                   onChange={(e) => handleInputChange("linkedin", e.target.value)}
//                   className="text-base"
//                 />
//                 <p className="text-sm text-muted-foreground">
//                   Professional experience, endorsements, and network analysis
//                 </p>
//               </div>

//               {/* Instagram */}
//               <div className="space-y-3">
//                 <Label htmlFor="instagram" className="text-base font-medium flex items-center gap-2">
//                   <Instagram className="h-5 w-5 text-primary" />
//                   Instagram Profile
//                 </Label>
//                 <Input
//                   id="instagram"
//                   type="url"
//                   placeholder="https://instagram.com/yourusername"
//                   value={formData.instagram}
//                   onChange={(e) => handleInputChange("instagram", e.target.value)}
//                   className="text-base"
//                 />
//                 <p className="text-sm text-muted-foreground">
//                   Social presence and personality insights (public profiles only)
//                 </p>
//               </div>

//               {/* Resume Upload */}
//               <div className="space-y-3">
//                 <Label htmlFor="resume" className="text-base font-medium flex items-center gap-2">
//                   <FileText className="h-5 w-5 text-primary" />
//                   Resume / CV
//                 </Label>
//                 <div className="flex items-center gap-4">
//                   <Input
//                     id="resume"
//                     type="file"
//                     accept=".pdf,.doc,.docx"
//                     onChange={handleResumeUpload}
//                     className="file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
//                   />
//                   {formData.resume && (
//                     <span className="text-sm text-green-600 font-medium">
//                       ✓ {formData.resume.name}
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-sm text-muted-foreground">
//                   Upload your resume for skills and experience verification
//                 </p>
//               </div>

//               <div className="pt-4">
//                 <Button type="submit" className="w-full" size="lg">
//                   <Search className="mr-2 h-5 w-5" />
//                   Start Comprehensive Analysis
//                 </Button>
//               </div>
//             </form>

//             <div className="text-center text-sm text-muted-foreground space-y-2">
//               <p>🔒 All data is processed securely and deleted after analysis</p>
//               <p>
//                 Already have an account?{" "}
//                 <Link to="/signin" className="text-primary hover:underline font-medium">
//                   Sign In
//                 </Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// };

// export default ProfileSetup;