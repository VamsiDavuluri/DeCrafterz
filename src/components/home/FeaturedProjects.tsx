import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    id: 1,
    title: "Modern Minimalist Bedroom",
    category: "Residential",
    image: project1,
    description: "A serene bedroom design featuring clean lines, warm neutrals, and natural textures.",
  },
  {
    id: 2,
    title: "Luxury Kitchen Renovation",
    category: "Residential",
    image: project2,
    description: "Contemporary kitchen with marble countertops, custom cabinetry, and premium finishes.",
  },
  {
    id: 3,
    title: "Corporate Office Space",
    category: "Commercial",
    image: project3,
    description: "Professional workspace design that promotes productivity and company culture.",
  },
];

export const FeaturedProjects = () => {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our latest interior design projects that showcase our commitment 
            to excellence and attention to detail.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="group overflow-hidden border-0 shadow-sm hover:shadow-elegant transition-smooth">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-spring"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                  <Button variant="hero" asChild>
                    <Link to={`/projects/${project.id}`}>View Project</Link>
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-luxury">{project.category}</span>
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
        
        <div className="text-center mt-12">
          <Button asChild variant="luxury" size="lg">
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};