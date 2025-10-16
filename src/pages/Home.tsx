import PageLayout from "@/components/Layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Target, Users, Briefcase, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/tnapex-building.jpg";
import agriExportsImage from "@/assets/agri-exports.jpg";
import foodProcessingImage from "@/assets/food-processing.jpg";

const Home = () => {
  const quickLinks = [
    { title: "PMFME Scheme", path: "/schemes/pmfme", icon: Target },
    { title: "Board Members", path: "/board-members", icon: Users },
    { title: "Careers", path: "/careers", icon: Briefcase },
    { title: "Tenders", path: "/tenders/eoi", icon: TrendingUp },
  ];

  const highlights = [
    {
      title: "Food Processing Excellence",
      description: "Promoting world-class food processing facilities across Tamil Nadu",
      image: foodProcessingImage,
    },
    {
      title: "Agricultural Exports",
      description: "Facilitating global market access for Tamil Nadu's agricultural products",
      image: agriExportsImage,
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-primary/80"></div>
        </div>
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-secondary">TNAPEx</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Tamil Nadu Food Processing and Agri Export Promotion Corporation
          </p>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-80">
            Driving agricultural development, promoting food processing industries, 
            and facilitating exports to boost Tamil Nadu's economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/about">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link to="/schemes/pmfme">
                Explore Schemes
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Quick Access
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link) => (
              <Card key={link.path} className="hover:shadow-lg transition-shadow border-2 border-transparent hover:border-secondary">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <link.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{link.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <Button variant="outline" asChild className="w-full">
                    <Link to={link.path}>
                      Access <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Our Focus Areas
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {highlights.map((highlight, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="relative h-48">
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/20"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{highlight.title}</CardTitle>
                  <CardDescription className="text-base">
                    {highlight.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Partner with TNAPEx
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join us in transforming Tamil Nadu's agricultural and food processing landscape. 
            Explore opportunities for growth and development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link to="/schemes/pmfme">
                View Schemes
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Home;