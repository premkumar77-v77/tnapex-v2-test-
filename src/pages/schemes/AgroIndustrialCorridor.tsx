import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Route, Factory, Truck, Users, MapPin, TrendingUp } from "lucide-react";

const AgroIndustrialCorridor = () => {
  const corridorHighlights = [
    {
      title: "Infrastructure Development",
      description: "World-class agro-industrial infrastructure connecting key agricultural zones",
      icon: Route,
      color: "bg-primary",
    },
    {
      title: "Processing Hubs",
      description: "Integrated food processing and value addition centers",
      icon: Factory,
      color: "bg-secondary",
    },
    {
      title: "Logistics Network",
      description: "Efficient transportation and logistics for farm-to-market connectivity",
      icon: Truck,
      color: "bg-primary",
    },
    {
      title: "Employment Generation",
      description: "Creating sustainable employment opportunities in rural areas",
      icon: Users,
      color: "bg-secondary",
    },
  ];

  const corridorPhases = [
    {
      phase: "Phase I",
      status: "Operational",
      route: "Chennai - Krishnagiri",
      length: "350 km",
      investment: "₹2,500 Cr",
      features: ["Food Processing Parks", "Cold Chain Network", "Export Facilities"],
    },
    {
      phase: "Phase II", 
      status: "Under Development",
      route: "Coimbatore - Madurai",
      length: "280 km",
      investment: "₹2,000 Cr",
      features: ["Textile Processing", "Agro Parks", "Logistics Hubs"],
    },
    {
      phase: "Phase III",
      status: "Planned",
      route: "Trichy - Tuticorin",
      length: "320 km",
      investment: "₹2,200 Cr",
      features: ["Port Connectivity", "Marine Processing", "Export Gateway"],
    },
  ];

  const keyComponents = [
    {
      component: "Food Processing Parks",
      count: "15 Parks",
      description: "Integrated facilities for food processing and packaging",
    },
    {
      component: "Cold Chain Centers",
      count: "50 Centers",
      description: "Temperature-controlled storage and transportation",
    },
    {
      component: "Logistics Hubs",
      count: "25 Hubs",
      description: "Multi-modal transportation and distribution centers",
    },
    {
      component: "Testing Laboratories",
      count: "12 Labs",
      description: "Quality testing and certification facilities",
    },
    {
      component: "Export Facilitation Centers",
      count: "8 Centers",
      description: "One-stop solution for export documentation and support",
    },
    {
      component: "Farmer Producer Organizations",
      count: "200 FPOs",
      description: "Organized farmer groups for collective marketing",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Route className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Tamil Nadu Agro Industrial Corridor
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            A flagship initiative to create integrated agro-industrial corridors that connect 
            farm gates to global markets through world-class infrastructure and technology.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">₹6,700 Cr Investment</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">950 km Network</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">3 Major Corridors</Badge>
          </div>
        </div>
      </section>

      {/* Corridor Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Corridor Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {corridorHighlights.map((highlight, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className={`w-12 h-12 ${highlight.color} rounded-full flex items-center justify-center mb-4`}>
                    <highlight.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-primary">{highlight.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {highlight.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Corridor Phases */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Development Phases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {corridorPhases.map((phase, index) => (
              <Card key={index} className={`border-2 ${
                phase.status === 'Operational' ? 'border-primary' :
                phase.status === 'Under Development' ? 'border-secondary' :
                'border-primary'
              }`}>
                <CardHeader className={`${
                  phase.status === 'Operational' ? 'bg-primary' :
                  phase.status === 'Under Development' ? 'bg-secondary' :
                  'bg-primary'
                } text-white text-center`}>
                  <CardTitle className="text-xl">{phase.phase}</CardTitle>
                  <Badge variant="secondary" className="bg-white text-gray-800">{phase.status}</Badge>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-primary">Route:</p>
                    <p className="text-sm text-muted-foreground">{phase.route}</p>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm font-semibold text-primary">Length:</p>
                      <p className="text-sm text-muted-foreground">{phase.length}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">Investment:</p>
                      <p className="text-sm text-muted-foreground">{phase.investment}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary mb-2">Key Features:</p>
                    <ul className="space-y-1">
                      {phase.features.map((feature, idx) => (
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

      {/* Key Components */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Infrastructure Components
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyComponents.map((component, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Factory className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg text-primary">{component.component}</CardTitle>
                  <Badge variant="secondary">{component.count}</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">{component.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Economic Impact */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Economic Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">25%</div>
                <p className="text-lg font-semibold">Productivity Increase</p>
                <p className="text-sm text-muted-foreground">Expected Agricultural Output</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">2 Lakh</div>
                <p className="text-lg font-semibold">Employment</p>
                <p className="text-sm text-muted-foreground">Direct & Indirect Jobs</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">50+</div>
                <p className="text-lg font-semibold">Districts</p>
                <p className="text-sm text-muted-foreground">Benefited Across State</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Factory className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">500+</div>
                <p className="text-lg font-semibold">Industries</p>
                <p className="text-sm text-muted-foreground">Processing Units</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Investment Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-2 border-secondary">
              <CardHeader className="bg-secondary text-secondary-foreground">
                <CardTitle className="text-xl">Private Investment Opportunities</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Food Processing Units
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Cold Storage Facilities
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Logistics & Transportation
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Packaging & Branding
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Technology Solutions
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Government Support</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Land Acquisition Support
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Single Window Clearance
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Infrastructure Development
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Tax Incentives
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Skill Development Programs
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Be Part of the Corridor Development
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join Tamil Nadu's transformative agro-industrial corridor project. 
            Explore investment opportunities and partnership possibilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Explore Investment
            </Button>
            <Button size="lg" variant="outline">
              Download Project Report
            </Button>
            <Button size="lg" variant="outline">
              Contact Project Office
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AgroIndustrialCorridor;