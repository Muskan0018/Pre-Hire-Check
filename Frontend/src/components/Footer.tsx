import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-card-foreground">Digital Footprint Analyzer</span>
            </div>
            <p className="text-muted-foreground max-w-md">
              Take control of your digital presence. Discover, analyze, and protect your online identity with our comprehensive footprint analysis tools.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Features</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-smooth">Digital Scanning</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Privacy Analysis</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Security Reports</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Risk Assessment</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-smooth">About Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition-smooth">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;