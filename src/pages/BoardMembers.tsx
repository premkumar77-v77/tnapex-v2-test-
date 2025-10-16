import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Crown, Shield, Briefcase, User } from "lucide-react";

const BoardMembers = () => {
  const boardMembers = [
    {
      name: "Chairman",
      position: "Chairman & Managing Director",
      department: "TNAPEx",
      qualification: "IAS",
      experience: "25+ Years in Public Administration",
      responsibilities: ["Strategic Leadership", "Policy Implementation", "Government Liaison"],
      icon: Crown,
      level: "chairman",
    },
    {
      name: "Vice Chairman",
      position: "Vice Chairman",
      department: "Agriculture Department",
      qualification: "IAS",
      experience: "20+ Years in Agriculture Administration",
      responsibilities: ["Agricultural Policy", "Farmers Welfare", "Rural Development"],
      icon: Shield,
      level: "vice-chairman",
    },
    {
      name: "Secretary",
      position: "Secretary",
      department: "Industries Department",
      qualification: "IAS",
      experience: "18+ Years in Industrial Development",
      responsibilities: ["Industrial Policy", "Investment Promotion", "Infrastructure Development"],
      icon: Briefcase,
      level: "secretary",
    },
    {
      name: "Director",
      position: "Director",
      department: "Food Processing Industries",
      qualification: "Technical",
      experience: "15+ Years in Food Technology",
      responsibilities: ["Food Processing", "Quality Control", "Technology Transfer"],
      icon: User,
      level: "director",
    },
    {
      name: "Director",
      position: "Director",
      department: "Export Promotion",
      qualification: "Commerce",
      experience: "12+ Years in International Trade",
      responsibilities: ["Export Facilitation", "Market Development", "Trade Relations"],
      icon: User,
      level: "director",
    },
    {
      name: "Financial Controller",
      position: "Controller of Finance",
      department: "Finance Department",
      qualification: "CA/CMA",
      experience: "15+ Years in Financial Management",
      responsibilities: ["Financial Planning", "Budget Control", "Audit Oversight"],
      icon: User,
      level: "controller",
    },
  ];

  const getCardStyle = (level: string) => {
    switch (level) {
      case "chairman":
        return "border-2 border-primary shadow-lg bg-gradient-to-br from-primary/5 to-primary/10";
      case "vice-chairman":
        return "border-2 border-secondary shadow-lg bg-gradient-to-br from-secondary/5 to-secondary/10";
      case "secretary":
        return "border-2 border-primary shadow-md bg-gradient-to-br from-primary/3 to-primary/8";
      default:
        return "border border-secondary/30 shadow hover:shadow-md transition-shadow";
    }
  };

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Users className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Board of Directors
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Our Board comprises experienced leaders from government, industry, and academia, 
            providing strategic guidance for TNAPEx's mission.
          </p>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {boardMembers.map((member, index) => (
              <Card key={index} className={getCardStyle(member.level) + " hover:shadow-lg transition-shadow border-2 border-transparent hover:border-secondary"}>
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                    member.level === "chairman" ? "bg-primary" :
                    member.level === "vice-chairman" ? "bg-secondary" :
                    member.level === "secretary" ? "bg-primary" :
                    "bg-secondary"
                  }`}>
                    <member.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-primary">{member.position}</CardTitle>
                  <Badge variant={member.level === "chairman" ? "default" : "secondary"}>
                    {member.department}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-primary">Qualification:</p>
                    <p className="text-sm text-muted-foreground">{member.qualification}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">Experience:</p>
                    <p className="text-sm text-muted-foreground">{member.experience}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary mb-2">Key Responsibilities:</p>
                    <ul className="space-y-1">
                      {member.responsibilities.map((resp, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-2"></div>
                          {resp}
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

      {/* Board Statistics */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Board Composition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "6", label: "Core Members", description: "Executive Board Members" },
              { number: "100+", label: "Combined Experience", description: "Years of Leadership" },
              { number: "4", label: "Government Departments", description: "Represented" },
              { number: "Monthly", label: "Board Meetings", description: "Regular Governance" },
            ].map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <p className="text-lg font-semibold text-secondary">{stat.label}</p>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default BoardMembers;