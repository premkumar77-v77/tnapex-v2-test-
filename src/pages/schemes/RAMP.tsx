import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Target, Users, TrendingUp, Settings, Award } from "lucide-react";

const RAMP = () => {
  const rampObjectives = [
    {
      title: "Modernization",
      description: "Upgrading food processing infrastructure with latest technology",
      icon: Settings,
      color: "bg-blue-500",
    },
    {
      title: "Value Addition", 
      description: "Enhancing value addition capabilities across the processing chain",
      icon: TrendingUp,
      color: "bg-green-500",
    },
    {
      title: "Quality Enhancement",
      description: "Improving quality standards and food safety measures",
      icon: Award,
      color: "bg-purple-500",
    },
    {
      title: "Skill Development",
      description: "Building technical capabilities and workforce skills",
      icon: Users,
      color: "bg-orange-500",
    },
  ];

  const keyComponents = [
    {
      component: "Infrastructure Modernization",
      allocation: "₹800 Cr",
      description: "Upgrading existing processing facilities with modern equipment",
    },
    {
      component: "Technology Adoption",
      allocation: "₹600 Cr", 
      description: "Implementation of Industry 4.0 technologies",
    },
    {
      component: "Capacity Building",
      allocation: "₹400 Cr",
      description: "Training and skill development programs",
    },
    {
      component: "Market Development",
      allocation: "₹300 Cr",
      description: "Market linkage and export promotion activities",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <Zap className="h-16 w-16 mx-auto mb-6 text-purple-200" />
          <h2 className="text-3xl font-bold mb-6">
            RAMP - Transformation of Food Processing Sector
          </h2>
          <p className="text-xl max-w-4xl mx-auto opacity-90">
            A comprehensive program to revitalize and transform Tamil Nadu's food processing 
            sector through modernization, technology adoption, and capacity building.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">₹2,100 Cr Investment</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">5-Year Program</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">Sector Transformation</Badge>
          </div>
        </div>
      </section>

      {/* RAMP Objectives */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Transformation Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rampObjectives.map((objective, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-500">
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

      {/* Key Components */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Program Components
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {keyComponents.map((component, index) => (
              <Card key={index} className="border-2 border-purple-500/30 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl text-primary">{component.component}</CardTitle>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                      {component.allocation}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">
                    {component.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Expected Outcomes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Target className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">3x</div>
                <p className="text-lg font-semibold">Processing Capacity</p>
                <p className="text-sm text-muted-foreground">Increase in Overall Capacity</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">1 Lakh</div>
                <p className="text-lg font-semibold">Employment</p>
                <p className="text-sm text-muted-foreground">New Job Opportunities</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">50%</div>
                <p className="text-lg font-semibold">Productivity</p>
                <p className="text-sm text-muted-foreground">Improvement in Efficiency</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">100%</div>
                <p className="text-lg font-semibold">Quality Standards</p>
                <p className="text-sm text-muted-foreground">International Compliance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Join the Transformation
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Be part of Tamil Nadu's food processing sector transformation. 
            Explore opportunities for modernization and growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              Apply for RAMP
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

export default RAMP;