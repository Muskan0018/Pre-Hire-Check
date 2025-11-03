// // import { useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Link } from "react-router-dom";
// // import { ArrowLeft, Mail, Lock, ShieldCheck } from "lucide-react";

// // const SignIn = () => {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   const API_BASE_URL = import.meta.env.VITE_API_URL;
// //   const handleSignIn = async (
// //     e:React.FormEvent
// //   )=>{e.preventDefault();
// //     console.log("Sign in attempted 2:",API_BASE_URL);
// //     const res = await fetch(`${API_BASE_URL}/auth/login`,{
// //       method: "POST",
// //       headers: {
// //         "Content-Type":"application/json"
// //       },
// //       body: JSON.stringify({
// //         email,password
// //       }),
// //     });
// //     const data= await res.json();
// //     console.log("response:",data);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      
// //       <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
// //         <div className="container mx-auto px-4 py-4">
// //           <div className="flex items-center justify-between">
// //             <Link to="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-smooth">
// //               <ArrowLeft className="h-5 w-5" />
// //               <span>Back to Home</span>
// //             </Link>
// //             <div className="flex items-center space-x-2">
// //               <ShieldCheck className="h-6 w-6 text-primary" />
// //               </div>
// //           </div>
// //         </div>
// //       </header>

    
// //       <main className="flex-1 flex items-center justify-center p-4">
// //         <Card className="w-full max-w-md">
// //           <CardHeader className="text-center space-y-2">
// //             <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
// //             <CardDescription>
// //               Sign in to your account to continue with your profile analysis
// //             </CardDescription>
// //           </CardHeader>
// //           <CardContent className="space-y-6">
// //             <form onSubmit={handleSignIn} className="space-y-4">
// //               <div className="space-y-2">
// //                 <Label htmlFor="email">Email</Label>
// //                 <div className="relative">
// //                   <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
// //                   <Input
// //                     id="email"
// //                     type="email"
// //                     placeholder="Enter your email"
// //                     value={email}
// //                     onChange={(e) => setEmail(e.target.value)}
// //                     className="pl-10"
// //                     required
// //                   />
// //                 </div>
// //               </div>

// //               <div className="space-y-2">
// //                 <Label htmlFor="password">Password</Label>
// //                 <div className="relative">
// //                   <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
// //                   <Input
// //                     id="password"
// //                     type="password"
// //                     placeholder="Enter your password"
// //                     value={password}
// //                     onChange={(e) => setPassword(e.target.value)}
// //                     className="pl-10"
// //                     required
// //                   />
// //                 </div>
// //               </div>

// //               <Button type="submit" className="w-full" size="lg">
// //                 Sign In
// //               </Button>
// //             </form>

// //             <div className="relative">
// //               <div className="absolute inset-0 flex items-center">
// //                 <span className="w-full border-t border-border" />
// //               </div>
// //               <div className="relative flex justify-center text-xs uppercase">
// //                 <span className="bg-background px-2 text-muted-foreground">Or</span>
// //               </div>
// //             </div>

// //             <div className="space-y-3">
// //               <Button variant="outline" className="w-full" size="lg">
// //                 Continue with Google
// //               </Button>
// //               <Button variant="outline" className="w-full" size="lg">
// //                 Continue with GitHub
// //               </Button>
// //             </div>

// //             <div className="text-center text-sm text-muted-foreground">
// //               Don't have an account?{" "}
// //               <Link to="/profile-setup" className="text-primary hover:underline font-medium">
// //                 Start Analysis
// //               </Link>
// //             </div>
// //           </CardContent>
// //         </Card>
// //       </main>
// //     </div>
// //   );
// // };

// // export default SignIn;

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
// import { Link } from "react-router-dom";
// import { ArrowLeft, Mail, Lock, ShieldCheck } from "lucide-react";

// const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

// const Signin: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSignin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       console.log(`"Attempting login to:", ${API_BASE_URL}/auth/login`);

//       const response = await fetch(`${API_BASE_URL}/auth/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();
//       console.log("Response:", data);

//       if (data.ok) {
//         alert("Login successful!");
//         window.location.href = "/dashboard";
//       } else {
//         alert("Login failed: " + (data.error || "Invalid credentials"));
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert("Error connecting to backend");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
//       <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
//         <div className="container mx-auto px-4 py-4 flex justify-between">
//           <Link to="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
//             <ArrowLeft className="w-5 h-5" />
//             <span>Back to Home</span>
//           </Link>
//           <div className="flex items-center space-x-2">
//             <ShieldCheck className="w-6 h-6 text-primary" />
//           </div>
//         </div>
//       </header>

//       <main className="flex-1 flex items-center justify-center p-4">
//         <Card className="w-full max-w-md shadow-lg">
//           <CardHeader className="text-center space-y-2">
//             <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
//             <CardDescription>
//               Sign in to your account to continue with your profile analysis
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             <form onSubmit={handleSignin} className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     id="email"
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="password">Password</Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     id="password"
//                     name="password"
//                     type="password"
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <Button type="submit" className="w-full" disabled={loading}>
//                 {loading ? "Signing in..." : "Sign In"}
//               </Button>
//             </form>

//             <div className="my-4 text-center text-sm text-muted-foreground">OR</div>

//             {/* 🚀 Google Sign-In Button will go here */}
//             <Button
//               variant="outline"
//               className="w-full"
//               onClick={() => alert("Google Login coming soon!")}
//             >
//               Continue with Google
//             </Button>

//             <p className="text-center text-sm mt-4">
//               Don’t have an account?{" "}
//               <Link to="/signup" className="text-primary hover:underline">
//                 Start Analysis
//               </Link>
//             </p>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// };

// export default Signin;


import React, { useState } from "react";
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
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Lock, ShieldCheck } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";




const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Signin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log("Response:", data);

      if (response.ok) {
        alert("Login successful!");
        window.location.href = "/dashboard";
      } else {
        alert("Login failed: " + (data.error || "Invalid credentials"));
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = (credentialResponse: any) => {
    try {
      const decoded: any = jwtDecode(credentialResponse.credential);
      console.log("✅ Google Login Success:", decoded);
      alert(`Welcome ${decoded.name}!`);
      // Optionally send token to backend for verification
      // fetch(`${API_BASE_URL}/auth/google`, { method: "POST", body: JSON.stringify({ token: credentialResponse.credential }) })
    } catch (err) {
      console.error("Decode error:", err);
    }
  };

  const handleGoogleError = () => {
    console.log("❌ Google Login Failed");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex justify-between">
          <Link
            to="/"
            className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription>
              Sign in to your account to continue with your profile analysis
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSignin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="my-4 text-center text-sm text-muted-foreground">OR</div>

            {/* ✅ Actual Google Sign-in button */}
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
              />
            </div>

            <p className="text-center text-sm mt-4">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-primary hover:underline">
                Start Analysis
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Signin;
