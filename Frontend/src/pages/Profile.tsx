import React, { useEffect, useState, useRef, ChangeEvent, KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { 
  User, UserRound, UserCircle, LogOut, Camera, MapPin, Briefcase, 
  Github, Linkedin, FileText, Download, CheckCircle, XCircle,
  Settings, Link as LinkIcon, Edit3, Lock, Trash2 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const bg = "/src/assets/hero-digital-footprint.jpg";
const API_BASE_URL = "http://localhost:8080";

interface Document {
  name: string;
  date: string;
  url: string;
}

interface Socials {
  linkedin: string;
  github: string;
  leetcode: string;
  other: string;
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  gender?: string;
  phone?: string;
  aboutMe?: string;
  profileImage?: string;
  jobTitle?: string;
  location?: string;
  skills?: string[];
  socials?: Socials;
  documents?: Document[];
}

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile | null>(null);
  const localName = localStorage.getItem("userName") || "";
  const localEmail = localStorage.getItem("userEmail") || "";

  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Tabs state: 'profile' | 'documents' | 'socials' | 'settings'
  const [activeTab, setActiveTab] = useState("profile");
  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);

  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [aboutMe, setAboutMe] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [socials, setSocials] = useState<Socials>({ linkedin: "", github: "", leetcode: "", other: "" });
  const [documents, setDocuments] = useState<Document[]>([]);

  // Settings State
  const [passwordData, setPasswordData] = useState({ current: "", new: "", confirm: "" });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return navigate("/signin");

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/user/${userId}`);
        if (!res.ok) throw new Error("Failed to load profile");
        const data = await res.json();

        setUser(data);
        setProfileImage(data.profileImage || null);
        setJobTitle(data.jobTitle || "");
        setLocation(data.location || "");
        setGender(data.gender || "");
        setPhone(data.phone || "");
        setAboutMe(data.aboutMe || "");
        setSkills(data.skills || []);
        setSocials(data.socials || { linkedin: "", github: "", leetcode: "", other: "" });
        setDocuments(data.documents || []);
      } catch (err) {
        console.error(err);
        alert("Unable to load profile.");
      }
    };

    fetchProfile();
  }, [userId, navigate]);

  // --- Handlers ---
  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfileImage(URL.createObjectURL(file));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills(prev => [...prev, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skill: string) => setSkills(prev => prev.filter(s => s !== skill));

  const handleKeyDownSkill = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleSocialChange = (e: ChangeEvent<HTMLInputElement>, platform: keyof Socials) => {
    setSocials(prev => ({ ...prev, [platform]: e.target.value }));
  };

  const saveProfileChanges = async () => {
    if (!user) return;
    const payload = { jobTitle, location, gender, phone, aboutMe, profileImage, skills, socials, documents: documents.map(doc => doc.url)
     };
    try {
      const res = await fetch(`${API_BASE_URL}/user/update/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(await res.text());
      const updated = await res.json();
      setUser(updated);
      setIsEditing(false); // Disable edit mode after save
      alert("Profile updated successfully!");
    } catch (err: any) {
      alert(err.message || "Profile update failed");
    }
  };

  // --- Settings Handlers ---
  const handlePasswordChange = async () => {
    if (passwordData.new !== passwordData.confirm) {
      alert("New passwords do not match!");
      return;
    }
    if (!passwordData.current || !passwordData.new) {
      alert("Please fill in all password fields.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/user/change-password/${user?.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          currentPassword: passwordData.current, 
          newPassword: passwordData.new 
        })
      });

      if (!res.ok) throw new Error(await res.text());
      alert("Password changed successfully!");
      setPasswordData({ current: "", new: "", confirm: "" });
    } catch (err: any) {
      alert(err.message || "Failed to change password");
    }
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${API_BASE_URL}/user/delete/${user?.id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Failed to delete account");
      
      localStorage.clear();
      alert("Account deleted successfully.");
      navigate("/signup");
    } catch (err: any) {
      alert(err.message || "Error deleting account");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  const renderAvatar = () => {
    if (profileImage) return <img src={profileImage} className="w-full h-full object-cover" />;
    // Default avatar logic as per requirement
    if (gender === "Male") return <User className="w-16 h-16 text-gray-400" />;
    if (gender === "Female") return <UserRound className="w-16 h-16 text-gray-400" />;
    return <UserCircle className="w-20 h-20 text-gray-500" />;
  };

  if (!user) return <div className="flex h-screen items-center justify-center text-white bg-black">Loading Profile...</div>;

  return (
    <div className="min-h-screen w-full text-white bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url(${bg})`, backgroundColor: "#000" }}>
      
      {/* NAVBAR */}
      <div className="w-full px-10 py-5 flex justify-between items-center backdrop-blur-md bg-black/40 sticky top-0 z-50 border-b border-white/5">
        <h1 className="text-2xl font-bold text-[#1BA0FF]">Pre Hire Check</h1>
        <div className="flex items-center gap-6 text-sm font-medium">
          <button className="hover:text-[#1BA0FF] transition">My Analysis</button>
          <button className="hover:text-[#1BA0FF] transition">Support</button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)]">
        
        {/* SIDEBAR */}
        <div className="w-full md:w-72 bg-black/80 backdrop-blur-xl p-6 space-y-6 border-r border-white/10 hidden md:block">
          <h2 className="text-xl font-bold border-b border-white/10 pb-4 text-gray-200">Dashboard</h2>
          
          <div className="flex flex-col space-y-2">
            <button 
              onClick={() => { setActiveTab("profile"); setIsEditing(false); }}
              className={`px-4 py-3 rounded-md text-left font-medium flex items-center gap-3 transition-all ${activeTab === "profile" ? "bg-[#1BA0FF]/20 text-[#1BA0FF] border border-[#1BA0FF]" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              <User className="w-4 h-4" /> Profile Overview
            </button>

            <button 
              onClick={() => { setActiveTab("documents"); setIsEditing(false); }}
              className={`px-4 py-3 rounded-md text-left font-medium flex items-center gap-3 transition-all ${activeTab === "documents" ? "bg-[#1BA0FF]/20 text-[#1BA0FF] border border-[#1BA0FF]" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              <FileText className="w-4 h-4" /> My Documents
            </button>

            <button 
              onClick={() => { setActiveTab("socials"); setIsEditing(false); }}
              className={`px-4 py-3 rounded-md text-left font-medium flex items-center gap-3 transition-all ${activeTab === "socials" ? "bg-[#1BA0FF]/20 text-[#1BA0FF] border border-[#1BA0FF]" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              <LinkIcon className="w-4 h-4" /> Social Links
            </button>

            <button 
              onClick={() => { setActiveTab("settings"); setIsEditing(false); }}
              className={`px-4 py-3 rounded-md text-left font-medium flex items-center gap-3 transition-all ${activeTab === "settings" ? "bg-[#1BA0FF]/20 text-[#1BA0FF] border border-[#1BA0FF]" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              <Settings className="w-4 h-4" /> Settings
            </button>
          </div>

          <button onClick={handleLogout} className="mt-10 flex items-center justify-center gap-2 bg-red-600/10 text-red-500 border border-red-600/30 hover:bg-red-600 hover:text-white w-full py-3 rounded-md transition font-medium">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto bg-black/40">
          <div className="max-w-5xl mx-auto space-y-8">

            {/* --- PROFILE OVERVIEW TAB --- */}
            {activeTab === "profile" && (
              <>
                {/* Header Card */}
                <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8 shadow-2xl border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#1BA0FF]/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"></div>
                  
                  {/* Avatar Section */}
                  <div className="relative group shrink-0">
                    <div className="w-32 h-32 rounded-full bg-gray-800 flex items-center justify-center overflow-hidden border-4 border-[#1BA0FF]/30 shadow-[0_0_20px_rgba(27,160,255,0.3)]">
                      {renderAvatar()}
                    </div>
                    {isEditing && (
                      <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-1 right-1 p-2 bg-[#1BA0FF] rounded-full hover:bg-blue-600 transition shadow-lg border border-black" title="Change Photo">
                        <Camera className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </div>

                  {/* Basic Info */}
                  <div className="text-center md:text-left flex-1 w-full">
                    <div className="flex justify-between items-start w-full">
                      <h2 className="text-3xl font-bold text-white">{user?.name}</h2>
                      {!isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="border-[#1BA0FF] text-[#1BA0FF] hover:bg-[#1BA0FF] hover:text-white">
                          <Edit3 className="w-4 h-4 mr-2" /> Edit Profile
                        </Button>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-[#1BA0FF]">
                      <Briefcase className="w-4 h-4" />
                      <input 
                        disabled={!isEditing}
                        placeholder="Job Title" 
                        className={`bg-transparent border-b outline-none text-lg font-medium placeholder:text-gray-500 w-full max-w-xs ${isEditing ? "border-gray-600 focus:border-[#1BA0FF]" : "border-transparent text-gray-300"}`}
                        value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}
                      />
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-2 mt-1 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <input 
                        disabled={!isEditing}
                        placeholder="Location" 
                        className={`bg-transparent border-b outline-none text-sm w-full max-w-xs ${isEditing ? "border-gray-600 focus:border-[#1BA0FF]" : "border-transparent"}`}
                        value={location} onChange={(e) => setLocation(e.target.value)} 
                      />
                    </div>
                    <p className="text-gray-500 text-sm mt-2">{user.email}</p>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                  </div>
                </div>

                {/* Details & About */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    
                    {/* Personal Details */}
                    <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5">
                      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">Personal Details</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="text-sm text-gray-400 mb-2 block">Gender</label>
                          <select 
                            disabled={!isEditing}
                            className={`w-full bg-black/40 border p-3 rounded-lg outline-none transition text-white ${isEditing ? "border-white/10 focus:border-[#1BA0FF]" : "border-transparent cursor-default"}`}
                            value={gender} onChange={(e) => setGender(e.target.value)}
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm text-gray-400 mb-2 block">Phone</label>
                          <input 
                            disabled={!isEditing}
                            value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} maxLength={10} 
                            placeholder="Enter phone number" 
                            className={`w-full bg-black/40 border p-3 rounded-lg outline-none transition ${isEditing ? "border-white/10 focus:border-[#1BA0FF]" : "border-transparent cursor-default"}`}
                            inputMode="numeric" 
                          />
                        </div>
                      </div>
                    </div>

                    {/* About Me */}
                    <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5">
                      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">About Me</h2>
                      <textarea 
                        disabled={!isEditing}
                        className={`w-full h-32 bg-black/40 border p-4 rounded-lg outline-none transition resize-none text-gray-300 leading-relaxed ${isEditing ? "border-white/10 focus:border-[#1BA0FF]" : "border-transparent cursor-default"}`}
                        placeholder="Tell recruiters about yourself..." 
                        value={aboutMe} onChange={(e) => setAboutMe(e.target.value)} 
                      />
                    </div>
                  </div>

                  {/* Right Column: Skills (Only visible on Profile) */}
                  <div className="space-y-8">
                    <div className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/5">
                      <h2 className="text-lg font-bold text-white mb-4">Skills</h2>
                      <div className="flex flex-wrap gap-2">
                        {skills.map(skill => (
                          <span key={skill} className="bg-[#1BA0FF]/20 text-[#1BA0FF] px-3 py-1 rounded-full flex items-center gap-1 text-sm">
                            {skill} 
                            {isEditing && <XCircle className="w-3 h-3 cursor-pointer" onClick={() => handleRemoveSkill(skill)} />}
                          </span>
                        ))}
                        {isEditing && (
                          <input 
                            placeholder="Add Skill" 
                            className="bg-black/40 text-white px-3 py-1 rounded-full text-sm focus:outline-none border border-white/10"
                            value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={handleKeyDownSkill} 
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Save Button (Only when Editing) */}
                {isEditing && (
                  <div className="sticky bottom-6 z-40">
                    <Button onClick={saveProfileChanges} className="w-full bg-[#1BA0FF] hover:bg-blue-600 text-white py-4 text-lg rounded-xl shadow-lg shadow-blue-500/20">
                      Save Changes
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* --- MY DOCUMENTS TAB --- */}
            {activeTab === "documents" && (
              <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5">
                <h2 className="text-2xl font-bold text-white mb-6">My Documents</h2>
                <div className="space-y-4">
                  {documents.length === 0 && <p className="text-gray-500">No documents uploaded yet.</p>}
                  {documents.map(doc => (
                    <div key={doc.name} className="bg-black/40 p-4 rounded-lg flex justify-between items-center border border-white/5">
                      <div className="flex items-center gap-3">
                        <FileText className="text-[#1BA0FF] w-5 h-5" />
                        <div>
                          <p className="text-white font-medium">{doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.date}</p>
                        </div>
                      </div>
                      <a href={doc.url} target="_blank" rel="noreferrer" className="text-[#1BA0FF] hover:underline text-sm">View</a>
                    </div>
                  ))}
                </div>
                <input type="file" ref={docInputRef} className="hidden" onChange={(e) => {
                  const file = e.target.files?.[0]; if (!file) return;
                  setDocuments(prev => [...prev, { name: file.name, date: new Date().toLocaleDateString(), url: URL.createObjectURL(file) }]);
                }} />
                <Button className="mt-6 bg-[#1BA0FF] hover:bg-blue-600 text-white" onClick={() => docInputRef.current?.click()}>
                  <Download className="w-4 h-4 mr-2" /> Upload New Document
                </Button>
              </div>
            )}

            {/* --- SOCIAL LINKS TAB --- */}
            {activeTab === "socials" && (
              <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Social Links</h2>
                  {!isEditing && (
                    <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="border-[#1BA0FF] text-[#1BA0FF] hover:bg-[#1BA0FF] hover:text-white">
                      <Edit3 className="w-4 h-4 mr-2" /> Edit Links
                    </Button>
                  )}
                </div>
                
                <div className="space-y-4">
                  {(["linkedin", "github", "leetcode", "other"] as (keyof Socials)[]).map(platform => (
                    <div key={platform}>
                      <label className="capitalize text-gray-400 text-sm mb-1 block">{platform}</label>
                      <input 
                        disabled={!isEditing}
                        placeholder={`Enter your ${platform} URL`} 
                        value={socials[platform]} 
                        onChange={(e) => handleSocialChange(e, platform)} 
                        className={`w-full bg-black/40 border p-3 rounded-lg outline-none text-white transition ${isEditing ? "border-white/10 focus:border-[#1BA0FF]" : "border-transparent cursor-default"}`} 
                      />
                    </div>
                  ))}
                </div>

                {isEditing && (
                  <Button onClick={saveProfileChanges} className="w-full mt-6 bg-[#1BA0FF] hover:bg-blue-600 text-white py-3 text-lg rounded-xl shadow-lg">
                    Save Changes
                  </Button>
                )}
              </div>
            )}

            {/* --- SETTINGS TAB --- */}
            {activeTab === "settings" && (
              <div className="space-y-8">
                
                {/* Change Password Card */}
                <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-6">
                    <Lock className="w-6 h-6 text-[#1BA0FF]" />
                    <h2 className="text-2xl font-bold text-white">Change Password</h2>
                  </div>
                  
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">Current Password</label>
                      <input 
                        type="password"
                        placeholder="••••••••" 
                        value={passwordData.current}
                        onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                        className="w-full bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#1BA0FF] outline-none text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">New Password</label>
                      <input 
                        type="password"
                        placeholder="••••••••" 
                        value={passwordData.new}
                        onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                        className="w-full bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#1BA0FF] outline-none text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">Confirm New Password</label>
                      <input 
                        type="password"
                        placeholder="••••••••" 
                        value={passwordData.confirm}
                        onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                        className="w-full bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#1BA0FF] outline-none text-white" 
                      />
                    </div>
                    <Button onClick={handlePasswordChange} className="bg-[#1BA0FF] hover:bg-blue-600 text-white mt-2">
                      Update Password
                    </Button>
                  </div>
                </div>

                {/* Delete Account Card */}
                <div className="bg-red-900/10 backdrop-blur-xl p-8 rounded-2xl border border-red-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Trash2 className="w-6 h-6 text-red-500" />
                    <h2 className="text-2xl font-bold text-red-500">Delete Account</h2>
                  </div>
                  <p className="text-gray-400 mb-6">
                    Permanently remove your account and all associated data. This action is irreversible.
                  </p>
                  <Button variant="destructive" onClick={handleDeleteAccount} className="bg-red-600 hover:bg-red-700 text-white">
                    Delete Account
                  </Button>
                </div>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
