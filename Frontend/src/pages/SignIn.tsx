import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, ShieldCheck } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import  {jwtDecode}  from "jwt-decode";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Signin: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // -------------------------------
  // 🔹 NORMAL LOGIN (EMAIL + PASSWORD)
  // -------------------------------
  const handleSignin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error?.includes("Google")) {
          alert(data.error + ". Please use Google login.");
          return;
        }
        alert(data.error || "Invalid Email or Password");
        return;
      }

      // ✅ Login Successful
      localStorage.setItem("userId", data.id);
      localStorage.setItem("userName", data.name);
      localStorage.setItem("userEmail", data.email);

      alert("Login Successful!");
      navigate(`/profile/${data.id}`);

    } catch (error) {
      console.error("Login Error:", error);
      alert("Server not responding!");
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------
  // 🔹 GOOGLE LOGIN
  // -------------------------------
  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const decoded: any = jwtDecode(credentialResponse.credential);

      const response = await fetch(`${API_BASE_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: decoded.name,
          email: decoded.email,
          profileImage: decoded.picture,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Google Authentication Failed");
        return;
      }

      // ✅ Save user info
      localStorage.setItem("userId", data.id);
      localStorage.setItem("userName", data.name);
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("profileImage", data.profileImage);

      alert("Google Login Successful!");
      navigate(`/profile/${data.id}`);

    } catch (err) {
      console.error("Google decode error:", err);
      alert("Google Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      {/* HEADER */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex justify-between">
          <Link to="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <ShieldCheck className="w-6 h-6 text-primary" />
        </div>
      </header>

      {/* MAIN FORM */}
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription>Sign in to continue</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSignin} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Enter password"
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="my-4 text-center text-sm text-muted-foreground">OR</div>

            {/* GOOGLE LOGIN */}
            <div className="flex justify-center">
              <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => alert("Google Login Failed")} />
            </div>

            <p className="text-center text-sm mt-4">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-primary hover:underline">
                Sign Up
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Signin;







// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Link, useNavigate } from "react-router-dom";
// import { ArrowLeft, Mail, Lock, ShieldCheck } from "lucide-react";
// import { GoogleLogin } from "@react-oauth/google";
// import { jwtDecode } from "jwt-decode";

// const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

// const Signin: React.FC = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   // -------------------------------
//   // 🔹 NORMAL LOGIN (EMAIL + PASSWORD)
//   // -------------------------------
//   const handleSignin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/signin`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       // if (!response.ok) {
//       //   alert(data.error || "Invalid Email or Password");
//       //   return;
//       // }

//       if(!response.ok){
//         // Google-only account warning
//         if(data.error?.includes("Google")){
//           alert(data.error + ". Please use Google Sign-In.");
//           return;
//         }
//         alert(data.error || "Invalid Email or Password");
//         return;
//       }

//       alert("Login Successful!");

//       // 🔹 Save User Details
//       localStorage.setItem("userId", data.id);
//       localStorage.setItem("userName", data.name);
//       localStorage.setItem("userEmail", data.email);

//       navigate(`/profile/${data.id}`);

//     } catch (error) {
//       console.error("Login Error:", error);
//       alert("Server not responding!");
//     } finally {
//       setLoading(false);
//     }
//   };


//   // -------------------------------
//   // 🔹 GOOGLE LOGIN (UPDATED)
//   // -------------------------------
//   const handleGoogleSuccess = async (credentialResponse: any) => {
//     try {
//       const decoded: any = jwtDecode(credentialResponse.credential);

//       // 🔥 Google user ko backend pe save / fetch
//       const response = await fetch(`${API_BASE_URL}/auth/google`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name: decoded.name,
//           email: decoded.email,
//           profileImage: decoded.picture,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         alert(data.error || "Google Authentication Failed");
//         return;
//       }

//       // 🔹 Same format me store
//       localStorage.setItem("userId", data.id);
//       localStorage.setItem("userName", data.name);
//       localStorage.setItem("userEmail", data.email);
//       localStorage.setItem("profileImage", data.profileImage);

//       alert("Google Login Successful!");
//       navigate(`/profile/${data.id}`);

//     } catch (err) {
//       console.error("Google decode error:", err);
//       alert("Google Login Failed");
//     }
//   };


//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">

//       {/* HEADER */}
//       <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
//         <div className="container mx-auto px-4 py-4 flex justify-between">
//           <Link to="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
//             <ArrowLeft className="w-5 h-5" />
//             <span>Back to Home</span>
//           </Link>
//           <ShieldCheck className="w-6 h-6 text-primary" />
//         </div>
//       </header>

//       {/* MAIN FORM */}
//       <main className="flex-1 flex items-center justify-center p-4">
//         <Card className="w-full max-w-md shadow-lg">
//           <CardHeader className="text-center space-y-2">
//             <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
//             <CardDescription>Sign in to continue</CardDescription>
//           </CardHeader>

//           <CardContent>
//             <form onSubmit={handleSignin} className="space-y-6">

//               {/* Email */}
//               <div className="space-y-2">
//                 <Label>Email</Label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     type="email"
//                     placeholder="Enter your email"
//                     className="pl-10"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div className="space-y-2">
//                 <Label>Password</Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     type="password"
//                     placeholder="Enter password"
//                     className="pl-10"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               <Button type="submit" className="w-full" disabled={loading}>
//                 {loading ? "Signing in..." : "Sign In"}
//               </Button>
//             </form>

//             <div className="my-4 text-center text-sm text-muted-foreground">OR</div>

//             {/* GOOGLE LOGIN */}
//             <div className="flex justify-center">
//               <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => alert("Google Login Failed")} />
//             </div>

//             <p className="text-center text-sm mt-4">
//               Don’t have an account?{" "}
//               <Link to="/signup" className="text-primary hover:underline">
//                 Sign Up
//               </Link>
//             </p>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// };

// export default Signin;