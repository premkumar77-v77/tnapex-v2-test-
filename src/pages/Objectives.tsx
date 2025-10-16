import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, Zap, Globe, TrendingUp, Shield, Lightbulb, Heart } from "lucide-react";

const Objectives = () => {
  const mainObjectives = [
    {
      title: "Promote Food Processing Industries",
      description: "Develop and strengthen food processing infrastructure across Tamil Nadu to add value to agricultural produce and reduce post-harvest losses.",
      icon: Zap,
      color: "bg-primary",
    },
    {
      title: "Enhance Agricultural Exports",
      description: "Facilitate and promote export of agricultural products and processed foods from Tamil Nadu to global markets.",
      icon: Globe,
      color: "bg-secondary",
    },
    {
      title: "Farmers' Income Enhancement",
      description: "Increase farmers' income through value addition, direct market linkages, and better price realization for their produce.",
      icon: TrendingUp,
      color: "bg-primary",
    },
    {
      title: "Infrastructure Development",
      description: "Create world-class infrastructure including cold chains, processing units, and export facilities.",
      icon: Shield,
      color: "bg-secondary",
    },
    {
      title: "Technology Adoption",
      description: "Promote adoption of modern technologies and best practices in food processing and agricultural value chains.",
      icon: Lightbulb,
      color: "bg-primary",
    },
    {
      title: "Skill Development",
      description: "Build capacity and skills of farmers, entrepreneurs, and workers in the food processing sector.",
      icon: Users,
      color: "bg-secondary",
    },
  ];

  const strategicGoals = [
    {
      title: "Economic Growth",
      description: "Contribute significantly to Tamil Nadu's GDP through agricultural and food processing sector development.",
      impact: "₹10,000 Cr+ GDP Contribution Target",
    },
    {
      title: "Employment Generation",
      description: "Create direct and indirect employment opportunities in rural and semi-urban areas.",
      impact: "5 Lakh+ Jobs Creation Target",
    },
    {
      title: "Export Revenue",
      description: "Increase the state's agricultural and food processing export revenue substantially.",
      impact: "₹5,000 Cr+ Export Revenue Target",
    },
    {
      title: "Farmer Welfare",
      description: "Double farmers' income through value addition and direct market access.",
      impact: "2x Income Increase Target",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Target className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Our Mission-Driven Objectives
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            TNAPEx is committed to achieving specific, measurable objectives that drive 
            sustainable growth in Tamil Nadu's agricultural and food processing sectors.
          </p>
        </div>
      </section>

      {/* Main Objectives */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Core Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainObjectives.map((objective, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
                <CardHeader>
                  <div className={`w-12 h-12 ${objective.color} rounded-full flex items-center justify-center mb-4`}>
                    <objective.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-primary">{objective.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {objective.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Goals */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Strategic Goals & Targets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {strategicGoals.map((goal, index) => (
              <Card key={index} className="border-2 border-secondary/20 hover:border-secondary transition-colors">
                <CardHeader>
                  <CardTitle className="text-xl text-primary flex items-center">
                    <Heart className="mr-3 h-6 w-6 text-secondary" />
                    {goal.title}
                  </CardTitle>
                  <div className="bg-secondary/10 rounded-lg p-3 mt-4">
                    <p className="text-sm font-semibold text-secondary">{goal.impact}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Framework */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Implementation Framework
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">1</span>
                </div>
                <CardTitle className="text-xl text-primary">Planning & Strategy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Comprehensive planning and strategic framework development for each objective
                  with clear timelines and milestones.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">2</span>
                </div>
                <CardTitle className="text-xl text-primary">Execution & Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Systematic execution of plans with continuous monitoring and performance
                  evaluation against set targets.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">3</span>
                </div>
                <CardTitle className="text-xl text-primary">Impact Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Regular impact assessment and course correction to ensure objectives
                  are met effectively and efficiently.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Partner with TNAPEx to achieve these transformative objectives for Tamil Nadu's
            agricultural and food processing sectors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Card className="bg-primary-foreground text-primary p-4 max-w-xs">
              <CardContent className="p-0 text-center">
                <p className="text-2xl font-bold text-secondary">2030</p>
                <p className="text-sm">Target Achievement Year</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary p-4 max-w-xs">
              <CardContent className="p-0 text-center">
                <p className="text-2xl font-bold text-secondary">100+</p>
                <p className="text-sm">Districts Covered</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary p-4 max-w-xs">
              <CardContent className="p-0 text-center">
                <p className="text-2xl font-bold text-secondary">24/7</p>
                <p className="text-sm">Support & Assistance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Objectives;