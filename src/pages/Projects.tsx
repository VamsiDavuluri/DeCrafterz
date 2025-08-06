import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const filters = ["All", "Residential", "Commercial", "Renovation"];

const projects = [
  {
    id: 1,
    title: "Modern Minimalist Bedroom",
    category: "Residential",
    image: project1,
    description: "A serene bedroom design featuring clean lines, warm neutrals, and natural textures that create a peaceful retreat.",
    year: "2024",
    location: "Manhattan, NY",
  },
  {
    id: 2,
    title: "Luxury Kitchen Renovation",
    category: "Renovation",
    image: project2,
    description: "Contemporary kitchen transformation with marble countertops, custom cabinetry, and premium finishes.",
    year: "2024",
    location: "Brooklyn, NY",
  },
  {
    id: 3,
    title: "Corporate Office Space",
    category: "Commercial",
    image: project3,
    description: "Professional workspace design that promotes productivity and reflects the company's innovative culture.",
    year: "2023",
    location: "Midtown, NY",
  },
  {
    id: 4,
    title: "Luxury Penthouse Living Room",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop",
    description: "Sophisticated living space with panoramic city views, featuring custom furniture and curated art pieces.",
    year: "2023",
    location: "Upper East Side, NY",
  },
  {
    id: 5,
    title: "Boutique Hotel Lobby",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=800&fit=crop",
    description: "Elegant hotel lobby design that creates a memorable first impression with luxurious finishes and ambient lighting.",
    year: "2023",
    location: "SoHo, NY",
  },
  {
    id: 6,
    title: "Historic Home Restoration",
    category: "Renovation",
    image: "https://images.unsplash.com/photo-1586045777744-4413f21062fa?w=800&h=800&fit=crop",
    description: "Careful restoration of a Victorian home, blending historic charm with modern functionality and comfort.",
    year: "2022",
    location: "Greenwich Village, NY",
  },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-primary mb-6">
              Our Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our portfolio of exceptional interior design projects that showcase 
              our commitment to excellence and attention to detail.
            </p>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="py-8 border-b border-border">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "luxury" : "outline"}
                  onClick={() => setActiveFilter(filter)}
                  className="transition-smooth"
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="group overflow-hidden border-0 shadow-sm hover:shadow-elegant transition-smooth">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-spring"
                    />
                    <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                      <Button variant="hero" asChild>
                        <Link to={`/projects/${project.id}`}>View Details</Link>
                      </Button>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-luxury text-luxury-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2 text-sm text-muted-foreground">
                      <span>{project.year}</span>
                      <span>{project.location}</span>
                    </div>
                    <h3 className="text-xl font-display font-semibold text-primary mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-display font-bold text-primary mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create something extraordinary together. Contact us today to begin 
              your interior design journey.
            </p>
            <Button asChild variant="luxury" size="lg">
              <Link to="/contact">Get Your Free Quote</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;