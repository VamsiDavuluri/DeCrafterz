import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Home, 
  Building2, 
  Lightbulb, 
  Ruler, 
  Palette, 
  Camera,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Transform your home into a personal sanctuary that reflects your lifestyle and personality.",
    features: [
      "Complete home makeovers",
      "Room-by-room redesigns", 
      "Custom furniture selection",
      "Color and material consultation",
      "Space optimization",
      "Kitchen and bathroom design"
    ],
    price: "Starting from $2,500",
  },
  {
    icon: Building2,
    title: "Commercial Design",
    description: "Create inspiring workspaces that enhance productivity and reflect your brand identity.",
    features: [
      "Office space planning",
      "Retail environment design",
      "Restaurant and hospitality",
      "Reception and lobby areas",
      "Brand integration",
      "Sustainable design solutions"
    ],
    price: "Starting from $5,000",
  },
  {
    icon: Camera,
    title: "3D Visualization",
    description: "See your space come to life before construction begins with photorealistic renderings.",
    features: [
      "3D floor plans",
      "Photorealistic renderings",
      "Virtual walkthroughs",
      "Material and finish visualization",
      "Lighting simulations",
      "Multiple design options"
    ],
    price: "Starting from $800",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description: "Create the perfect ambiance with strategic lighting solutions for every space.",
    features: [
      "Natural lighting optimization",
      "Accent and task lighting",
      "Smart lighting systems",
      "Energy-efficient solutions",
      "Mood and ambiance creation",
      "Custom fixture selection"
    ],
    price: "Starting from $1,200",
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description: "Maximize functionality and flow with expertly planned layouts and spatial arrangements.",
    features: [
      "Floor plan optimization",
      "Traffic flow analysis",
      "Furniture placement",
      "Storage solutions",
      "Multi-functional spaces",
      "Accessibility considerations"
    ],
    price: "Starting from $600",
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description: "Discover the perfect color palette that harmonizes with your space and personal style.",
    features: [
      "Personalized color schemes",
      "Paint selection guidance",
      "Fabric and textile coordination",
      "Seasonal color updates",
      "Psychological color effects",
      "Brand color integration"
    ],
    price: "Starting from $400",
  },
];

const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "We start with an in-depth consultation to understand your vision, needs, and budget."
  },
  {
    step: "02", 
    title: "Design Development",
    description: "Our team creates detailed design concepts and 3D visualizations for your approval."
  },
  {
    step: "03",
    title: "Project Management", 
    description: "We coordinate all aspects of implementation, from sourcing to installation."
  },
  {
    step: "04",
    title: "Final Reveal",
    description: "Experience your transformed space with a complete walkthrough and final touches."
  }
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-primary mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From concept to completion, we offer comprehensive interior design services 
              tailored to your unique needs and vision.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {services.map((service, index) => (
                <Card key={index} className="group border-0 shadow-sm hover:shadow-elegant transition-smooth">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-16 h-16 bg-luxury/10 rounded-full flex items-center justify-center group-hover:bg-luxury/20 transition-smooth">
                        <service.icon className="h-8 w-8 text-luxury" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-display font-semibold text-primary mb-2">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {service.description}
                        </p>
                        <div className="text-lg font-semibold text-luxury mb-6">
                          {service.price}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-luxury flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button asChild variant="outline" className="w-full group">
                      <Link to="/contact" className="flex items-center justify-center">
                        Get Quote
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Our Process
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We follow a proven process to ensure your project is completed 
                on time, on budget, and exceeds your expectations.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-luxury text-luxury-foreground rounded-full flex items-center justify-center text-2xl font-display font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-display font-semibold text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-display font-bold text-primary mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create a space that truly reflects your vision.
            </p>
            <Button asChild variant="luxury" size="lg">
              <Link to="/contact">Start Your Project Today</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;