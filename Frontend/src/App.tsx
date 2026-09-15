// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./pages/Index";
// import SignIn from "./pages/SignIn";
// import ProfileSetup from "./pages/ProfileSetup";
// import Results from "./pages/Results";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Index />} />
//           <Route path="/signin" element={<SignIn />} />
//           <Route path="/profile-setup" element={<ProfileSetup />} />
//           <Route path="/results" element={<Results />} />
//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;


import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google"; // ✅ Add this import
import Index from "./pages/Index";
import SignIn from "./pages/SignIn";
import ProfileSetup from "./pages/ProfileSetup";
import Results from "./pages/Results";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/SignUp"; // ✅ Import SignUp page
import BackendTest from "./pages/BackendTest";
// import WelcomePage from "./pages/WelcomePage";
import Profile from "./pages/Profile";


const queryClient = new QueryClient();
const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID; // ✅ Get from .env

const App = () => (
  <GoogleOAuthProvider clientId={clientId}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} /> {/* ✅ Add SignUp route */}
            <Route path="/profile/:id" element={<Profile />} /> {/* ✅ Add Profile route */}
            <Route path="/profile-setup" element={<ProfileSetup />} />
            <Route path="/results" element={<Results />} />
            <Route path="/backend-test" element={<BackendTest />} /> {/* ✅ Add BackendTest route */}
            {/* <Route path="/welcome" element={<WelcomePage />} /> {/* ✅ Add WelcomePage route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </GoogleOAuthProvider>
);

export default App;
