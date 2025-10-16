import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-secondary-foreground font-bold">TN</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">TNAPEx</h3>
                <p className="text-sm opacity-90">Food Processing & Agri Export</p>
              </div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              Tamil Nadu Food Processing and Agri Export Promotion Corporation - 
              Promoting agricultural exports and food processing development in Tamil Nadu.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1 text-secondary" />
                <div className="text-sm">
                  <p>TNAPEx Office</p>
                  <p className="opacity-90">
                    No. 2, Gandhi Irwin Road,<br />
                    Egmore, Chennai - 600008,<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-secondary" />
                <span className="text-sm">+91-44-28416346</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-secondary" />
                <span className="text-sm">info@tnapex.gov.in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="opacity-90 hover:opacity-100 hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="/objectives" className="opacity-90 hover:opacity-100 hover:text-secondary transition-colors">Objectives</a></li>
              <li><a href="/careers" className="opacity-90 hover:opacity-100 hover:text-secondary transition-colors">Careers</a></li>
              <li><a href="/tenders/eoi" className="opacity-90 hover:opacity-100 hover:text-secondary transition-colors">Tenders</a></li>
              <li><a href="/contact" className="opacity-90 hover:opacity-100 hover:text-secondary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Office Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Office Hours</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-secondary" />
                <div className="text-sm">
                  <p>Monday - Friday</p>
                  <p className="opacity-90">9:00 AM - 5:30 PM</p>
                </div>
              </div>
              <div className="text-sm opacity-90">
                <p>Saturday: 9:00 AM - 1:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-90">
              © 2025 Tamil Nadu Food Processing and Agri Export Promotion Corporation (TNAPEx). All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="/privacy" className="text-sm opacity-90 hover:opacity-100 hover:text-secondary transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-sm opacity-90 hover:opacity-100 hover:text-secondary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;