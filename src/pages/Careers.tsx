import React from 'react';
import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock, DollarSign, Users, GraduationCap, TrendingUp, Heart } from 'lucide-react';

const Careers = () => {
  const jobOpenings = [
    {
      id: 1,
      title: "Export Marketing Manager",
      department: "Export Operations",
      location: "Chennai",
      type: "Full-time",
      experience: "5-8 years",
      salary: "₹8-12 LPA",
      posted: "2 days ago",
      description: "Lead export marketing strategies for agricultural products and develop international market relationships.",
      requirements: [
        "MBA in Marketing/International Business",
        "Experience in agricultural exports",
        "Knowledge of international trade regulations",
        "Strong communication and negotiation skills"
      ],
      responsibilities: [
        "Develop and execute export marketing strategies",
        "Build relationships with international buyers",
        "Monitor market trends and opportunities",
        "Coordinate with logistics and quality teams"
      ]
    },
    {
      id: 2,
      title: "Quality Assurance Specialist",
      department: "Quality Control",
      location: "Coimbatore",
      type: "Full-time",
      experience: "3-5 years",
      salary: "₹5-8 LPA",
      posted: "1 week ago",
      description: "Ensure export quality standards and compliance with international food safety regulations.",
      requirements: [
        "B.Tech in Food Technology/Agriculture",
        "Knowledge of HACCP, ISO standards",
        "Experience in food quality testing",
        "Attention to detail and analytical skills"
      ],
      responsibilities: [
        "Conduct quality inspections and testing",
        "Ensure compliance with export standards",
        "Maintain quality documentation",
        "Train staff on quality procedures"
      ]
    },
    {
      id: 3,
      title: "Agricultural Extension Officer",
      department: "Farmer Relations",
      location: "Madurai",
      type: "Full-time",
      experience: "2-4 years",
      salary: "₹4-6 LPA",
      posted: "3 days ago",
      description: "Work directly with farmers to improve agricultural practices and export quality production.",
      requirements: [
        "B.Sc Agriculture/Horticulture",
        "Field experience with farmers",
        "Knowledge of modern farming techniques",
        "Local language proficiency"
      ],
      responsibilities: [
        "Provide technical guidance to farmers",
        "Organize training programs",
        "Monitor crop quality and yields",
        "Facilitate farmer-exporter linkages"
      ]
    },
    {
      id: 4,
      title: "IT Systems Analyst",
      department: "Information Technology",
      location: "Chennai",
      type: "Full-time",
      experience: "4-6 years",
      salary: "₹7-10 LPA",
      posted: "5 days ago",
      description: "Develop and maintain IT systems supporting agricultural export operations and data management.",
      requirements: [
        "B.E/B.Tech in Computer Science/IT",
        "Experience with ERP systems",
        "Knowledge of database management",
        "Understanding of export documentation systems"
      ],
      responsibilities: [
        "Maintain and upgrade IT infrastructure",
        "Develop custom software solutions",
        "Ensure data security and backup",
        "Provide technical support to users"
      ]
    }
  ];

  const internshipPrograms = [
    {
      title: "Agricultural Export Internship",
      duration: "6 months",
      stipend: "₹15,000/month",
      departments: ["Export Operations", "Quality Control", "Farmer Relations"],
      description: "Comprehensive internship program covering all aspects of agricultural export operations."
    },
    {
      title: "Digital Agriculture Initiative",
      duration: "3 months",
      stipend: "₹12,000/month",
      departments: ["IT", "Data Analytics", "Research"],
      description: "Focus on technology solutions for modern agricultural practices and export documentation."
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health Insurance",
      description: "Comprehensive medical coverage for employees and family members"
    },
    {
      icon: GraduationCap,
      title: "Learning & Development",
      description: "Continuous training programs and skill development opportunities"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Clear career progression paths and performance-based promotions"
    },
    {
      icon: DollarSign,
      title: "Competitive Salary",
      description: "Market-competitive compensation packages with regular reviews"
    }
  ];

  const departments = [
    { name: "Export Operations", openings: 5, description: "Core export business functions" },
    { name: "Quality Control", openings: 3, description: "Product quality and standards" },
    { name: "Farmer Relations", openings: 8, description: "Agricultural extension and support" },
    { name: "Information Technology", openings: 2, description: "IT systems and digital solutions" },
    { name: "Finance & Accounts", openings: 2, description: "Financial management and reporting" },
    { name: "Human Resources", openings: 1, description: "People management and development" }
  ];

  return (
    <PageLayout>
      {/* Why Join Us */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Why Choose TNAPEx?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join a dynamic organization that's transforming Tamil Nadu's agricultural landscape
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4">
                    <benefit.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Departments */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Departments</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore career opportunities across various departments and functions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-primary">{dept.name}</h3>
                    <Badge className="bg-secondary hover:bg-secondary">
                      {dept.openings} Open
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm">{dept.description}</p>
                  <Button variant="outline" size="sm" className="mt-4 w-full">
                    View Positions
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Current Job Openings */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Current Job Openings</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore exciting career opportunities with competitive packages and growth prospects
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-secondary">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-secondary border-secondary">
                      {job.department}
                    </Badge>
                    <span className="text-sm text-gray-500">{job.posted}</span>
                  </div>
                  <CardTitle className="text-xl text-primary">{job.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {job.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-secondary" />
                      <span className="text-sm">{job.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2 text-secondary" />
                      <span className="text-sm">{job.type}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="h-4 w-4 mr-2 text-secondary" />
                      <span className="text-sm">{job.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2 text-secondary" />
                      <span className="text-sm">{job.salary}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-primary mb-2">Key Requirements</h4>
                    <ul className="space-y-1">
                      {job.requirements.slice(0, 2).map((req, index) => (
                        <li key={index} className="text-sm text-gray-600">
                          • {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="bg-secondary hover:bg-secondary/90 text-white flex-1">
                      Apply Now
                    </Button>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Internship Programs */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Internship Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Start your career journey with our comprehensive internship programs
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {internshipPrograms.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{program.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {program.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2 text-secondary" />
                      <span className="text-sm">{program.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2 text-secondary" />
                      <span className="text-sm">{program.stipend}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-primary mb-2">Departments</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.departments.map((dept, deptIndex) => (
                        <Badge key={deptIndex} variant="outline" className="text-secondary border-secondary">
                          {dept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="bg-secondary hover:bg-secondary/90 text-white w-full">
                    Apply for Internship
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Application Process */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Application Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple and transparent recruitment process designed to find the best talent
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Apply Online", description: "Submit your application through our career portal" },
              { step: "2", title: "Initial Screening", description: "HR team reviews applications and shortlists candidates" },
              { step: "3", title: "Interview Process", description: "Technical and HR interviews with department heads" },
              { step: "4", title: "Final Selection", description: "Offer letter and onboarding for selected candidates" }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Career Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join TNAPEx and be part of an organization that's making a real difference in Tamil Nadu's agricultural sector
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-secondary hover:bg-secondary/90">
              Browse All Jobs
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Contact HR Team
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Careers;