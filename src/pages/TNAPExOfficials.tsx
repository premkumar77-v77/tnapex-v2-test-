import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, MapPin } from "lucide-react";

const TNAPExOfficials = () => {
  const officials = [
    {
      name: "Managing Director",
      position: "Chief Executive Officer",
      department: "Executive Office",
      email: "md@tnapex.gov.in",
      phone: "+91-44-XXXX-XXXX",
      location: "Chennai",
      responsibilities: ["Overall Administration", "Strategic Planning", "Policy Implementation", "Stakeholder Relations"],
    },
    {
      name: "Additional Secretary",
      position: "Administrative Head",
      department: "Administration",
      email: "addlsecy@tnapex.gov.in",
      phone: "+91-44-XXXX-XXXX",
      location: "Chennai",
      responsibilities: ["Administrative Coordination", "Government Liaison", "Compliance Oversight", "Inter-departmental Relations"],
    },
    {
      name: "Joint Director (Food Processing)",
      position: "Head - Food Processing Division",
      department: "Food Processing",
      email: "jd.fp@tnapex.gov.in",
      phone: "+91-44-XXXX-XXXX",
      location: "Chennai",
      responsibilities: ["Infrastructure Development", "Technology Promotion", "Industry Support", "Quality Standards"],
    },
    {
      name: "Deputy Director (Exports)",
      position: "Head - Export Promotion Division",
      department: "Export Promotion",
      email: "dd.exports@tnapex.gov.in",
      phone: "+91-44-XXXX-XXXX",
      location: "Chennai",
      responsibilities: ["Export Facilitation", "Market Development", "Trade Promotion", "Documentation Support"],
    },
    {
      name: "Controller of Finance",
      position: "Financial Controller",
      department: "Finance & Accounts",
      email: "cof@tnapex.gov.in",
      phone: "+91-44-XXXX-XXXX",
      location: "Chennai",
      responsibilities: ["Financial Management", "Budget Planning", "Audit Coordination", "Treasury Operations"],
    },
    {
      name: "Chief Engineer",
      position: "Head - Technical Division",
      department: "Engineering & Infrastructure",
      email: "ce@tnapex.gov.in",
      phone: "+91-44-XXXX-XXXX",
      location: "Chennai",
      responsibilities: ["Infrastructure Planning", "Project Implementation", "Technical Standards", "Engineering Support"],
    },
  ];

  const regionalOfficers = [
    {
      region: "Northern Region",
      officer: "Regional Manager (North)",
      headquarters: "Salem",
      coverage: "Salem, Erode, Namakkal, Dharmapuri, Krishnagiri",
      email: "rm.north@tnapex.gov.in",
      phone: "+91-427-XXXX-XXXX",
    },
    {
      region: "Central Region", 
      officer: "Regional Manager (Central)",
      headquarters: "Tiruchirappalli",
      coverage: "Trichy, Thanjavur, Tiruvarur, Nagapattinam, Karur",
      email: "rm.central@tnapex.gov.in",
      phone: "+91-431-XXXX-XXXX",
    },
    {
      region: "Southern Region",
      officer: "Regional Manager (South)",
      headquarters: "Madurai", 
      coverage: "Madurai, Virudhunagar, Theni, Dindigul, Sivaganga",
      email: "rm.south@tnapex.gov.in",
      phone: "+91-452-XXXX-XXXX",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <User className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            TNAPEx Leadership Team
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Our experienced team of officials brings together expertise in agriculture, 
            food processing, administration, and international trade.
          </p>
        </div>
      </section>

      {/* Senior Officials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Senior Officials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {officials.map((official, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                    <User className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg text-primary">{official.position}</CardTitle>
                  <Badge variant="secondary">{official.department}</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      {official.email}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2" />
                      {official.phone}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {official.location}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary mb-2">Key Responsibilities:</p>
                    <ul className="space-y-1">
                      {official.responsibilities.map((resp, idx) => (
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

      {/* Regional Officers */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Regional Officers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {regionalOfficers.map((regional, index) => (
              <Card key={index} className="border-2 border-secondary/30 hover:shadow-md transition-shadow">
                <CardHeader className="text-center bg-secondary/10">
                  <CardTitle className="text-xl text-primary">{regional.region}</CardTitle>
                  <Badge variant="outline">{regional.officer}</Badge>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-primary">Headquarters:</p>
                    <p className="text-sm text-muted-foreground">{regional.headquarters}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">Coverage Area:</p>
                    <p className="text-sm text-muted-foreground">{regional.coverage}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      {regional.email}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2" />
                      {regional.phone}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">
            Get in Touch with Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-primary-foreground text-primary">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 mx-auto mb-4 text-secondary" />
                <p className="font-semibold">General Inquiries</p>
                <p className="text-sm">info@tnapex.gov.in</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 mx-auto mb-4 text-secondary" />
                <p className="font-semibold">Office Phone</p>
                <p className="text-sm">+91-44-XXXX-XXXX</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary">
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 mx-auto mb-4 text-secondary" />
                <p className="font-semibold">Head Office</p>
                <p className="text-sm">Chennai, Tamil Nadu</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default TNAPExOfficials;