import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, ExternalLink, Bell } from "lucide-react";

const UpcomingEvents = () => {
  const upcomingEvents = [
    {
      title: "Tamil Nadu Food Processing Summit 2024",
      date: "March 15-16, 2024",
      time: "9:00 AM - 5:00 PM",
      venue: "Chennai Trade Centre, Chennai",
      description: "Annual summit bringing together food processing industry leaders, exporters, and government officials to discuss latest trends and opportunities.",
      category: "Summit",
      status: "Registration Open",
      attendees: "500+ Expected",
      highlights: ["Industry Leaders Panel", "Technology Exhibition", "Business Networking", "Policy Announcements"],
    },
    {
      title: "Agro Export Facilitation Workshop",
      date: "March 22, 2024",
      time: "10:00 AM - 4:00 PM",
      venue: "TNAPEx Head Office, Chennai",
      description: "Hands-on workshop for farmers and exporters on export documentation, quality standards, and international market access.",
      category: "Workshop",
      status: "Registration Open",
      attendees: "100+ Expected",
      highlights: ["Export Documentation", "Quality Certification", "Market Access", "One-on-One Consultation"],
    },
    {
      title: "Cluster Development Progress Review",
      date: "April 5, 2024",
      time: "11:00 AM - 3:00 PM",
      venue: "Salem Regional Office",
      description: "Quarterly review meeting with cluster coordinators and stakeholders to assess progress and plan future activities.",
      category: "Review Meeting",
      status: "Invitation Only",
      attendees: "50+ Participants",
      highlights: ["Progress Assessment", "Success Stories", "Challenges Discussion", "Action Planning"],
    },
    {
      title: "International Food Processing Expo",
      date: "April 18-20, 2024",
      time: "9:00 AM - 6:00 PM",
      venue: "CODISSIA Trade Fair Complex, Coimbatore",
      description: "Three-day international expo showcasing latest food processing technologies, equipment, and business opportunities.",
      category: "Exhibition",
      status: "Registration Open",
      attendees: "1000+ Expected",
      highlights: ["Technology Showcase", "International Buyers", "B2B Meetings", "Investment Opportunities"],
    },
    {
      title: "Farmer Producer Organization Conference",
      date: "May 10, 2024",
      time: "9:30 AM - 5:00 PM",
      venue: "Madurai Convention Centre, Madurai",
      description: "State-level conference for FPO leaders to share experiences, learn best practices, and network with peers.",
      category: "Conference",
      status: "Registration Open",
      attendees: "300+ Expected",
      highlights: ["Best Practices Sharing", "Success Stories", "Capacity Building", "Market Linkages"],
    },
    {
      title: "Export Documentation Training",
      date: "May 25, 2024",
      time: "10:00 AM - 4:00 PM",
      venue: "Trichy Regional Office",
      description: "Comprehensive training program on export documentation, compliance requirements, and digital platforms.",
      category: "Training",
      status: "Registration Open",
      attendees: "75+ Expected",
      highlights: ["Documentation Process", "Compliance Requirements", "Digital Platforms", "Practical Sessions"],
    },
  ];

  const eventCategories = [
    { name: "All Events", count: upcomingEvents.length, color: "bg-primary" },
    { name: "Summits", count: upcomingEvents.filter(e => e.category === "Summit").length, color: "bg-secondary" },
    { name: "Workshops", count: upcomingEvents.filter(e => e.category === "Workshop").length, color: "bg-primary" },
    { name: "Conferences", count: upcomingEvents.filter(e => e.category === "Conference").length, color: "bg-secondary" },
    { name: "Exhibitions", count: upcomingEvents.filter(e => e.category === "Exhibition").length, color: "bg-primary" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Registration Open":
        return "bg-secondary text-secondary-foreground";
      case "Invitation Only":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Calendar className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-3xl font-bold mb-6">
            Upcoming Events & Programs
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Join us at our upcoming events designed to promote knowledge sharing, 
            networking, and growth in Tamil Nadu's food processing and agricultural sectors.
          </p>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Event Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
            {eventCategories.map((category, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-secondary">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Bell className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{category.name}</h3>
                  <p className="text-2xl font-bold text-secondary">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events List */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Scheduled Events
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="outline" className="text-primary border-primary">
                      {event.category}
                    </Badge>
                    <Badge className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-primary">{event.title}</CardTitle>
                  <CardDescription className="text-base">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2 text-secondary" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2 text-secondary" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2 text-secondary" />
                      {event.venue}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2 text-secondary" />
                      {event.attendees}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-semibold text-primary mb-2">Event Highlights:</p>
                    <ul className="grid grid-cols-2 gap-1">
                      {event.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-2"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Register Now
                    </Button>
                    <Button size="sm" variant="outline">
                      More Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Statistics */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Event Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">25+</div>
                <p className="text-lg font-semibold">Annual Events</p>
                <p className="text-sm text-muted-foreground">Organized Each Year</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">10,000+</div>
                <p className="text-lg font-semibold">Participants</p>
                <p className="text-sm text-muted-foreground">Annual Attendance</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">15+</div>
                <p className="text-lg font-semibold">Venues</p>
                <p className="text-sm text-muted-foreground">Across Tamil Nadu</p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground text-primary text-center">
              <CardContent className="p-6">
                <ExternalLink className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <div className="text-3xl font-bold text-secondary mb-2">500+</div>
                <p className="text-lg font-semibold">Business Connections</p>
                <p className="text-sm text-muted-foreground">Facilitated</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Stay Updated with Our Events
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't miss out on valuable networking and learning opportunities. 
            Subscribe to our event notifications and stay informed about upcoming programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Subscribe to Updates
            </Button>
            <Button size="lg" variant="outline">
              View Event Calendar
            </Button>
            <Button size="lg" variant="outline">
              Contact Event Team
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default UpcomingEvents;