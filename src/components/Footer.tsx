import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import logo from "figma:asset/75fdedfccd797590d470e4cf569f46cd53e59b69.png";

export function Footer() {
  return (
    <footer className="relative bg-zinc-950 border-t border-zinc-800 pt-20 pb-10 z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo and About */}
          <div className="md:col-span-1">
            <img 
              src={logo} 
              alt="The Dental Method" 
              className="h-16 w-auto mb-6"
            />
            <p className="text-zinc-400 text-[18px] leading-relaxed">
              Dallas's premier dental practice, committed to exceptional care and beautiful smiles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Contact
                </a>
              </li>
              <li>
                <a href="/blog" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Blog
                </a>
              </li>
              <li>
                <a href="/careers" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="/services/cosmetic" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Cosmetic Dentistry
                </a>
              </li>
              <li>
                <a href="/services/preventive" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Preventive Care
                </a>
              </li>
              <li>
                <a href="/services/restorative" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Restorative Dentistry
                </a>
              </li>
              <li>
                <a href="/services/emergency" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Emergency Care
                </a>
              </li>
              <li>
                <a href="/services/implants" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Dental Implants
                </a>
              </li>
              <li>
                <a href="/services/orthodontics" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  Orthodontics
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="text-[#D4AF7A] flex-shrink-0 mt-0.5" size={16} />
                <span className="text-zinc-400 text-[18px]">
                  123 Main Street<br />Dallas, TX 75201
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="text-[#D4AF7A] flex-shrink-0" size={16} />
                <a href="tel:2145550123" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  (214) 555-0123
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="text-[#D4AF7A] flex-shrink-0" size={16} />
                <a href="mailto:info@thedentalmethod.com" className="text-zinc-400 hover:text-[#D4AF7A] transition-colors text-[18px]">
                  info@thedentalmethod.com
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-zinc-800">
              <div className="text-zinc-400 text-[18px] mb-1">Office Hours</div>
              <div className="text-zinc-500 text-sm space-y-1">
                <div>Mon - Fri: 8:00 AM - 6:00 PM</div>
                <div>Saturday: 9:00 AM - 3:00 PM</div>
                <div>Sunday: Closed</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-zinc-500 text-[18px] text-center md:text-left">
              © 2023 The Dental Method | Powered by Alpha Dental Solutions
            </div>
            <div className="flex gap-6">
              <a href="/privacy-policy" className="text-zinc-500 hover:text-[#D4AF7A] transition-colors text-[18px]">
                Privacy Policy
              </a>
              <a href="/accessibility" className="text-zinc-500 hover:text-[#D4AF7A] transition-colors text-[18px]">
                Accessibility Statement
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}