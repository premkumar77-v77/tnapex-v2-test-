import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Award, Users } from "lucide-react";
import tnMapImage from "@/assets/tn-map.jpg";

const About = () => {
  const values = [
    {
      title: "Excellence",
      description: "Striving for the highest standards in all our initiatives",
      icon: Award,
    },
    {
      title: "Innovation",
      description: "Embracing modern technologies and innovative solutions",
      icon: Target,
    },
    {
      title: "Collaboration",
      description: "Working together with stakeholders for collective growth",
      icon: Users,
    },
    {
      title: "Sustainability",
      description: "Promoting environmentally sustainable practices",
      icon: Eye,
    },
  ];

  return (
    <PageLayout>
      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Our Organization
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The Tamil Nadu Food Processing and Agri Export Promotion Corporation (TNAPEx) 
                  is a government organization dedicated to promoting and developing the food 
                  processing industry and agricultural exports in Tamil Nadu.
                </p>
                <p>
                  Established to create a robust ecosystem for food processing and agricultural 
                  development, TNAPEx serves as a catalyst for economic growth in the state. 
                  We work closely with farmers, processors, exporters, and other stakeholders 
                  to build a sustainable and profitable agricultural value chain.
                </p>
                <p>
                  Our initiatives focus on infrastructure development, technology adoption, 
                  skill development, market linkages, and policy support to transform 
                  Tamil Nadu into a leading food processing and agricultural export hub.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={tnMapImage} 
                alt="Tamil Nadu Agricultural Map"
                className="w-full rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-primary/10 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center">
                  <Target className="mr-3 h-6 w-6" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To promote and develop food processing industries and agricultural exports 
                  in Tamil Nadu through innovative policies, infrastructure development, 
                  and strategic partnerships, thereby enhancing farmers' income and 
                  contributing to the state's economic growth.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-secondary">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center">
                  <Eye className="mr-3 h-6 w-6" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To establish Tamil Nadu as a global leader in food processing and 
                  agricultural exports, creating sustainable livelihoods for farmers 
                  and contributing to India's agricultural development through 
                  world-class infrastructure and innovative solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-secondary">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg text-primary">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Key Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">₹5000+</div>
              <p className="text-lg">Crores Investment Facilitated</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">150+</div>
              <p className="text-lg">Food Processing Units Supported</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">50+</div>
              <p className="text-lg">Export Markets Connected</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;