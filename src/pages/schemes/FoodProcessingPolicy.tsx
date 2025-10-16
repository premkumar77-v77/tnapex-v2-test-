import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Target, TrendingUp, Users, Award, Shield } from "lucide-react";

const FoodProcessingPolicy = () => {
  const policyObjectives = [
    {
      title: "Investment Promotion",
      description: "Attract investments in food processing sector across the state",
      icon: TrendingUp,
      color: "bg-secondary",
    },
    {
      title: "Employment Generation",
      description: "Create sustainable employment opportunities in rural areas",
      icon: Users,
      color: "bg-primary",
    },
    {
      title: "Farmer Welfare",
      description: "Enhance farmer income through value addition and processing",
      icon: Target,
      color: "bg-secondary",
    },
    {
      title: "Quality Standards",
      description: "Ensure food safety and quality through modern infrastructure",
      icon: Award,
      color: "bg-primary",
    },
  ];

  const keyIncentives = [
    {
      category: "Capital Subsidy",
      details: "Up to 25% on fixed capital investment",
      maxAmount: "₹5 Crore",
      eligibility: "New & Expansion Projects",
    },
    {
      category: "Interest Subsidy",
      details: "5% for 5 years on term loans",
      maxAmount: "₹50 Lakh/Year",
      eligibility: "MSME Enterprises",
    },
    {
      category: "Land Subsidy",
      details: "50% on land cost in industrial parks",
      maxAmount: "₹25 Lakh",
      eligibility: "Food Processing Units",
    },
    {
      category: "Power Subsidy",
      details: "₹2 per unit for 5 years",
      maxAmount: "₹20 Lakh/Year",
      eligibility: "All Food Processors",
    },
  ];

  const policyHighlights = [
    "Single Window Clearance for all approvals",
    "Dedicated food processing parks development",
    "Research & Development support",
    "Marketing and branding assistance",
    "Export promotion incentives",
    "Skill development programs",
    "Technology upgradation support",
    "Quality certification assistance",
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <FileText className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Tamil Nadu Food Processing Policy, 2018
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            A progressive policy framework designed to transform Tamil Nadu into a leading 
            food processing destination through strategic incentives and institutional support.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">₹10,000 Cr Target</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">5 Lakh Jobs</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">2018-2023 Period</Badge>
          </div>
        </div>
      </section>

      {/* Policy Objectives */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Policy Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {policyObjectives.map((objective, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className={`w-12 h-12 ${objective.color} rounded-full flex items-center justify-center mb-4`}>
                    <objective.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-primary">{objective.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {objective.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Incentives */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Investment Incentives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {keyIncentives.map((incentive, index) => (
              <Card key={index} className="border-2 border-primary/30 hover:shadow-lg transition-shadow">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="text-xl text-primary">{incentive.category}</CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    Max: {incentive.maxAmount}
                  </Badge>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-primary">Details:</p>
                    <p className="text-sm text-muted-foreground">{incentive.details}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">Eligibility:</p>
                    <p className="text-sm text-muted-foreground">{incentive.eligibility}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Policy Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {policyHighlights.map((highlight, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-sm text-muted-foreground">{highlight}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Progress */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Implementation Progress
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">₹8,500</div>
                <p className="text-lg font-semibold">Crore Investment</p>
                <p className="text-sm text-muted-foreground">Achieved (85% of target)</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">4.2</div>
                <p className="text-lg font-semibold">Lakh Employment</p>
                <p className="text-sm text-muted-foreground">Jobs Created</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Target className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">800+</div>
                <p className="text-lg font-semibold">New Projects</p>
                <p className="text-sm text-muted-foreground">Approved & Implemented</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">15</div>
                <p className="text-lg font-semibold">Food Parks</p>
                <p className="text-sm text-muted-foreground">Developed</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Benefit from the Policy
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Take advantage of Tamil Nadu's comprehensive food processing policy. 
            Access incentives, support, and guidance for your food processing venture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Apply for Incentives
            </Button>
            <Button size="lg" variant="outline">
              Download Policy Document
            </Button>
            <Button size="lg" variant="outline">
              Get Consultation
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default FoodProcessingPolicy;