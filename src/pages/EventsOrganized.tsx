import React from 'react';
import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Award, Target, TrendingUp, Globe, Handshake } from 'lucide-react';

const EventsOrganized = () => {
  const pastEvents = [
    {
      id: 1,
      title: "Tamil Nadu Agricultural Export Summit 2024",
      date: "March 15-17, 2024",
      location: "Chennai Trade Centre",
      participants: "500+ Exporters",
      category: "Summit",
      status: "Completed",
      highlights: [
        "Export contracts worth ₹2,500 crores signed",
        "50+ international buyers participated",
        "Launch of new export schemes"
      ],
      description: "A comprehensive summit bringing together agricultural exporters, international buyers, and government officials to discuss export opportunities and challenges."
    },
    {
      id: 2,
      title: "Organic Produce Export Fair",
      date: "January 20-22, 2024",
      location: "Coimbatore Exhibition Centre",
      participants: "300+ Farmers",
      category: "Fair",
      status: "Completed",
      highlights: [
        "100+ organic farmers showcased products",
        "Export deals worth ₹800 crores finalized",
        "Certification workshops conducted"
      ],
      description: "Dedicated fair for organic agricultural produce with focus on export quality standards and international market requirements."
    },
    {
      id: 3,
      title: "Spices Export Conclave",
      date: "November 10-12, 2023",
      location: "Madurai Convention Centre",
      participants: "400+ Traders",
      category: "Conclave",
      status: "Completed",
      highlights: [
        "Quality enhancement initiatives launched",
        "Direct export partnerships established",
        "Technology adoption programs introduced"
      ],
      description: "Focused event on spice exports with emphasis on quality improvement, packaging innovations, and direct farmer-exporter linkages."
    }
  ];

  const upcomingEvents = [
    {
      id: 4,
      title: "Horticultural Export Conference 2025",
      date: "April 5-7, 2025",
      location: "Salem Agricultural Complex",
      participants: "Expected 600+",
      category: "Conference",
      status: "Planning",
      highlights: [
        "Focus on fruit and vegetable exports",
        "Cold chain infrastructure discussions",
        "International buyer meetings"
      ],
      description: "Major conference addressing challenges and opportunities in horticultural exports with emphasis on post-harvest management."
    }
  ];

  const eventStats = [
    { label: "Total Events Organized", value: "25+", icon: Calendar },
    { label: "Participating Exporters", value: "2,500+", icon: Users },
    { label: "Export Value Generated", value: "₹5,000+ Cr", icon: TrendingUp },
    { label: "International Buyers", value: "200+", icon: Globe }
  ];

  const eventCategories = [
    { name: "Export Summits", count: 8, color: "bg-primary" },
    { name: "Trade Fairs", count: 10, color: "bg-secondary" },
    { name: "Buyer Meets", count: 12, color: "bg-primary/80" },
    { name: "Training Programs", count: 15, color: "bg-secondary/80" }
  ];

  return (
    <PageLayout>
      {/* Event Statistics */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Impact</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Measurable outcomes from our organized events and initiatives
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {eventStats.map((stat, index) => (
              <Card key={index} className="text-center border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4">
                    <stat.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Event Categories */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Event Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Diverse range of events catering to different aspects of agricultural exports
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${category.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                    <Handshake className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{category.name}</h3>
                  <Badge variant="outline" className="text-secondary border-secondary">
                    {category.count} Events
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Past Events */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Recently Organized Events</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Successful events that have contributed to Tamil Nadu's agricultural export growth
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pastEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-secondary">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      {event.status}
                    </Badge>
                    <Badge variant="outline" className="text-secondary border-secondary">
                      {event.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-primary">{event.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-secondary" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-secondary" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="h-4 w-4 mr-2 text-secondary" />
                      {event.participants}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-primary mb-2 flex items-center">
                      <Award className="h-4 w-4 mr-2" />
                      Key Highlights
                    </h4>
                    <ul className="space-y-1">
                      {event.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <Target className="h-3 w-3 mr-2 mt-1 text-secondary flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Upcoming Events</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Future events in planning and development stage
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                      {event.status}
                    </Badge>
                    <Badge variant="outline" className="text-secondary border-secondary">
                      {event.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-primary">{event.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-secondary" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-secondary" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="h-4 w-4 mr-2 text-secondary" />
                      {event.participants}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-primary mb-2 flex items-center">
                      <Award className="h-4 w-4 mr-2" />
                      Expected Outcomes
                    </h4>
                    <ul className="space-y-1">
                      {event.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <Target className="h-3 w-3 mr-2 mt-1 text-secondary flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button className="bg-secondary hover:bg-secondary/90 text-white">
                    Get Updates
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Participate in Our Events?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our upcoming events and be part of Tamil Nadu's agricultural export revolution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-secondary hover:bg-secondary/90">
              Register for Events
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Contact Event Team
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default EventsOrganized;