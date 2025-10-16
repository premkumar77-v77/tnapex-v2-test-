import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building, Truck, Zap, Droplets, Factory, Network } from "lucide-react";

const Infrastructure = () => {
  const infrastructureTypes = [
    {
      title: "Cold Chain Network",
      description: "Temperature-controlled storage and transportation facilities",
      icon: Droplets,
      color: "bg-primary",
      facilities: "150+ Centers",
    },
    {
      title: "Processing Parks",
      description: "Integrated food processing industrial parks",
      icon: Factory,
      color: "bg-secondary",
      facilities: "25 Parks",
    },
    {
      title: "Logistics Hubs",
      description: "Multi-modal transportation and distribution centers",
      icon: Truck,
      color: "bg-primary",
      facilities: "40 Hubs",
    },
    {
      title: "Power Infrastructure",
      description: "Reliable power supply for processing operations",
      icon: Zap,
      color: "bg-secondary",
      facilities: "500 MW",
    },
  ];

  const majorProjects = [
    {
      name: "Mega Food Park - Chennai",
      type: "Processing Park",
      investment: "₹200 Cr",
      status: "Operational",
      features: ["Central Processing Center", "Collection Centers", "Quality Labs"],
    },
    {
      name: "Cold Chain Project - Coimbatore",
      type: "Cold Storage",
      investment: "₹150 Cr",
      status: "Operational", 
      features: ["Multi-chamber Storage", "Ripening Chambers", "Transportation Fleet"],
    },
    {
      name: "Agro Logistics Hub - Madurai",
      type: "Logistics",
      investment: "₹120 Cr",
      status: "Under Construction",
      features: ["Warehousing", "Transportation Terminal", "Packaging Center"],
    },
    {
      name: "Food Processing Park - Trichy",
      type: "Processing Park", 
      investment: "₹180 Cr",
      status: "Under Construction",
      features: ["Common Facilities", "Incubation Center", "R&D Labs"],
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Building className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Infrastructure Development
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            Creating world-class infrastructure ecosystem to support the entire 
            food processing value chain from farm gate to global markets.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">₹2,000 Cr Investment</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">200+ Projects</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">State-wide Coverage</Badge>
          </div>
        </div>
      </section>

      {/* Infrastructure Types */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Infrastructure Portfolio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {infrastructureTypes.map((infra, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className={`w-12 h-12 ${infra.color} rounded-full flex items-center justify-center mb-4`}>
                    <infra.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-primary">{infra.title}</CardTitle>
                  <Badge variant="secondary">{infra.facilities}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {infra.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Major Projects */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Major Infrastructure Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {majorProjects.map((project, index) => (
              <Card key={index} className={`border-2 ${
                project.status === 'Operational' ? 'border-primary' : 'border-secondary'
              }`}>
                <CardHeader className={`${
                  project.status === 'Operational' ? 'bg-primary' : 'bg-secondary'
                } text-white`}>
                  <CardTitle className="text-xl">{project.name}</CardTitle>
                  <div className="flex justify-between items-center">
                    <Badge variant="secondary" className="bg-white text-gray-800">
                      {project.type}
                    </Badge>
                    <span className="text-sm opacity-90">{project.investment}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold">Status:</span>
                    <Badge variant={project.status === 'Operational' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary mb-2">Key Features:</p>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Statistics */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Infrastructure Network
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Droplets className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">5 Lakh</div>
                <p className="text-lg font-semibold">MT Capacity</p>
                <p className="text-sm text-muted-foreground">Cold Storage Network</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Factory className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">25</div>
                <p className="text-lg font-semibold">Processing Parks</p>
                <p className="text-sm text-muted-foreground">Across Tamil Nadu</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Truck className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">40</div>
                <p className="text-lg font-semibold">Logistics Hubs</p>
                <p className="text-sm text-muted-foreground">Distribution Centers</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Network className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">1000+</div>
                <p className="text-lg font-semibold">Collection Centers</p>
                <p className="text-sm text-muted-foreground">Village Level</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Partner with Us for Infrastructure Development
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hands with TNAPEx to develop world-class food processing infrastructure. 
            Explore investment opportunities and partnership models.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Explore Opportunities
            </Button>
            <Button size="lg" variant="outline">
              Download Brochure
            </Button>
            <Button size="lg" variant="outline">
              Contact Team
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Infrastructure;