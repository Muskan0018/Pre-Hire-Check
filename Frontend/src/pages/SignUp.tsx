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
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, UserPlus, ShieldCheck } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Signup = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password }),
      });

      const data = await response.json();
      console.log("Signup Response:", data);

      if (response.ok) {
        alert("Registration successful!");

        // 🔥 Save user info locally
        localStorage.setItem("userId", data.id);
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userEmail", data.email);

        // 🔥 Save auth token if present
        if (data.token) {
          localStorage.setItem("authToken", data.token);
        }

        // 🔥 Redirect to profile page using user id
        navigate(`/profile/${data.id}`);
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (error) {
      alert("Could not connect to backend");
    } finally {
      setLoading(false);
    }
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
            <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
            <CardDescription>
              Sign up to get started with your profile analysis
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSignup} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <UserPlus className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="email"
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
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing up..." : "Sign Up"}
              </Button>
            </form>

            <p className="text-center text-sm mt-4">
              Already have an account?{" "}
              <Link to="/signin" className="text-primary hover:underline">
                Sign In
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Signup;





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
// import { ArrowLeft, Mail, Lock, UserPlus, ShieldCheck } from "lucide-react";

// const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

// // const API_BASE_URL = "http://localhost:8080";

// const Signup = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     setLoading(true);

//     // try {
//     //   const response = await fetch(`${API_BASE_URL}/auth/register`, {
//     //     method: "POST",
//     //     headers: { "Content-Type": "application/json" },
//     //     body: JSON.stringify({ name, email, password }),
//     //   });

//     //   const data = await response.json();
//     //   console.log("Registration Response:", data);

//     //   if (response.ok) {
//     //     // 🔥 Auto Login — Save token
//     //     if (data.token) {
//     //       localStorage.setItem("authToken", data.token);
//     //     }

//     //     alert("Signup successful!");

//     //     // 🔥 Redirect to Profile page
//     //     navigate("/profile");
//     //   } else {
//     //     alert(data.error || "Registration failed");
//     //   }
//     // } catch (error) {
//     //   alert("Could not connect to backend");
//     // } finally {
//     //   setLoading(false);
//     // }

//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/signup`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name, email, password }),
//      });

//      const data = await response.json();

//      if (response.ok) {
//        alert("Registration successful!");

//          // Auto Login अगर backend token दे रहा हो
//        if (data.token) {
//         localStorage.setItem("authToken", data.token);
//        }

//        window.location.href = `/profile/${data.id}`;
//       } else {
//         alert(data.error || "Registration failed");
//       }
//     }
//     catch (error) {
//       alert("Could not connect to backend");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
//       <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
//         <div className="container mx-auto px-4 py-4 flex justify-between">
//           <Link
//             to="/"
//             className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
//           >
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
//             <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
//             <CardDescription>
//               Sign up to get started with your profile analysis
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             <form onSubmit={handleSignup} className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Full Name</Label>
//                 <div className="relative">
//                   <UserPlus className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     id="name"
//                     type="text"
//                     placeholder="Enter your full name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     required
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     id="email"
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
//                     type="password"
//                     placeholder="Create a password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword">Confirm Password</Label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
//                   <Input
//                     id="confirmPassword"
//                     type="password"
//                     placeholder="Re-enter your password"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     required
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <Button type="submit" className="w-full" disabled={loading}>
//                 {loading ? "Signing up..." : "Sign Up"}
//               </Button>
//             </form>

//             <p className="text-center text-sm mt-4">
//               Already have an account?{" "}
//               <Link to="/signin" className="text-primary hover:underline">
//                 Sign In
//               </Link>
//             </p>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// };

// export default Signup;
