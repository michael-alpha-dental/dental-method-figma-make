import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown, Sparkles, Shield, Stethoscope, Award, Crown, Syringe, Smile, ClipboardCheck, Baby } from "lucide-react";
import logo from "figma:asset/75fdedfccd797590d470e4cf569f46cd53e59b69.png";

interface NavigationProps {
  onNavigate: (page: 'home' | 'about' | 'book-appointment' | 'service' | 'emergency-dental' | 'cosmetic-dentistry' | 'general-dentistry' | 'restorative-dentistry', serviceId?: string) => void;
  currentPage: 'home' | 'about' | 'book-appointment' | 'service' | 'emergency-dental' | 'cosmetic-dentistry' | 'general-dentistry' | 'restorative-dentistry';
}

export function Navigation({ onNavigate, currentPage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const services = [
    {
      category: "General Dentistry",
      color: "text-zinc-950",
      items: [
        { name: "Exams and X-Rays", icon: ClipboardCheck, serviceId: "exams-xrays" },
        { name: "Cleanings & Prevention", icon: Shield, serviceId: "cleanings-prevention" },
        { name: "Pediatric Dentistry", icon: Baby, serviceId: "pediatric-dentistry" },
        { name: "Emergency Dental Care", icon: Syringe, serviceId: "emergency-dental" }
      ]
    },
    {
      category: "Cosmetic Dentistry",
      color: "text-zinc-950",
      items: [
        { name: "Teeth Whitening", icon: Sparkles, serviceId: "teeth-whitening" },
        { name: "Veneers", icon: Award, serviceId: "veneers" },
        { name: "Bonding", icon: Smile, serviceId: "bonding" },
        { name: "Smile Makeover", icon: Smile, serviceId: "smile-makeover" }
      ]
    },
    {
      category: "Restorative Dentistry",
      color: "text-zinc-950",
      items: [
        { name: "Dental Implants", icon: Stethoscope, serviceId: "dental-implants" },
        { name: "Crowns & Bridges", icon: Crown, serviceId: "crowns-bridges" },
        { name: "Cosmetic Fillings", icon: Shield, serviceId: "cosmetic-fillings" }
      ]
    }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group">
          <img 
            src={logo} 
            alt="The Dental Method" 
            className="h-14 w-auto transition-transform group-hover:scale-105"
          />
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate('home')} className="text-zinc-300 hover:text-[#D4AF7A] transition-colors text-[18px] font-medium">
            Home
          </button>
          
          {/* Services Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-zinc-300 hover:text-[#D4AF7A] transition-colors text-[18px] font-medium">
              Services
              <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Mega Menu Dropdown */}
            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[850px] bg-gradient-to-br from-zinc-50 to-white rounded-none shadow-2xl border-2 border-[#D4AF7A]/20 overflow-hidden">
                {/* Top decorative border */}
                <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF7A] to-transparent"></div>
                
                <div className="p-12 relative">
                  {/* Corner decorations */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-[#D4AF7A]/30"></div>
                  <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-[#D4AF7A]/30"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-[#D4AF7A]/30"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-[#D4AF7A]/30"></div>
                  
                  <div className="grid grid-cols-3 gap-12">
                    {services.map((category, categoryIndex) => (
                      <div key={categoryIndex}>
                        <div className="mb-6">
                          <h3 className="text-zinc-950 text-xl font-serif mb-2">
                            {category.category}
                          </h3>
                          {/* Decorative line under category */}
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-px bg-[#D4AF7A]"></div>
                            <div className="w-1 h-1 bg-[#D4AF7A] rotate-45"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {category.items.map((item, itemIndex) => {
                            const Icon = item.icon;
                            return (
                              <button
                                key={itemIndex}
                                onClick={() => {
                                  setServicesOpen(false);
                                  // Special handling for emergency dental - it has its own landing page
                                  if (item.serviceId === 'emergency-dental') {
                                    onNavigate('emergency-dental');
                                  } else {
                                    onNavigate('service', item.serviceId);
                                  }
                                }}
                                className="flex items-center gap-3 p-3 rounded-sm hover:bg-white border border-transparent hover:border-[#D4AF7A]/20 hover:shadow-md transition-all duration-300 group w-full text-left"
                              >
                                <div className="w-10 h-10 bg-white border border-zinc-200 flex items-center justify-center group-hover:bg-[#D4AF7A] group-hover:border-[#D4AF7A] transition-all duration-300 flex-shrink-0">
                                  <Icon size={18} className="text-zinc-600 group-hover:text-zinc-950 transition-colors" />
                                </div>
                                <span className="text-zinc-700 group-hover:text-zinc-950 transition-colors text-[15px] font-medium">
                                  {item.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Bottom decorative border */}
                <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF7A] to-transparent"></div>
              </div>
            )}
          </div>

          <button onClick={() => onNavigate('about')} className="text-zinc-300 hover:text-[#D4AF7A] transition-colors text-[18px] font-medium">
            About
          </button>
          <a href="#membership" className="text-zinc-300 hover:text-[#D4AF7A] transition-colors text-[18px] font-medium">
            Membership
          </a>
          <button 
            onClick={() => onNavigate('book-appointment')}
            className="px-6 py-3 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider text-sm font-semibold"
          >
            Book Appointment
          </button>
          <a
            href="tel:2145550123"
            className="flex items-center gap-2 px-6 py-3 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors uppercase tracking-wider text-sm font-semibold"
          >
            <Phone size={18} />
            (214) 555-0123
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden py-6 px-6 flex flex-col gap-4 border-t border-zinc-800">
          <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="text-zinc-300 hover:text-[#D4AF7A] transition-colors py-2 text-[18px] font-medium text-left">
            Home
          </button>
          <a href="#services" className="text-zinc-300 hover:text-[#D4AF7A] transition-colors py-2 text-[18px] font-medium">
            Services
          </a>
          <button onClick={() => { onNavigate('about'); setIsOpen(false); }} className="text-zinc-300 hover:text-[#D4AF7A] transition-colors py-2 text-[18px] font-medium text-left">
            About
          </button>
          <a href="#membership" className="text-zinc-300 hover:text-[#D4AF7A] transition-colors py-2 text-[18px] font-medium">
            Membership
          </a>
          <button 
            onClick={() => { onNavigate('book-appointment'); setIsOpen(false); }}
            className="px-6 py-3 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider text-sm mt-2 font-semibold"
          >
            Book Appointment
          </button>
          <a
            href="tel:2145550123"
            className="flex items-center gap-2 text-zinc-300 hover:text-[#D4AF7A] transition-colors py-2 text-[18px] font-medium justify-center"
          >
            <Phone size={18} />
            (214) 555-0123
          </a>
        </div>
      )}
    </nav>
  );
}