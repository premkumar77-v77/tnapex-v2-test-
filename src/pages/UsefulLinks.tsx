import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText, Globe, Users, Building, Phone, Mail, MapPin } from "lucide-react";

const UsefulLinks = () => {
  const governmentLinks = [
    {
      title: "Ministry of Food Processing Industries",
      description: "Central government ministry overseeing food processing sector development",
      url: "https://mofpi.gov.in",
      category: "Central Government",
    },
    {
      title: "Tamil Nadu Government Portal",
      description: "Official portal of the Government of Tamil Nadu",
      url: "https://tn.gov.in",
      category: "State Government",
    },
    {
      title: "Department of Agriculture & Farmers Welfare",
      description: "Ministry supporting agricultural development and farmer welfare",
      url: "https://agricoop.gov.in",
      category: "Central Government",
    },
    {
      title: "Tamil Nadu Agriculture Department",
      description: "State department for agricultural development and policy",
      url: "https://www.tn.gov.in/department/3",
      category: "State Government",
    },
    {
      title: "Agricultural Marketing Division",
      description: "Government division focused on agricultural marketing and trade",
      url: "https://agmarknet.gov.in",
      category: "Central Government",
    },
    {
      title: "Tamil Nadu Industrial Development Corporation",
      description: "State corporation promoting industrial development",
      url: "https://tidco.com",
      category: "State Government",
    },
  ];

  const exportLinks = [
    {
      title: "Directorate General of Foreign Trade",
      description: "Central authority for foreign trade policy and export-import regulations",
      url: "https://dgft.gov.in",
      category: "Export Authority",
    },
    {
      title: "Export-Import Bank of India",
      description: "Premier export finance institution providing financial assistance",
      url: "https://eximbankindia.in",
      category: "Financial Institution",
    },
    {
      title: "Agricultural and Processed Food Products Export Development Authority",
      description: "APEDA - promoting exports of agricultural and processed food products",
      url: "https://apeda.gov.in",
      category: "Export Promotion",
    },
    {
      title: "Marine Products Export Development Authority",
      description: "MPEDA - promoting marine products exports from India",
      url: "https://mpeda.gov.in",
      category: "Export Promotion",
    },
    {
      title: "Spices Board of India",
      description: "Statutory body for development and promotion of Indian spices",
      url: "https://indianspices.com",
      category: "Commodity Board",
    },
    {
      title: "Coffee Board of India",
      description: "Statutory body for research, development and promotion of coffee",
      url: "https://coffeeboard.gov.in",
      category: "Commodity Board",
    },
  ];

  const industryLinks = [
    {
      title: "Confederation of Indian Industry",
      description: "Premier business association working for Indian industry development",
      url: "https://cii.in",
      category: "Industry Association",
    },
    {
      title: "Federation of Indian Chambers of Commerce",
      description: "FICCI - apex business organization representing Indian industry",
      url: "https://ficci.in",
      category: "Industry Association",
    },
    {
      title: "All India Food Processors Association",
      description: "Apex body representing food processing industry in India",
      url: "https://aifpa.co.in",
      category: "Industry Association",
    },
    {
      title: "Indian Institute of Food Processing Technology",
      description: "Premier institute for food processing education and research",
      url: "https://iifpt.edu.in",
      category: "Educational Institution",
    },
    {
      title: "Central Food Technological Research Institute",
      description: "Premier R&D institution for food science and technology",
      url: "https://cftri.res.in",
      category: "Research Institution",
    },
    {
      title: "Food Safety and Standards Authority of India",
      description: "Regulatory body for food safety and standards in India",
      url: "https://fssai.gov.in",
      category: "Regulatory Authority",
    },
  ];

  const internationalLinks = [
    {
      title: "Food and Agriculture Organization",
      description: "UN agency leading international efforts to defeat hunger",
      url: "https://fao.org",
      category: "International Organization",
    },
    {
      title: "World Trade Organization",
      description: "Global organization dealing with trade rules between nations",
      url: "https://wto.org",
      category: "International Organization",
    },
    {
      title: "International Food and Agribusiness Management Association",
      description: "Global network for food and agribusiness professionals",
      url: "https://ifama.org",
      category: "Professional Association",
    },
    {
      title: "CODEX Alimentarius",
      description: "International food standards programme",
      url: "https://codexalimentarius.org",
      category: "Standards Organization",
    },
    {
      title: "International Trade Centre",
      description: "UN agency for trade development and international cooperation",
      url: "https://intracen.org",
      category: "Trade Development",
    },
    {
      title: "Asian Development Bank",
      description: "Regional development bank promoting sustainable development",
      url: "https://adb.org",
      category: "Financial Institution",
    },
  ];

  const resourceLinks = [
    {
      title: "India Brand Equity Foundation",
      description: "Trust promoting Brand India across the globe",
      url: "https://ibef.org",
      category: "Information Resource",
    },
    {
      title: "Export Statistics Portal",
      description: "Comprehensive database of India's export-import statistics",
      url: "https://commerce.gov.in",
      category: "Data Portal",
    },
    {
      title: "Indian Trade Portal",
      description: "Single window for trade-related information and services",
      url: "https://indiantradeportal.in",
      category: "Information Portal",
    },
    {
      title: "India Investment Grid",
      description: "Platform showcasing investment opportunities in India",
      url: "https://investmentgrid.gov.in",
      category: "Investment Portal",
    },
    {
      title: "Startup India",
      description: "Government initiative to promote startup ecosystem",
      url: "https://startupindia.gov.in",
      category: "Startup Support",
    },
    {
      title: "Make in India",
      description: "Initiative to encourage manufacturing in India",
      url: "https://makeinindia.com",
      category: "Manufacturing Promotion",
    },
  ];

  const linkCategories = [
    { name: "Government", links: governmentLinks, icon: Building, color: "bg-primary" },
    { name: "Export & Trade", links: exportLinks, icon: Globe, color: "bg-secondary" },
    { name: "Industry", links: industryLinks, icon: Users, color: "bg-primary" },
    { name: "International", links: internationalLinks, icon: ExternalLink, color: "bg-secondary" },
    { name: "Resources", links: resourceLinks, icon: FileText, color: "bg-primary" },
  ];

  const quickContacts = [
    {
      title: "TNAPEx Helpdesk",
      description: "General inquiries and support",
      contact: "+91-44-28416346",
      email: "info@tnapex.gov.in",
      type: "phone",
    },
    {
      title: "Export Support Cell",
      description: "Export-related queries and documentation",
      contact: "+91-44-28416347",
      email: "exports@tnapex.gov.in",
      type: "phone",
    },
    {
      title: "Scheme Information",
      description: "Information about government schemes",
      contact: "+91-44-28416348",
      email: "schemes@tnapex.gov.in",
      type: "phone",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <ExternalLink className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Useful Links & Resources
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Quick access to important government portals, industry associations, 
            export authorities, and valuable resources for the food processing sector.
          </p>
        </div>
      </section>

      {/* Quick Statistics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
            {linkCategories.map((category, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-secondary">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{category.name}</h3>
                  <p className="text-2xl font-bold text-secondary">{category.links.length}</p>
                  <p className="text-sm text-muted-foreground">Links</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Links */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Government Portals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governmentLinks.map((link, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="text-primary border-primary">
                      {link.category}
                    </Badge>
                    <Building className="h-5 w-5 text-secondary" />
                  </div>
                  <CardTitle className="text-lg text-primary">{link.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {link.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    size="sm" 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => window.open(link.url, '_blank')}
                  >
                    Visit Portal <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Export & Trade Links */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Export & Trade Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exportLinks.map((link, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-secondary">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="text-secondary border-secondary">
                      {link.category}
                    </Badge>
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg text-primary">{link.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {link.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    size="sm" 
                    className="w-full bg-secondary hover:bg-secondary/90"
                    onClick={() => window.open(link.url, '_blank')}
                  >
                    Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Links */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Industry Associations & Institutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industryLinks.map((link, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="text-primary border-primary">
                      {link.category}
                    </Badge>
                    <Users className="h-5 w-5 text-secondary" />
                  </div>
                  <CardTitle className="text-lg text-primary">{link.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {link.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    size="sm" 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => window.open(link.url, '_blank')}
                  >
                    Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* International Links */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            International Organizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internationalLinks.map((link, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-secondary">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="text-secondary border-secondary">
                      {link.category}
                    </Badge>
                    <ExternalLink className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg text-primary">{link.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {link.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    size="sm" 
                    className="w-full bg-secondary hover:bg-secondary/90"
                    onClick={() => window.open(link.url, '_blank')}
                  >
                    Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Links */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Information Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resourceLinks.map((link, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="text-primary border-primary">
                      {link.category}
                    </Badge>
                    <FileText className="h-5 w-5 text-secondary" />
                  </div>
                  <CardTitle className="text-lg text-primary">{link.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {link.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    size="sm" 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => window.open(link.url, '_blank')}
                  >
                    Visit Portal <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contacts */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Quick Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickContacts.map((contact, index) => (
              <Card key={index} className="bg-primary-foreground text-primary">
                <CardHeader className="text-center">
                  <Phone className="h-8 w-8 mx-auto mb-2 text-secondary" />
                  <CardTitle className="text-lg">{contact.title}</CardTitle>
                  <CardDescription>{contact.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-2">
                  <div className="flex items-center justify-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-secondary" />
                    {contact.contact}
                  </div>
                  <div className="flex items-center justify-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-secondary" />
                    {contact.email}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Need Additional Resources?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our team can help you identify 
            the right resources and contacts for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Contact Support Team
            </Button>
            <Button size="lg" variant="outline">
              Submit Link Request
            </Button>
            <Button size="lg" variant="outline">
              Download Resource Guide
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default UsefulLinks;