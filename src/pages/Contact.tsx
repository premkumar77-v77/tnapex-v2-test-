import PageLayout from "@/components/Layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      title: "Office Address",
      description: "No. 2, Gandhi Irwin Road, Egmore, Chennai - 600008, Tamil Nadu, India",
      icon: MapPin,
    },
    {
      title: "Phone Number",
      description: "+91-44-28416346",
      icon: Phone,
    },
    {
      title: "Email Address",
      description: "info@tnapex.gov.in",
      icon: Mail,
    },
    {
      title: "Office Hours",
      description: "Monday - Friday: 9:00 AM - 5:30 PM, Saturday: 9:00 AM - 1:00 PM",
      icon: Clock,
    },
  ];

  return (
    <PageLayout>
      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info) => (
              <Card key={info.title} className="text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-secondary">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg text-primary">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {info.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="Enter your email address" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="Enter your phone number" />
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Enter message subject" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Enter your message here..." 
                    rows={6}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Visit Our Office
              </h2>
              <div className="bg-government-light p-6 rounded-lg">
                <div className="aspect-video bg-muted rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-12 w-12 mx-auto mb-2" />
                    <p>Interactive Map</p>
                    <p className="text-sm">Location: Chennai, Tamil Nadu</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-primary mb-2">How to Reach Us</h3>
                    <p className="text-sm text-muted-foreground">
                      Our office is conveniently located at Gandhi Irwin Road, Egmore, 
                      which is easily accessible by public transport and private vehicles.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">Nearby Landmarks</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Egmore Railway Station (1 km)</li>
                      <li>• Government Museum (500m)</li>
                      <li>• Chennai Central (2 km)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="py-16 bg-government-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Department Contacts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-transparent hover:border-secondary transition-colors">
              <CardHeader>
                <CardTitle className="text-lg text-primary">General Inquiries</CardTitle>
                <CardDescription>For general information and support</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-2"><strong>Email:</strong> info@tnapex.gov.in</p>
                <p className="text-sm"><strong>Phone:</strong> +91-44-28416346</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-transparent hover:border-secondary transition-colors">
              <CardHeader>
                <CardTitle className="text-lg text-primary">Schemes & Programs</CardTitle>
                <CardDescription>Information about ongoing schemes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-2"><strong>Email:</strong> schemes@tnapex.gov.in</p>
                <p className="text-sm"><strong>Phone:</strong> +91-44-28416347</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-transparent hover:border-secondary transition-colors">
              <CardHeader>
                <CardTitle className="text-lg text-primary">Export Promotion</CardTitle>
                <CardDescription>Export-related queries and support</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-2"><strong>Email:</strong> exports@tnapex.gov.in</p>
                <p className="text-sm"><strong>Phone:</strong> +91-44-28416348</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;