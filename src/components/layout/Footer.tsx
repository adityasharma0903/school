import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold">EduVen</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Developing thoughts for the future. We provide quality education that empowers students to achieve their dreams and build a better tomorrow.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 hover:text-secondary cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-secondary cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-secondary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/about" className="block text-primary-foreground/80 hover:text-secondary transition-colors">About Us</Link>
              <Link to="/curriculum" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Curriculum</Link>
              <Link to="/programs" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Programs</Link>
              <Link to="/faculty" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Faculty</Link>
              <Link to="/admissions" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Admissions</Link>
            </div>
          </div>

          {/* Academics */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Academics</h3>
            <div className="space-y-2">
              <Link to="/facilities" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Facilities</Link>
              <Link to="/events" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Events</Link>
              <Link to="/gallery" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Gallery</Link>
              <Link to="/fees" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Fee Structure</Link>
              <Link to="/contact" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary mt-0.5" />
                <p className="text-primary-foreground/80 text-sm">
                  123 Education Street<br />
                  Learning City, LC 12345
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary" />
                <p className="text-primary-foreground/80 text-sm">+1 (555) 123-4567</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary" />
                <p className="text-primary-foreground/80 text-sm">info@eduven.edu</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 text-sm">
              © 2024 EduVen School. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;