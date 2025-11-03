import { Card } from "@/components/ui/card";
import { Search, Scan, FileText, Shield } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      step: "01",
      title: "Enter Your Information",
      description: "Provide basic information like your name, email, or username to begin the analysis."
    },
    {
      icon: Scan,
      step: "02", 
      title: "We Scan the Web",
      description: "Our advanced algorithms search across social networks, public databases, and websites."
    },
    {
      icon: FileText,
      step: "03",
      title: "Generate Report",
      description: "Receive a comprehensive report detailing your digital footprint and exposure level."
    },
    {
      icon: Shield,
      step: "04",
      title: "Take Action",
      description: "Follow our personalized recommendations to improve your privacy and security."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get insights into your digital footprint in just four simple steps.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <Card key={index} className="p-6 bg-card border-border/50 shadow-card hover:shadow-glow/20 transition-smooth hover:scale-105 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-6xl font-bold text-primary/10">
                  {step.step}
                </div>
                <div className="mb-4">
                  <div className="p-3 rounded-full bg-primary/10 border border-primary/20 w-fit">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;