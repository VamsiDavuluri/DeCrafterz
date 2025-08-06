import { Home, Building2, Lightbulb, Ruler, Palette, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Complete home makeovers, room redesigns, and custom furniture solutions tailored to your lifestyle.",
  },
  {
    icon: Building2,
    title: "Commercial Design", 
    description: "Professional office spaces, retail environments, and hospitality designs that inspire and engage.",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description: "Strategic lighting solutions that enhance ambiance and functionality in every space.",
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description: "Optimized layouts that maximize functionality while maintaining aesthetic appeal.",
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description: "Expert color schemes that create harmony and reflect your personal style.",
  },
  {
    icon: Camera,
    title: "3D Visualization",
    description: "Photorealistic renderings that bring your design vision to life before construction begins.",
  },
];

export const Services = () => {
  return (
    <section className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From concept to completion, we offer comprehensive interior design services 
            that transform your vision into reality.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-smooth border-0 shadow-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-luxury/10 rounded-full flex items-center justify-center group-hover:bg-luxury/20 transition-smooth">
                  <service.icon className="h-8 w-8 text-luxury" />
                </div>
                <h3 className="text-xl font-display font-semibold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button asChild variant="luxury" size="lg">
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};