import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Target, MapPin, TrendingUp, Building, Handshake } from "lucide-react";

const ClusterDevelopment = () => {
  const clusterBenefits = [
    {
      title: "Shared Infrastructure",
      description: "Common facilities for processing, storage, and testing",
      icon: Building,
      color: "bg-primary",
    },
    {
      title: "Collective Marketing",
      description: "Joint marketing and branding for better market access",
      icon: TrendingUp,
      color: "bg-secondary",
    },
    {
      title: "Cost Reduction",
      description: "Reduced operational costs through resource sharing",
      icon: Target,
      color: "bg-primary",
    },
    {
      title: "Knowledge Sharing",
      description: "Technology transfer and best practices exchange",
      icon: Users,
      color: "bg-secondary",
    },
  ];

  const activeClusters = [
    {
      name: "Banana Processing Cluster",
      location: "Theni District",
      members: "150 Farmers",
      products: ["Banana Chips", "Dehydrated Banana", "Banana Flour"],
      investment: "₹45 Cr",
      status: "Operational",
    },
    {
      name: "Coconut Processing Cluster", 
      location: "Coimbatore District",
      members: "200 Farmers",
      products: ["Coconut Oil", "Desiccated Coconut", "Coconut Water"],
      investment: "₹60 Cr", 
      status: "Operational",
    },
    {
      name: "Mango Processing Cluster",
      location: "Salem District", 
      members: "180 Farmers",
      products: ["Mango Pulp", "Dried Mango", "Mango Juice"],
      investment: "₹55 Cr",
      status: "Under Development",
    },
    {
      name: "Millets Processing Cluster",
      location: "Dharmapuri District",
      members: "120 Farmers", 
      products: ["Millet Flour", "Ready-to-Cook Millets", "Millet Snacks"],
      investment: "₹35 Cr",
      status: "Under Development",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Users className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Cluster Development Program
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            Building sustainable food processing clusters that bring together farmers, 
            processors, and stakeholders for collective growth and development.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">₹500 Cr Investment</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">25 Active Clusters</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">10,000+ Farmers</Badge>
          </div>
        </div>
      </section>

      {/* Cluster Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Cluster Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clusterBenefits.map((benefit, index) => (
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

      {/* Active Clusters */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Active Clusters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeClusters.map((cluster, index) => (
              <Card key={index} className={`border-2 ${
                cluster.status === 'Operational' ? 'border-primary' : 'border-secondary'
              }`}>
                <CardHeader className={`${
                  cluster.status === 'Operational' ? 'bg-primary' : 'bg-secondary'
                } text-white`}>
                  <CardTitle className="text-xl">{cluster.name}</CardTitle>
                  <div className="flex justify-between items-center">
                    <Badge variant="secondary" className="bg-white text-gray-800">
                      {cluster.status}
                    </Badge>
                    <span className="text-sm opacity-90">{cluster.investment}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold">Location:</span>
                    <span className="text-sm text-muted-foreground">{cluster.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold">Members:</span>
                    <span className="text-sm text-muted-foreground">{cluster.members}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary mb-2">Products:</p>
                    <div className="flex flex-wrap gap-1">
                      {cluster.products.map((product, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Cluster Development Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Identification", description: "Identify potential clusters and key stakeholders" },
              { step: "2", title: "Formation", description: "Form farmer producer organizations and partnerships" },
              { step: "3", title: "Infrastructure", description: "Develop shared processing and storage facilities" },
              { step: "4", title: "Market Linkage", description: "Establish market connections and branding" },
            ].map((process, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{process.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{process.title}</h3>
                  <p className="text-sm text-muted-foreground">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Program Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">10,000+</div>
                <p className="text-lg font-semibold">Farmers Benefited</p>
                <p className="text-sm text-muted-foreground">Across All Clusters</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">40%</div>
                <p className="text-lg font-semibold">Income Increase</p>
                <p className="text-sm text-muted-foreground">Average Farmer Income</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Building className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">100+</div>
                <p className="text-lg font-semibold">Processing Units</p>
                <p className="text-sm text-muted-foreground">Established</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Handshake className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">500+</div>
                <p className="text-lg font-semibold">Market Linkages</p>
                <p className="text-sm text-muted-foreground">Buyer Connections</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Join a Cluster or Start a New One
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Become part of Tamil Nadu's cluster development success story. 
            Join existing clusters or propose new cluster development in your area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Join Existing Cluster
            </Button>
            <Button size="lg" variant="outline">
              Propose New Cluster
            </Button>
            <Button size="lg" variant="outline">
              Download Guidelines
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ClusterDevelopment;