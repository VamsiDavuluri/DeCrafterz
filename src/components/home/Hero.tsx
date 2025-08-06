import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-interior.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 gradient-hero" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-background mb-6 leading-tight">
            Transform Your Space into 
            <span className="text-luxury block mt-2">
              Extraordinary
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-background/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            We create timeless interiors that reflect your unique style and 
            enhance your daily life through thoughtful design and meticulous attention to detail.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="hero" size="lg" className="text-lg px-8 py-4">
              <Link to="/contact">Get Your Free Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 bg-background/10 backdrop-blur-sm border-background/30 text-background hover:bg-background/20">
              <Link to="/projects">View Our Work</Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/60 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-background/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};