import React from 'react';
import Link from 'next/link';
import { Utensils, Mail, Phone, MapPin, Send, Share2, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-muted py-12 border-t border-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg text-white">
                <Utensils size={20} />
              </div>
              <span className="text-xl font-bold text-foreground">FeastBox</span>
            </Link>
            <p className="text-foreground/70 text-sm leading-relaxed">
              Providing healthy, delicious, and customized meal plans for busy individuals and families.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-white rounded-full text-primary shadow hover:bg-primary hover:text-white transition-colors">
                <Send size={18} />
              </Link>
              <Link href="#" className="p-2 bg-white rounded-full text-primary shadow hover:bg-primary hover:text-white transition-colors">
                <Share2 size={18} />
              </Link>
              <Link href="#" className="p-2 bg-white rounded-full text-primary shadow hover:bg-primary hover:text-white transition-colors">
                <Globe size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-foreground/70 hover:text-primary hover:tracking-wide transition-all">Home</Link></li>
              <li><Link href="/menu" className="text-foreground/70 hover:text-primary hover:tracking-wide transition-all">Weekly Menu</Link></li>
              <li><Link href="/plans" className="text-foreground/70 hover:text-primary hover:tracking-wide transition-all">Our Plans</Link></li>
              <li><Link href="/book" className="text-foreground/70 hover:text-primary hover:tracking-wide transition-all">Book Now</Link></li>
              <li><Link href="/admin" className="text-foreground/70 hover:text-primary hover:tracking-wide transition-all">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors">Refund Policy</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-primary" />
                <span className="text-foreground/70">support@feastbox.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-primary" />
                <span className="text-foreground/70">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={16} className="text-primary" />
                <span className="text-foreground/70">123 Food Street, Tasty Nagar, Bangalore</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-background text-center">
          <p className="text-foreground/50 text-xs">
            © {new Date().getFullYear()} FeastBox Meal Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
