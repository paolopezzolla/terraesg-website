import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, TrendingUp, Globe, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import strategyImage from "@/assets/service-strategy.jpg";
import supplyImage from "@/assets/service-supply.jpg";
import esgImage from "@/assets/service-esg.jpg";
import marketingImage from "@/assets/service-marketing.jpg";

const Index = () => {
  const navigate = useNavigate();
  
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    {
      icon: strategyImage,
      title: "Agrifood Strategy",
      description: "Strategic guidance for agricultural and food businesses, from farm to table. We help you navigate market challenges and seize opportunities.",
      link: "/services/agrifood-strategy",
    },
    {
      icon: supplyImage,
      title: "Supply Chain Optimization",
      description: "End-to-end supply chain solutions that enhance efficiency, reduce waste, and ensure sustainable practices throughout your operations.",
      link: "/services/supply-chain",
    },
    {
      icon: esgImage,
      title: "ESG & Sustainability",
      description: "Comprehensive ESG consulting to meet reporting requirements and build sustainable business practices that create lasting value.",
      link: "/services/esg-sustainability",
    },
    {
      icon: marketingImage,
      title: "Marketing & Brand",
      description: "Strategic marketing solutions that tell your sustainability story and connect with conscious consumers in meaningful ways.",
      link: "/services/marketing",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-xl font-bold text-primary">TerraESG</h1>
                <p className="text-xs text-muted-foreground">Where everything begins</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium hover:text-accent transition-colors">
                Home
              </a>
              <a href="#services" className="text-sm font-medium hover:text-accent transition-colors">
                Services
              </a>
              <Button variant="hero" size="sm">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/85kTHwJ1Ju8?autoplay=1&mute=1&loop=1&playlist=85kTHwJ1Ju8&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="Agriculture 4K Video"
            allow="autoplay; encrypted-media"
            style={{ 
              filter: "brightness(0.5)",
              pointerEvents: "none"
            }}
          />
        </div>
        <div className="container mx-auto px-6 z-10 relative">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Cultivating Sustainable Futures
            </h2>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              Expert consultancy in agriculture, agrifood, supply chain, and ESG. We help businesses grow responsibly and thrive sustainably.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" onClick={scrollToServices} className="group">
                Explore Services
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="bg-card/20 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-card/30">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Where Everything Begins
            </h3>
            <p className="text-lg text-muted-foreground">
              At TerraESG, we believe sustainable transformation starts with the land. Our holistic approach combines deep agricultural expertise with cutting-edge sustainability practices.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-primary">Data-Driven Insights</h4>
              <p className="text-muted-foreground">
                Leveraging analytics and industry expertise to deliver actionable strategies that drive measurable results.
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-primary">Global Perspective</h4>
              <p className="text-muted-foreground">
                International experience combined with local knowledge to navigate complex global supply chains.
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-primary">Sustainability First</h4>
              <p className="text-muted-foreground">
                Every solution designed with environmental and social impact at its core, creating value for all stakeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Services
            </h3>
            <p className="text-lg text-muted-foreground">
              Comprehensive consultancy solutions tailored to the agriculture and agrifood sector
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(service.link)}
                className="group bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-accent/50 cursor-pointer"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-primary group-hover:text-accent transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <span className="text-accent text-sm font-medium group-hover:underline inline-flex items-center gap-1">
                      Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <MessageSquare className="w-16 h-16 text-primary-foreground/80 mx-auto mb-6" />
            <h3 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Let's discuss how TerraESG can help you achieve your sustainability goals and drive lasting value.
            </p>
            <Button variant="hero" size="lg" className="group">
              Get in Touch
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-accent" />
              <div>
                <p className="font-semibold text-primary">TerraESG</p>
                <p className="text-xs text-muted-foreground">Where everything begins</p>
              </div>
            </div>
            <div className="flex gap-8">
              <a href="#home" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Home
              </a>
              <a href="#services" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Services
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Contact
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 TerraESG. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
