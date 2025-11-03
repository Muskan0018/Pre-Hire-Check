import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Shield, 
  Github, 
  Linkedin, 
  Instagram, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Download,
  Share2,
  TrendingUp,
  Users,
  Code,
  Award,
  ShieldCheck
} from "lucide-react";

const Results = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data - this would come from your AI backend
  const analysisData = {
    overallScore: 85,
    riskLevel: "Low",
    profilesAnalyzed: 3,
    totalChecks: 47,
    verificationStatus: {
      github: "verified",
      linkedin: "verified", 
      instagram: "warning",
      resume: "verified"
    },
    skillsVerification: {
      technical: 92,
      leadership: 78,
      communication: 85
    },
    backgroundChecks: {
      professionalHistory: "clean",
      socialMedia: "minor_concerns",
      codeQuality: "excellent",
      networkConnections: "verified"
    },
    insights: [
      {
        type: "positive",
        title: "Strong Technical Profile",
        description: "Consistent coding activity with high-quality contributions across repositories"
      },
      {
        type: "positive", 
        title: "Professional Network",
        description: "Well-connected with industry professionals and positive endorsements"
      },
      {
        type: "warning",
        title: "Social Media Awareness",
        description: "Some posts may not align with professional standards"
      }
    ]
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Shield className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/profile-setup" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-smooth">
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Setup</span>
            </Link>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="font-bold text-foreground">Pre Hire Check</span>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Overall Score</p>
                  <p className={`text-3xl font-bold ${getScoreColor(analysisData.overallScore)}`}>
                    {analysisData.overallScore}%
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Risk Level</p>
                  <p className="text-2xl font-bold text-green-600">{analysisData.riskLevel}</p>
                </div>
                <Shield className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Profiles Checked</p>
                  <p className="text-3xl font-bold">{analysisData.profilesAnalyzed}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Checks</p>
                  <p className="text-3xl font-bold">{analysisData.totalChecks}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Verification Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Profile Verification Status</CardTitle>
            <CardDescription>Verification results for each provided profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <Github className="h-6 w-6 text-primary" />
                <div className="flex-1">
                  <p className="font-medium">GitHub</p>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(analysisData.verificationStatus.github)}
                    <span className="text-sm text-muted-foreground">Verified</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <Linkedin className="h-6 w-6 text-primary" />
                <div className="flex-1">
                  <p className="font-medium">LinkedIn</p>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(analysisData.verificationStatus.linkedin)}
                    <span className="text-sm text-muted-foreground">Verified</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <Instagram className="h-6 w-6 text-primary" />
                <div className="flex-1">
                  <p className="font-medium">Instagram</p>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(analysisData.verificationStatus.instagram)}
                    <span className="text-sm text-muted-foreground">Warning</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg">
                <FileText className="h-6 w-6 text-primary" />
                <div className="flex-1">
                  <p className="font-medium">Resume</p>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(analysisData.verificationStatus.resume)}
                    <span className="text-sm text-muted-foreground">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Verification */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Skills Verification</CardTitle>
            <CardDescription>AI-powered analysis of claimed vs demonstrated skills</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Code className="h-5 w-5 text-primary" />
                  <span className="font-medium">Technical Skills</span>
                </div>
                <span className={`font-bold ${getScoreColor(analysisData.skillsVerification.technical)}`}>
                  {analysisData.skillsVerification.technical}%
                </span>
              </div>
              <Progress value={analysisData.skillsVerification.technical} className="h-2" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="font-medium">Leadership</span>
                </div>
                <span className={`font-bold ${getScoreColor(analysisData.skillsVerification.leadership)}`}>
                  {analysisData.skillsVerification.leadership}%
                </span>
              </div>
              <Progress value={analysisData.skillsVerification.leadership} className="h-2" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-medium">Communication</span>
                </div>
                <span className={`font-bold ${getScoreColor(analysisData.skillsVerification.communication)}`}>
                  {analysisData.skillsVerification.communication}%
                </span>
              </div>
              <Progress value={analysisData.skillsVerification.communication} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Key Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
            <CardDescription>AI-generated insights from comprehensive profile analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analysisData.insights.map((insight, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg">
                  {insight.type === "positive" && <CheckCircle className="h-6 w-6 text-green-600 mt-0.5" />}
                  {insight.type === "warning" && <AlertTriangle className="h-6 w-6 text-yellow-600 mt-0.5" />}
                  {insight.type === "negative" && <XCircle className="h-6 w-6 text-red-600 mt-0.5" />}
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                  </div>
                  <Badge variant={insight.type === "positive" ? "default" : insight.type === "warning" ? "secondary" : "destructive"}>
                    {insight.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Results;