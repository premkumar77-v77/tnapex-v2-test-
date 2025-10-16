import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Building, UserCheck, Settings } from "lucide-react";

const Organogram = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Building className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            TNAPEx Organizational Structure
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Our well-structured organization ensures efficient governance, strategic decision-making, 
            and effective implementation of our mission across Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Board Level */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Board of Directors
          </h2>
          
          {/* Chairman */}
          <div className="flex justify-center mb-8">
            <Card className="w-full max-w-md border-2 border-primary shadow-lg">
              <CardHeader className="text-center bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Chairman</CardTitle>
                <Badge variant="secondary" className="mx-auto">Board Level</Badge>
              </CardHeader>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="h-8 w-8 text-primary-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Chief Executive Authority overseeing strategic direction and policy implementation
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Board Members */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { title: "Vice Chairman", dept: "Strategic Planning" },
              { title: "Secretary", dept: "Agriculture Department" },
              { title: "Director", dept: "Food Processing" },
              { title: "Director", dept: "Export Promotion" },
              { title: "Financial Controller", dept: "Finance & Accounts" },
              { title: "Member", dept: "Industry Representative" },
            ].map((member, index) => (
              <Card key={index} className="border-secondary/30 hover:shadow-md transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-2">
                    <Users className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <CardTitle className="text-lg text-primary">{member.title}</CardTitle>
                  <Badge variant="outline">{member.dept}</Badge>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Level */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Executive Leadership
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Managing Director */}
            <Card className="border-2 border-secondary shadow-lg">
              <CardHeader className="text-center bg-secondary text-secondary-foreground">
                <CardTitle className="text-xl">Managing Director</CardTitle>
                <Badge variant="secondary" className="bg-secondary-foreground text-secondary">Executive Head</Badge>
              </CardHeader>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-8 w-8 text-secondary-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Overall executive responsibility for day-to-day operations and strategic implementation
                </p>
              </CardContent>
            </Card>

            {/* Additional Secretary */}
            <Card className="border-2 border-green-500 shadow-lg">
              <CardHeader className="text-center bg-green-500 text-white">
                <CardTitle className="text-xl">Additional Secretary</CardTitle>
                <Badge variant="secondary" className="bg-white text-green-500">Administrative Head</Badge>
              </CardHeader>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="h-8 w-8 text-white" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Administrative oversight and coordination with government departments
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Departmental Structure */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Departmental Structure
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Food Processing Division",
                head: "Joint Director",
                functions: ["Infrastructure Development", "Technology Promotion", "Quality Assurance", "Industry Liaison"],
                color: "border-blue-500",
                bgColor: "bg-blue-500",
              },
              {
                title: "Export Promotion Division",
                head: "Deputy Director",
                functions: ["Market Development", "Export Facilitation", "Trade Promotion", "Documentation Support"],
                color: "border-green-500",
                bgColor: "bg-green-500",
              },
              {
                title: "Finance & Administration",
                head: "Controller of Finance",
                functions: ["Financial Management", "Budget Planning", "Audit & Compliance", "HR Administration"],
                color: "border-orange-500",
                bgColor: "bg-orange-500",
              },
              {
                title: "Planning & Development",
                head: "Planning Officer",
                functions: ["Strategic Planning", "Project Management", "Monitoring & Evaluation", "Research & Analysis"],
                color: "border-purple-500",
                bgColor: "bg-purple-500",
              },
            ].map((dept, index) => (
              <Card key={index} className={`${dept.color} border-2 hover:shadow-lg transition-shadow`}>
                <CardHeader className={`${dept.bgColor} text-white text-center`}>
                  <CardTitle className="text-lg">{dept.title}</CardTitle>
                  <Badge variant="secondary" className="bg-white text-gray-800">{dept.head}</Badge>
                </CardHeader>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-primary mb-2">Key Functions:</h4>
                  <ul className="space-y-1">
                    {dept.functions.map((func, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-2"></div>
                        {func}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Structure */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Regional Operations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                region: "Northern Region",
                headquarters: "Salem",
                coverage: "Salem, Erode, Namakkal, Dharmapuri",
                officer: "Regional Manager",
              },
              {
                region: "Central Region",
                headquarters: "Tiruchirappalli",
                coverage: "Trichy, Thanjavur, Tiruvarur, Nagapattinam",
                officer: "Regional Manager",
              },
              {
                region: "Southern Region",
                headquarters: "Madurai",
                coverage: "Madurai, Virudhunagar, Theni, Dindigul",
                officer: "Regional Manager",
              },
            ].map((region, index) => (
              <Card key={index} className="bg-primary-foreground text-primary">
                <CardHeader className="text-center">
                  <CardTitle className="text-xl text-primary">{region.region}</CardTitle>
                  <Badge variant="secondary">{region.officer}</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p><strong>HQ:</strong> {region.headquarters}</p>
                    <p><strong>Coverage:</strong> {region.coverage}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Stats */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Organizational Strength
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "15+", label: "Board Members", icon: Users },
              { number: "50+", label: "Executive Staff", icon: UserCheck },
              { number: "8", label: "Departments", icon: Building },
              { number: "3", label: "Regional Offices", icon: Settings },
            ].map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Organogram;