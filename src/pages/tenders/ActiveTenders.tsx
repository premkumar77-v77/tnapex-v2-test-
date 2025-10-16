import React from 'react';
import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, FileText, Download, ExternalLink, AlertCircle, Building, MapPin, Clock, DollarSign } from 'lucide-react';

const ActiveTenders = () => {
  const activeTenders = [
    {
      id: "TNR-2024-001",
      title: "Supply of Agricultural Equipment for Farmer Training Centers",
      description: "Procurement of modern agricultural equipment including tractors, harvesters, and precision farming tools for 15 farmer training centers across Tamil Nadu.",
      category: "Equipment Procurement",
      publishDate: "2024-01-10",
      bidSubmissionDeadline: "2024-02-25",
      technicalBidOpening: "2024-02-26",
      financialBidOpening: "2024-03-05",
      estimatedValue: "₹25 Crores",
      location: "15 Districts in Tamil Nadu",
      prebidMeeting: "2024-02-10",
      bidSecurity: "₹50 Lakhs",
      status: "Open",
      urgency: "Medium",
      documents: [
        "Tender Document",
        "Technical Specifications",
        "Terms & Conditions",
        "Bid Form",
        "Equipment List"
      ]
    },
    {
      id: "TNR-2024-002",
      title: "Construction of Modern Food Processing Facility",
      description: "Design, construction, and commissioning of a state-of-the-art food processing facility with capacity of 500 tons per day in Coimbatore district.",
      category: "Civil Construction",
      publishDate: "2024-01-15",
      bidSubmissionDeadline: "2024-03-15",
      technicalBidOpening: "2024-03-16",
      financialBidOpening: "2024-03-25",
      estimatedValue: "₹85 Crores",
      location: "Coimbatore District",
      prebidMeeting: "2024-02-20",
      bidSecurity: "₹1.7 Crores",
      status: "Open",
      urgency: "High",
      documents: [
        "Tender Document",
        "Architectural Drawings",
        "Structural Specifications",
        "MEP Drawings",
        "Soil Investigation Report",
        "Environmental Clearance"
      ]
    },
    {
      id: "TNR-2024-003",
      title: "IT Infrastructure and Software Development Services",
      description: "Implementation of comprehensive ERP solution for agricultural export documentation, farmer database management, and logistics tracking.",
      category: "IT Services",
      publishDate: "2024-01-20",
      bidSubmissionDeadline: "2024-02-28",
      technicalBidOpening: "2024-03-01",
      financialBidOpening: "2024-03-08",
      estimatedValue: "₹12 Crores",
      location: "Chennai (Implementation Statewide)",
      prebidMeeting: "2024-02-15",
      bidSecurity: "₹24 Lakhs",
      status: "Open",
      urgency: "Medium",
      documents: [
        "Tender Document",
        "Functional Requirements",
        "Technical Architecture",
        "Data Migration Plan",
        "Security Guidelines"
      ]
    },
    {
      id: "TNR-2024-004",
      title: "Transportation and Logistics Services for Export Operations",
      description: "Comprehensive logistics services including transportation, warehousing, and last-mile delivery for agricultural export operations.",
      category: "Logistics Services",
      publishDate: "2024-02-01",
      bidSubmissionDeadline: "2024-03-10",
      technicalBidOpening: "2024-03-11",
      financialBidOpening: "2024-03-18",
      estimatedValue: "₹35 Crores (3 Years)",
      location: "Statewide Operations",
      prebidMeeting: "2024-02-22",
      bidSecurity: "₹70 Lakhs",
      status: "Open",
      urgency: "High",
      documents: [
        "Tender Document",
        "Service Level Agreements",
        "Route Maps",
        "Vehicle Specifications",
        "Insurance Requirements"
      ]
    }
  ];

  const recentAwards = [
    {
      id: "TNR-2023-045",
      title: "Quality Testing Laboratory Equipment",
      awardedTo: "Scientific Instruments Pvt Ltd",
      awardValue: "₹15 Crores",
      awardDate: "2024-01-05",
      completionDate: "2024-06-30"
    },
    {
      id: "TNR-2023-044",
      title: "Cold Storage Facility - Phase II",
      awardedTo: "Cold Chain Solutions Ltd",
      awardValue: "₹45 Crores",
      awardDate: "2023-12-28",
      completionDate: "2024-12-31"
    }
  ];

  const tenderProcess = [
    {
      step: "1",
      title: "Tender Publication",
      description: "Tender notice published on official website and newspapers"
    },
    {
      step: "2",
      title: "Pre-bid Meeting",
      description: "Clarification meeting for potential bidders (if applicable)"
    },
    {
      step: "3",
      title: "Bid Submission",
      description: "Submit technical and financial bids before deadline"
    },
    {
      step: "4",
      title: "Technical Evaluation",
      description: "Technical bids evaluated by expert committee"
    },
    {
      step: "5",
      title: "Financial Evaluation",
      description: "Financial bids opened for technically qualified vendors"
    },
    {
      step: "6",
      title: "Award & Contract",
      description: "Contract awarded to lowest qualified bidder"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open': return 'bg-green-100 text-green-800 border-green-200';
      case 'closed': return 'bg-red-100 text-red-800 border-red-200';
      case 'awarded': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const isDeadlineNear = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays > 0;
  };

  return (
    <PageLayout
      title="Active Tenders"
      description="Current tender opportunities for procurement, construction, and service contracts with TNAPEx"
    >
      {/* Introduction Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">
              Current Tender Opportunities
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              TNAPEx regularly floats tenders for procurement of goods, services, and construction works. 
              All tenders follow transparent procurement processes and are open to qualified vendors as per eligibility criteria.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <Building className="h-10 w-10 text-secondary mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-primary mb-1">Construction</h3>
                  <p className="text-gray-600 text-sm">Infrastructure & Civil Works</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <FileText className="h-10 w-10 text-secondary mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-primary mb-1">Procurement</h3>
                  <p className="text-gray-600 text-sm">Equipment & Supplies</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <DollarSign className="h-10 w-10 text-secondary mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-primary mb-1">Services</h3>
                  <p className="text-gray-600 text-sm">Consulting & Technical</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 hover:border-secondary transition-all duration-300">
                <CardContent className="pt-6">
                  <Clock className="h-10 w-10 text-secondary mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-primary mb-1">Maintenance</h3>
                  <p className="text-gray-600 text-sm">AMC & Support Services</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Active Tenders */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">Active Tenders</h2>
              <p className="text-gray-600">Currently open for bid submissions</p>
            </div>
            <Badge className="bg-secondary hover:bg-secondary">
              {activeTenders.length} Active Tenders
            </Badge>
          </div>
          
          <div className="space-y-8">
            {activeTenders.map((tender) => (
              <Card key={tender.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-secondary">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="outline" className="text-secondary border-secondary">
                        {tender.category}
                      </Badge>
                      <Badge className={getStatusColor(tender.status)}>
                        {tender.status}
                      </Badge>
                      <Badge className={getUrgencyColor(tender.urgency)}>
                        {tender.urgency} Priority
                      </Badge>
                      {isDeadlineNear(tender.bidSubmissionDeadline) && (
                        <Badge className="bg-orange-100 text-orange-800 border-orange-200 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          Deadline Near
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm text-gray-500 font-mono">{tender.id}</span>
                  </div>
                  <CardTitle className="text-2xl text-primary mb-2">{tender.title}</CardTitle>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {tender.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Bid Deadline</p>
                        <p className="text-sm font-medium">{tender.bidSubmissionDeadline}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Estimated Value</p>
                        <p className="text-sm font-medium">{tender.estimatedValue}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="text-sm font-medium">{tender.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Building className="h-4 w-4 mr-2 text-secondary" />
                      <div>
                        <p className="text-xs text-gray-500">Bid Security</p>
                        <p className="text-sm font-medium">{tender.bidSecurity}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Important Dates</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pre-bid Meeting:</span>
                          <span className="font-medium">{tender.prebidMeeting}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Technical Bid Opening:</span>
                          <span className="font-medium">{tender.technicalBidOpening}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Financial Bid Opening:</span>
                          <span className="font-medium">{tender.financialBidOpening}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Tender Documents</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {tender.documents.slice(0, 3).map((doc, index) => (
                          <Button key={index} variant="outline" size="sm" className="justify-start text-xs">
                            <Download className="h-3 w-3 mr-2" />
                            {doc}
                          </Button>
                        ))}
                        {tender.documents.length > 3 && (
                          <Button variant="ghost" size="sm" className="text-secondary text-xs">
                            +{tender.documents.length - 3} more documents
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 flex-wrap">
                    <Button className="bg-secondary hover:bg-secondary/90 text-white">
                      <FileText className="h-4 w-4 mr-2" />
                      Submit Bid
                    </Button>
                    <Button variant="outline">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Complete Details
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

      {/* Tender Process */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Tender Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Understanding our transparent and fair tender process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 max-w-6xl mx-auto">
            {tenderProcess.map((process, index) => (
              <div key={index} className="text-center relative">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-base font-semibold text-primary mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
                {index < tenderProcess.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Awards */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-8">Recent Contract Awards</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentAwards.map((award) => (
              <Card key={award.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                      Awarded
                    </Badge>
                    <span className="text-sm text-gray-500 font-mono">{award.id}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{award.title}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Awarded To:</span>
                      <span className="font-medium">{award.awardedTo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Contract Value:</span>
                      <span className="font-medium text-secondary">{award.awardValue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Award Date:</span>
                      <span className="font-medium">{award.awardDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Completion Date:</span>
                      <span className="font-medium">{award.completionDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Guidelines and Support */}
      <div className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help with Tendering?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our procurement team is available to assist you with tender procedures, 
            documentation requirements, and submission guidelines
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-secondary hover:bg-secondary/90">
              Contact Procurement Team
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Download Tender Guidelines
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Vendor Registration
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ActiveTenders;