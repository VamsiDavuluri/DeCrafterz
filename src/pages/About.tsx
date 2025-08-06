import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Clock, Heart } from "lucide-react";

const stats = [
  { name: "Projects Completed", value: "500+", icon: Award },
  { name: "Happy Clients", value: "300+", icon: Heart },
  { name: "Years Experience", value: "15+", icon: Clock },
  { name: "Team Members", value: "25+", icon: Users },
];

const team = [
  {
    name: "Alexandra Smith",
    role: "Principal Designer & Founder",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    bio: "With over 15 years of experience, Alexandra founded Dé Crafterz with a vision to create spaces that tell stories and enhance lives.",
  },
  {
    name: "David Kim",
    role: "Senior Commercial Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face",
    bio: "David specializes in commercial spaces, bringing innovative solutions to corporate environments and retail spaces.",
  },
  {
    name: "Maria Rodriguez",
    role: "Residential Design Lead",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    bio: "Maria's passion for residential design shines through in her ability to create warm, functional homes that reflect her clients' personalities.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-display font-bold text-primary mb-6">
                About Dé Crafterz
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We are passionate designers dedicated to creating extraordinary spaces 
                that reflect your unique style and enhance your daily life. Our journey 
                began with a simple belief: great design should be accessible, functional, 
                and deeply personal.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-luxury/10 rounded-full flex items-center justify-center">
                    <stat.icon className="h-8 w-8 text-luxury" />
                  </div>
                  <div className="text-3xl font-display font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold text-primary mb-6">
                  Our Story
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2009, Dé Crafterz began as a dream to make exceptional 
                    interior design accessible to everyone. What started as a small studio 
                    has grown into a full-service design firm, but our core values remain 
                    unchanged.
                  </p>
                  <p>
                    We believe that every space has the potential to be extraordinary. 
                    Whether it's a cozy apartment, a sprawling home, or a dynamic office 
                    environment, we approach each project with fresh eyes and unlimited 
                    creativity.
                  </p>
                  <p>
                    Our multidisciplinary team brings together diverse perspectives and 
                    expertise, ensuring that every project benefits from our collective 
                    knowledge and passion for design excellence.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=400&fit=crop"
                    alt="Design process"
                    className="w-full h-48 object-cover rounded-lg shadow-elegant"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1586192518225-a1267294b2b1?w=300&h=300&fit=crop"
                    alt="Team collaboration"
                    className="w-full h-32 object-cover rounded-lg shadow-elegant"
                  />
                </div>
                <div className="space-y-4 pt-8">
                  <img
                    src="https://images.unsplash.com/photo-1586045777744-4413f21062fa?w=300&h=300&fit=crop"
                    alt="Design sketches"
                    className="w-full h-32 object-cover rounded-lg shadow-elegant"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1586194731571-6fc4efeb53a0?w=300&h=400&fit=crop"
                    alt="Final result"
                    className="w-full h-48 object-cover rounded-lg shadow-elegant"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our talented team of designers, architects, and project managers 
                work together to bring your vision to life.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="border-0 shadow-sm hover:shadow-elegant transition-smooth">
                  <CardContent className="p-8 text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto mb-6 shadow-luxury"
                    />
                    <h3 className="text-xl font-display font-semibold text-primary mb-2">
                      {member.name}
                    </h3>
                    <p className="text-luxury font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;