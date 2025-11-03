import { Card } from "@/components/ui/card";
import scanIcon from "@/assets/scan-icon.jpg";
import shieldIcon from "@/assets/shield-icon.jpg";
import analyticsIcon from "@/assets/analytics-icon.jpg";

const Features = () => {
  const features = [
    {
      icon: scanIcon,
      title: "Comprehensive Scanning",
      description: "Scan across major platforms, social networks, and public databases to find your digital traces."
    },
    {
      icon: shieldIcon,
      title: "Privacy Protection",
      description: "Get actionable recommendations to improve your privacy settings and protect your personal information."
    },
    {
      icon: analyticsIcon,
      title: "Detailed Analytics",
      description: "Understand your online exposure with detailed reports and visualization of your digital footprint."
    }
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Powerful Analysis Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our advanced scanning technology provides comprehensive insights into your digital presence across the web.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 bg-card border-border/50 shadow-card hover:shadow-glow/20 transition-smooth hover:scale-105">
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
                    <img 
                      src={feature.icon} 
                      alt={feature.title}
                      className="h-12 w-12 object-cover rounded"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;