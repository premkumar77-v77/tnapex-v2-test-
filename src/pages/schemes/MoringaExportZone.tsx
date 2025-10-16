import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Leaf, Globe, TrendingUp, Users, MapPin, Award } from "lucide-react";

const MoringaExportZone = () => {
  const benefits = [
    {
      title: "Export Promotion",
      description: "Dedicated support for moringa product exports to international markets",
      icon: Globe,
      color: "bg-secondary",
    },
    {
      title: "Quality Standards",
      description: "Ensuring international quality standards and certifications",
      icon: Award,
      color: "bg-primary",
    },
    {
      title: "Farmer Income",
      description: "Direct benefit to moringa farmers through premium pricing",
      icon: TrendingUp,
      color: "bg-secondary",
    },
    {
      title: "Cluster Development",
      description: "Creating integrated moringa processing and export clusters",
      icon: Users,
      color: "bg-primary",
    },
  ];

  const exportProducts = [
    "Moringa Leaf Powder",
    "Moringa Oil",
    "Moringa Seeds",
    "Moringa Capsules",
    "Moringa Tea",
    "Moringa Protein Powder",
    "Fresh Moringa Leaves",
    "Moringa Based Nutraceuticals",
  ];

  const targetMarkets = [
    { country: "United States", demand: "High", focus: "Health Supplements" },
    { country: "European Union", demand: "High", focus: "Organic Products" },
    { country: "Japan", demand: "Medium", focus: "Functional Foods" },
    { country: "Australia", demand: "Medium", focus: "Natural Products" },
    { country: "Middle East", demand: "Growing", focus: "Traditional Medicine" },
    { country: "Southeast Asia", demand: "Growing", focus: "Herbal Products" },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Leaf className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Tamil Nadu Moringa Export Zone
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            Establishing Tamil Nadu as the leading moringa cultivation and export hub, 
            leveraging the state's favorable climate and agricultural expertise.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">Superfood Export</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">Sustainable Agriculture</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">Global Market Access</Badge>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Zone Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className={`w-12 h-12 ${benefit.color} rounded-full flex items-center justify-center mb-4`}>
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-primary">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Zone Coverage */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Zone Coverage Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { district: "Erode", area: "15,000 Hectares", farmers: "8,000+", status: "Core Zone" },
              { district: "Salem", area: "12,000 Hectares", farmers: "6,500+", status: "Core Zone" },
              { district: "Namakkal", area: "10,000 Hectares", farmers: "5,200+", status: "Core Zone" },
              { district: "Dharmapuri", area: "8,000 Hectares", farmers: "4,100+", status: "Extension Zone" },
              { district: "Krishnagiri", area: "7,500 Hectares", farmers: "3,800+", status: "Extension Zone" },
              { district: "Coimbatore", area: "6,000 Hectares", farmers: "3,200+", status: "Extension Zone" },
            ].map((zone, index) => (
              <Card key={index} className={`border-2 ${zone.status === 'Core Zone' ? 'border-primary' : 'border-secondary'}`}>
                <CardHeader className={`${zone.status === 'Core Zone' ? 'bg-primary' : 'bg-secondary'} text-white text-center`}>
                  <CardTitle className="text-xl">{zone.district}</CardTitle>
                  <Badge variant="secondary" className="bg-white text-gray-800">{zone.status}</Badge>
                </CardHeader>
                <CardContent className="p-6 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold">Area:</span>
                    <span className="text-sm text-muted-foreground">{zone.area}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold">Farmers:</span>
                    <span className="text-sm text-muted-foreground">{zone.farmers}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Export Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Export Products */}
            <Card className="border-2 border-secondary">
              <CardHeader className="bg-secondary text-secondary-foreground">
                <CardTitle className="text-xl">Export Products Portfolio</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  {exportProducts.map((product, index) => (
                    <div key={index} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      {product}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Processing Infrastructure */}
            <Card className="border-2 border-primary">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Processing Infrastructure</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Drying Facilities</span>
                    <Badge variant="outline">25 Units</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Processing Centers</span>
                    <Badge variant="outline">15 Units</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Quality Labs</span>
                    <Badge variant="outline">8 Units</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Cold Storage</span>
                    <Badge variant="outline">12 Units</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold">Packaging Units</span>
                    <Badge variant="outline">20 Units</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Markets */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Global Target Markets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetMarkets.map((market, index) => (
              <Card key={index} className="bg-primary-foreground text-primary">
                <CardHeader className="text-center">
                  <Globe className="h-8 w-8 mx-auto mb-2 text-secondary" />
                  <CardTitle className="text-lg">{market.country}</CardTitle>
                  <Badge variant={market.demand === 'High' ? 'default' : market.demand === 'Medium' ? 'secondary' : 'outline'}>
                    {market.demand} Demand
                  </Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">Focus: {market.focus}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Investment Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-green-600 mb-2">₹500 Cr</div>
                <p className="text-lg font-semibold text-primary">Total Investment</p>
                <p className="text-sm text-muted-foreground">Public & Private Partnership</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
                <p className="text-lg font-semibold text-primary">Employment</p>
                <p className="text-sm text-muted-foreground">Direct & Indirect Jobs</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-purple-600 mb-2">$100M</div>
                <p className="text-lg font-semibold text-primary">Export Target</p>
                <p className="text-sm text-muted-foreground">Annual Revenue Goal</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Join the Moringa Revolution
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Be part of Tamil Nadu's journey to become the global moringa capital. 
            Explore investment opportunities and partnership possibilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Invest in Moringa Zone
            </Button>
            <Button size="lg" variant="outline">
              Download Brochure
            </Button>
            <Button size="lg" variant="outline">
              Contact Zone Office
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default MoringaExportZone;