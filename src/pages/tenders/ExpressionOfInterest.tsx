import React from 'react';
import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, FileText, Download, ExternalLink, Users, Building, MapPin, Clock } from 'lucide-react';

const ExpressionOfInterest = () => {
  const currentEOIs = [
    {
      id: "EOI-2024-001",
      title: "Development of Organic Food Processing Unit",
      description: "TNAPEx invites Expression of Interest from qualified agencies for establishing an organic food processing facility in Tamil Nadu.",
      category: "Infrastructure Development",
      publishDate: "2024-01-15",
      submissionDeadline: "2024-02-28",
      estimatedValue: "₹50 Crores",
      location: "Coimbatore District",
      eligibility: "Companies with minimum 5 years experience in food processing industry",
      status: "Open",
      documents: [
        "EOI Document",
        "Technical Specifications",
        "Eligibility Criteria",
        "Site Information"
      ]
    },
    {
      id: "EOI-2024-002",
      title: "Cold Chain Infrastructure for Agricultural Exports",
      description: "Setting up modern cold storage and logistics facilities to support agricultural export operations across multiple districts.",
      category: "Logistics & Supply Chain",
      publishDate: "2024-01-20",
      submissionDeadline: "2024-03-15",
      estimatedValue: "₹75 Crores",
      location: "Multiple Districts",
      eligibility: "Infrastructure companies with proven track record in cold chain development",
      status: "Open",
      documents: [
        "EOI Document",
        "Technical Requirements",
        "Site Survey Reports",
        "Financial Guidelines"
      ]
    },
    {
      id: "EOI-2024-003",
      title: "Technology Solutions for Farmer Connect Platform",
      description: "Development of comprehensive digital platform to connect farmers directly with exporters and processors.",
      category: "Digital Solutions",
      publishDate: "2024-02-01",
      submissionDeadline: "2024-03-01",
      estimatedValue: "₹15 Crores",
      location: "Statewide Implementation",
      eligibility: "IT companies with expertise in agricultural technology solutions",
      status: "Open",
      documents: [
        "EOI Document",
        "Functional Requirements",
        "Technical Architecture",
        "Implementation Timeline"
      ]
    }
  ];

  const archivedEOIs = [
    {
      id: "EOI-2023-015",
      title: "Spice Processing and Export Facility",
      category: "Food Processing",
      submissionDeadline: "2023-12-31",
      status: "Closed",
      result: "Contract Awarded"
    },
    {
      id: "EOI-2023-014",
      title: "Quality Testing Laboratory Setup",
      category: "Quality Assurance",
      submissionDeadline: "2023-12-15",
      status: "Closed",
      result: "Under Evaluation"
    }
  ];

  const eoiProcess = [
    {
      step: "1",
      title: "Download EOI Document",
      description: "Download the complete EOI document and review all requirements"
    },
    {
      step: "2",
      title: "Prepare Submission",
      description: "Compile all required documents and technical proposals"
    },
    {
      step: "3",
      title: "Submit Expression",
      description: "Submit your EOI through the designated submission process"
    },
    {
      step: "4",
      title: "Evaluation Process",
      description: "Technical evaluation and shortlisting by expert committee"
    },
    {
      step: "5",
      title: "Final Selection",
      description: "Negotiation and award of contract to selected party"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open': return 'bg-green-100 text-green-800 border-green-200';
      case 'closed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <PageLayout>
      {/* Introduction Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">
              Partner with TNAPEx for Growth Opportunities
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              TNAPEx regularly invites expressions of interest from qualified organizations 
              for various development projects, infrastructure initiatives, and strategic partnerships 
              in the agricultural and food processing sectors.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <Building className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-primary mb-2">Infrastructure Projects</h3>
                  <p className="text-gray-600 text-sm">Processing facilities, cold storage, and logistics infrastructure</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-primary mb-2">Strategic Partnerships</h3>
                  <p className="text-gray-600 text-sm">Joint ventures and collaborative development programs</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <FileText className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-primary mb-2">Technology Solutions</h3>
                  <p className="text-gray-600 text-sm">Digital platforms and innovative agricultural technologies</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Current EOIs */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">Current Expressions of Interest</h2>
              <p className="text-gray-600">Active opportunities available for submission</p>
            </div>
            <Badge className="bg-secondary hover:bg-secondary">
              {currentEOIs.length} Active EOIs
            </Badge>
          </div>
          
          <div className="space-y-8">
            {currentEOIs.map((eoi) => (
              <Card key={eoi.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-secondary">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-secondary border-secondary">
                        {eoi.category}
                      </Badge>
                      <Badge className={getStatusColor(eoi.status)}>
                        {eoi.status}
                      </Badge>
                    </div>
                    <span className="text-sm text-gray-500 font-mono">{eoi.id}</span>
                  </div>
                  <CardTitle className="text-2xl text-primary mb-2">{eoi.title}</CardTitle>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {eoi.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Deadline</p>
                        <p className="text-sm font-medium">{eoi.submissionDeadline}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Building className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Estimated Value</p>
                        <p className="text-sm font-medium">{eoi.estimatedValue}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="text-sm font-medium">{eoi.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Published</p>
                        <p className="text-sm font-medium">{eoi.publishDate}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-primary mb-3">Eligibility Criteria</h4>
                    <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded border-l-4 border-l-secondary">
                      {eoi.eligibility}
                    </p>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-primary mb-3">Available Documents</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {eoi.documents.map((doc, index) => (
                        <Button key={index} variant="outline" size="sm" className="justify-start">
                          <Download className="h-4 w-4 mr-2" />
                          {doc}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button className="bg-secondary hover:bg-secondary/90 text-white">
                      <FileText className="h-4 w-4 mr-2" />
                      Submit EOI
                    </Button>
                    <Button variant="outline">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download All Documents
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* EOI Process */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">EOI Submission Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to submit your expression of interest
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {eoiProcess.map((process, index) => (
              <div key={index} className="text-center relative">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
                {index < eoiProcess.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recently Closed EOIs */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-8">Recently Closed EOIs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {archivedEOIs.map((eoi) => (
              <Card key={eoi.id} className="opacity-75 border-l-4 border-l-gray-400">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="outline" className="text-gray-600 border-gray-400">
                      {eoi.category}
                    </Badge>
                    <Badge className={getStatusColor(eoi.status)}>
                      {eoi.status}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{eoi.title}</h3>
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>Deadline: {eoi.submissionDeadline}</span>
                    <span className="font-medium">{eoi.result}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need More Information?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our team is ready to assist you with any questions about the EOI process or specific opportunities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-secondary hover:bg-secondary/90">
              Contact EOI Team
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Download EOI Guidelines
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ExpressionOfInterest;