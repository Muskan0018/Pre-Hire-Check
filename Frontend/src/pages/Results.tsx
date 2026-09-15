import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import { 
  ArrowLeft, Shield, ShieldCheck, Github, Linkedin, FileText, 
  CheckCircle, AlertTriangle, XCircle, Download, Share2, Loader2
} from "lucide-react";

import { 
  RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, Tooltip, LabelList 
} from "recharts";

const Results = () => {
  const navigate = useNavigate();
  const [analysisData, setAnalysisData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  
  // Ref for the content we want to export to PDF
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem("analysisResult");
    if (storedResult) setAnalysisData(JSON.parse(storedResult));
    else navigate("/profile-setup");

    setLoading(false);
  }, [navigate]);

  /* ---------- EXPORT FUNCTION ---------- */
  const handleExport = async () => {
    if (!reportRef.current) return;
    setIsExporting(true);

    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2, // Higher scale for better quality
        backgroundColor: "#0B1120", // Match your background color
        useCORS: true 
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`PreHireCheck_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

  /* ---------- SHARE FUNCTION ---------- */
  const handleShare = async () => {
    const shareData = {
      title: 'Pre Hire Check Result',
      text: `I scored ${analysisData?.overallScore}% on my Pre Hire Check! Risk Level: ${analysisData?.riskLevel}.`,
      url: window.location.href // Or your app's main URL
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
      alert("Link and score copied to clipboard!");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg text-gray-400">Loading analysis results...</p>
    </div>
  );

  if (!analysisData) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg text-gray-400">
        No analysis data found. Please go back and submit your profile.
      </p>
    </div>
  );

  /* ---------- PROFILE ITEMS ---------- */
  const profileItems = [
    { name: "GitHub", icon: <Github className="h-6 w-6 text-cyan-400" />, status: analysisData?.verificationStatus?.github },
    { name: "LinkedIn", icon: <Linkedin className="h-6 w-6 text-cyan-400" />, status: analysisData?.verificationStatus?.linkedin },
    { name: "Resume", icon: <FileText className="h-6 w-6 text-cyan-400" />, status: analysisData?.verificationStatus?.resume },
  ];

  const skillsData = [
    { name: "Technical Skills", score: analysisData?.skillsVerification?.technical ?? 0 },
    { name: "Leadership", score: analysisData?.skillsVerification?.leadership ?? 0 },
    { name: "Communication", score: analysisData?.skillsVerification?.communication ?? 0 },
  ];

  const overallScoreData = [
    { name: "Score", value: analysisData?.overallScore ?? 0 }
  ];

  const getRiskColor = (risk: string) => {
    if (risk === "Low") return "bg-green-500 shadow-[0_0_15px_#10FF84]";
    if (risk === "Medium") return "bg-yellow-400 shadow-[0_0_15px_#FACC15]";
    if (risk === "High") return "bg-red-500 shadow-[0_0_15px_#FF4D4F]";
    return "bg-gray-500";
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-200">

      {/* HEADER */}
      <header className="border-b border-gray-700 bg-[#0F162A]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">

          <Link to="/profile-setup" className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Setup</span>
          </Link>

          <div className="flex items-center space-x-3">
            <ShieldCheck className="h-6 w-6 text-cyan-400" />
            <span className="font-bold text-white">Pre Hire Check</span>
          </div>

          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="border-gray-700 hover:border-cyan-400 hover:text-cyan-400"
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
              {isExporting ? "Exporting..." : "Export"}
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="border-gray-700 hover:border-cyan-400 hover:text-cyan-400"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4 mr-2" /> Share
            </Button>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT WRAPPED IN REF FOR PDF EXPORT */}
      <main className="container mx-auto px-4 py-8 space-y-8" ref={reportRef}>

        {/* TOP CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* SCORE */}
          <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
            <CardHeader><CardTitle className="text-cyan-400">Overall Score</CardTitle></CardHeader>
            <CardContent className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%" cy="50%" innerRadius="70%" outerRadius="100%"
                  barSize={15} data={overallScoreData} startAngle={180} endAngle={0}
                >
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="100%" stopColor="#10FF84" />
                    </linearGradient>
                  </defs>
                  <RadialBar
                    dataKey="value" cornerRadius={10} fill="url(#scoreGradient)"
                    background={{ fill: "#1F2937" }}
                  />
                  <text
                    x="50%" y="50%" textAnchor="middle" dominantBaseline="middle"
                    className="text-2xl font-bold fill-white"
                  >
                    {analysisData?.overallScore ?? 0}%
                  </text>
                </RadialBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* RISK */}
          <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
            <CardHeader><CardTitle className="text-cyan-400">Risk Level</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center justify-center h-48">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center text-white text-lg font-bold ${getRiskColor(analysisData?.riskLevel)}`}>
                {analysisData?.riskLevel ?? "N/A"}
              </div>
              <p className="mt-2 text-gray-400">Risk Indicator</p>
            </CardContent>
          </Card>

          {/* PROFILES CHECKED */}
          <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
            <CardHeader><CardTitle className="text-cyan-400">Profiles Checked</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-center h-48">
              <div className="w-28 h-28 rounded-full border-4 border-cyan-400 shadow-[0_0_20px_#00E5FF] flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {analysisData?.profilesAnalyzed}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* TOTAL CHECKS */}
          <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
            <CardHeader><CardTitle className="text-cyan-400">Total Checks</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-center h-48">
              <div className="w-28 h-28 rounded-full border-4 border-cyan-400 shadow-[0_0_20px_#00E5FF] flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {analysisData?.totalChecks}
                </span>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* PROFILE VERIFICATION */}
        <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
          <CardHeader>
            <CardTitle className="text-cyan-300">Profile Verification Status</CardTitle>
            <CardDescription className="text-gray-400">Verification results for provided profiles</CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {profileItems.map((profile) => {
              const status = profile.status ?? "unknown";
              return (
                <div key={profile.name} className="flex items-center space-x-3 p-4 border border-gray-700 rounded-lg bg-[#0F162A] shadow-md shadow-cyan-500/5">
                  {profile.icon}
                  <div className="flex-1">
                    <p className="font-medium text-white">{profile.name}</p>
                    <div className="flex items-center space-x-2">
                      {status === "verified" && <CheckCircle className="h-5 w-5 text-green-400" />}
                      {status === "warning" && <AlertTriangle className="h-5 w-5 text-yellow-400" />}
                      {status === "failed" && <XCircle className="h-5 w-5 text-red-500" />}
                      {status === "unknown" && <Shield className="h-5 w-5 text-gray-500" />}
                      <span className="text-sm text-gray-400">{status}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* SKILLS CHART */}
        <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
          <CardHeader>
            <CardTitle className="text-cyan-300">Skills Verification</CardTitle>
            <CardDescription className="text-gray-400">AI-powered skill assessment</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                layout="vertical" data={skillsData}
                margin={{ top: 5, right: 25, bottom: 5, left: 90 }}
              >
                <defs>
                  <linearGradient id="skillBar" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#10FF84" />
                  </linearGradient>
                </defs>
                <XAxis type="number" domain={[0, 100]} stroke="#6B7280" />
                <YAxis 
                  type="category" dataKey="name" width={140} 
                  tick={{ fill: "#9CA3AF", fontSize: 14 }}
                />
                <Tooltip contentStyle={{ background: "#1F2937", border: "1px solid #4B5563", borderRadius: 6 }} />
                <Bar 
                  dataKey="score" fill="url(#skillBar)" 
                  radius={[8, 8, 8, 8]} activeBar={false}
                >
                  <LabelList dataKey="score" position="right" fill="#fff" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* INSIGHTS */}
        <Card className="bg-[#111827] border border-gray-700 shadow-lg shadow-cyan-500/10">
          <CardHeader>
            <CardTitle className="text-cyan-300">Key Insights</CardTitle>
            <CardDescription className="text-gray-400">AI-generated insights</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {analysisData?.insights?.map((insight: any, i: number) => (
              <div key={i} className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg bg-[#0F162A] shadow-md shadow-cyan-500/5">
                {insight.type === "positive" && <CheckCircle className="h-6 w-6 text-green-400" />}
                {insight.type === "warning" && <AlertTriangle className="h-6 w-6 text-yellow-400" />}
                {insight.type === "negative" && <XCircle className="h-6 w-6 text-red-500" />}
                <div className="flex-1">
                  <h4 className="font-medium text-white">{insight.title}</h4>
                  <p className="text-sm text-gray-400">{insight.description}</p>
                </div>
                <Badge
                  variant={
                    insight.type === "positive" ? "default" :
                    insight.type === "warning" ? "secondary" : "destructive"
                  }
                  className={
                    insight.type === "positive" ? "bg-green-600" :
                    insight.type === "warning" ? "bg-yellow-500 text-black" : "bg-red-600"
                  }
                >
                  {insight.type}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

      </main>
    </div>
  );
};

export default Results;