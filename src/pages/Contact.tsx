import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    location: "",
    message: "",
    contactMethod: "",
    consent: false,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.projectType) {
      toast({
        title: "Please fill in required fields",
        description: "Name, email, and project type are required.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.consent) {
      toast({
        title: "Please accept terms",
        description: "You must agree to receive updates to continue.",
        variant: "destructive",
      });
      return;
    }

    // For now, just show success message
    // In a real app, this would integrate with Supabase for backend functionality
    toast({
      title: "Quote request submitted!",
      description: "We'll contact you within 24 hours to discuss your project.",
    });

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      location: "",
      message: "",
      contactMethod: "",
      consent: false,
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-primary mb-6">
              Get Your Free Quote
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to transform your space? Tell us about your project and we'll 
              provide you with a detailed quote tailored to your needs and budget.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-luxury/10 rounded-full flex items-center justify-center">
                          <Phone className="h-6 w-6 text-luxury" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary">Phone</h3>
                          <p className="text-muted-foreground">+1 (555) 123-4567</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Call us during business hours for immediate assistance.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-luxury/10 rounded-full flex items-center justify-center">
                          <Mail className="h-6 w-6 text-luxury" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary">Email</h3>
                          <p className="text-muted-foreground">hello@decrafterz.com</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Send us an email and we'll respond within 24 hours.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-luxury/10 rounded-full flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-luxury" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary">Office</h3>
                          <p className="text-muted-foreground">123 Design Street<br />Creative City, CC 12345</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Visit our showroom to see our work in person.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-luxury/10 rounded-full flex items-center justify-center">
                          <Clock className="h-6 w-6 text-luxury" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary">Hours</h3>
                          <p className="text-muted-foreground">Mon-Fri: 9AM-6PM<br />Sat: 10AM-4PM</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Weekend appointments available by request.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Quote Form */}
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-elegant">
                  <CardHeader>
                    <CardTitle className="text-2xl font-display text-primary">
                      Project Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="fullName">Full Name *</Label>
                          <Input
                            id="fullName"
                            value={formData.fullName}
                            onChange={(e) => handleInputChange("fullName", e.target.value)}
                            placeholder="Enter your full name"
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="your@email.com"
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            placeholder="+1 (555) 123-4567"
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="location">Project Location</Label>
                          <Input
                            id="location"
                            value={formData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            placeholder="City, State"
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="projectType">Type of Project *</Label>
                          <Select value={formData.projectType} onValueChange={(value) => handleInputChange("projectType", value)}>
                            <SelectTrigger className="mt-2">
                              <SelectValue placeholder="Select project type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="residential-full">Full Home Design</SelectItem>
                              <SelectItem value="residential-room">Single Room</SelectItem>
                              <SelectItem value="commercial-office">Office Space</SelectItem>
                              <SelectItem value="commercial-retail">Retail Space</SelectItem>
                              <SelectItem value="renovation">Renovation</SelectItem>
                              <SelectItem value="consultation">Design Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="budget">Budget Range</Label>
                          <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                            <SelectTrigger className="mt-2">
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-10k">Under $10,000</SelectItem>
                              <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                              <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                              <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                              <SelectItem value="over-100k">Over $100,000</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="contactMethod">Preferred Contact Method</Label>
                        <Select value={formData.contactMethod} onValueChange={(value) => handleInputChange("contactMethod", value)}>
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="How would you like to be contacted?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="phone">Phone Call</SelectItem>
                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                            <SelectItem value="text">Text Message</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="message">Project Description</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          placeholder="Tell us about your project, style preferences, timeline, and any specific requirements..."
                          className="mt-2 min-h-[120px]"
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="consent"
                          checked={formData.consent}
                          onCheckedChange={(checked) => handleInputChange("consent", checked as boolean)}
                        />
                        <Label htmlFor="consent" className="text-sm text-muted-foreground cursor-pointer">
                          I agree to receive updates about my project and marketing communications from Dé Crafterz
                        </Label>
                      </div>

                      <Button type="submit" variant="luxury" size="lg" className="w-full">
                        Submit Quote Request
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;