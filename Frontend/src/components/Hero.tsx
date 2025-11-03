import { Button } from "@/components/ui/button";
import { Shield, Search, Eye } from "lucide-react";
import heroImage from "@/assets/hero-digital-footprint.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Digital footprint analysis visualization" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-hero/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
              <Shield className="h-12 w-12 text-primary" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent leading-tight">
            Know Your Digital Footprint
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover what information about you is publicly available online. Analyze your digital presence, protect your privacy, and take control of your online identity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              <Search className="mr-2 h-5 w-5" />
              Start Free Analysis
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-sm text-muted-foreground">
            <div className="flex items-center justify-center space-x-2">
              <div className="h-2 w-2 bg-primary rounded-full" />
              <span>100% Secure & Private</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="h-2 w-2 bg-primary rounded-full" />
              <span>Instant Results</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="h-2 w-2 bg-primary rounded-full" />
              <span>No Registration Required</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;