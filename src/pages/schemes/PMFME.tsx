import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Target, Users, TrendingUp, IndianRupee, Factory, Zap } from "lucide-react";

const PMFME = () => {
  const schemeHighlights = [
    {
      title: "Financial Support",
      description: "Up to ₹10 lakh credit-linked subsidy for individual enterprises",
      icon: IndianRupee,
      color: "bg-secondary",
    },
    {
      title: "Capacity Building",
      description: "Training and skill development for micro food processing entrepreneurs",
      icon: Users,
      color: "bg-primary",
    },
    {
      title: "Market Linkage",
      description: "Support for branding, marketing, and establishing market connections",
      icon: TrendingUp,
      color: "bg-secondary",
    },
    {
      title: "Infrastructure",
      description: "Common infrastructure development for food processing clusters",
      icon: Factory,
      color: "bg-primary",
    },
  ];

  const eligibilityCriteria = [
    "Existing micro food processing enterprises",
    "Farmer Producer Organizations (FPOs)",
    "Self Help Groups (SHGs)",
    "Producer cooperatives",
    "Individual entrepreneurs in rural areas",
  ];

  const supportedActivities = [
    "Food processing and preservation",
    "Dairy processing",
    "Meat and poultry processing", 
    "Fish processing",
    "Fruit and vegetable processing",
    "Spice processing and packaging",
    "Ready-to-eat food preparation",
    "Honey processing and packaging",
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Target className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            PM Formalisation of Micro Food Processing Enterprises
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            A centrally sponsored scheme aimed at enhancing the competitiveness of individual 
            micro-enterprises in the unorganized segment of the food processing industry.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">₹10,000 Crore Allocation</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">2020-25 Implementation</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">All States Coverage</Badge>
          </div>
        </div>
      </section>

      {/* Scheme Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Scheme Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {schemeHighlights.map((highlight, index) => (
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

      {/* Financial Support Details */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Financial Support Structure
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 border-secondary">
              <CardHeader className="bg-secondary text-secondary-foreground text-center">
                <CardTitle>Individual Enterprises</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">₹10 Lakh</div>
                  <p className="text-sm text-muted-foreground">Maximum Credit-Linked Subsidy</p>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• 35% subsidy for general category</li>
                  <li>• Equipment & machinery support</li>
                  <li>• Working capital assistance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary">
              <CardHeader className="bg-primary text-primary-foreground text-center">
                <CardTitle>FPO/SHG Enterprises</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">₹10 Lakh</div>
                  <p className="text-sm text-muted-foreground">Per Member (Max ₹1 Crore)</p>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• Collective enterprise support</li>
                  <li>• Shared infrastructure development</li>
                  <li>• Group capacity building</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary">
              <CardHeader className="bg-secondary text-secondary-foreground text-center">
                <CardTitle>Common Infrastructure</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">₹3 Crore</div>
                  <p className="text-sm text-muted-foreground">Per Cluster Project</p>
                </div>
                <ul className="space-y-2 text-sm">
                  <li>• Common facility centers</li>
                  <li>• Testing laboratories</li>
                  <li>• Cold storage facilities</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Eligibility & Activities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Eligibility Criteria */}
            <Card className="border-2 border-secondary">
              <CardHeader className="bg-secondary text-secondary-foreground">
                <CardTitle className="text-xl">Eligibility Criteria</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {eligibilityCriteria.map((criteria, index) => (
                    <li key={index} className="flex items-center text-muted-foreground">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      {criteria}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Supported Activities */}
            <Card className="border-2 border-primary">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Supported Activities</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {supportedActivities.map((activity, index) => (
                    <li key={index} className="flex items-center text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {activity}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation in Tamil Nadu */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            PMFME Implementation in Tamil Nadu
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-primary-foreground text-primary">
              <CardContent className="p-6 text-center">
                <Zap className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">500+</div>
                <p className="text-lg font-semibold">Enterprises Supported</p>
                <p className="text-sm text-muted-foreground">Across Tamil Nadu</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary">
              <CardContent className="p-6 text-center">
                <Factory className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">50+</div>
                <p className="text-lg font-semibold">Clusters Identified</p>
                <p className="text-sm text-muted-foreground">For Development</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary">
              <CardContent className="p-6 text-center">
                <IndianRupee className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">₹200+</div>
                <p className="text-lg font-semibold">Crore Investment</p>
                <p className="text-sm text-muted-foreground">Facilitated</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Apply for PMFME Support
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Transform your micro food processing enterprise with government support. 
            Get financial assistance, training, and market linkage opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Apply Online
            </Button>
            <Button size="lg" variant="outline">
              Download Guidelines
            </Button>
            <Button size="lg" variant="outline">
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default PMFME;