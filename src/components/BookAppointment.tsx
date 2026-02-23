import { Calendar, Clock, User, Mail, Phone, MessageSquare, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { MembershipPlans } from "./MembershipPlans";

export function BookAppointment() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    patientType: "new",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    alternateDate: "",
    alternateTime: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Schedule Your Visit</span>
            </div>
            <h1 className="text-white text-5xl md:text-6xl mb-6">
              Book Your Appointment
            </h1>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
              <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
            </div>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Experience luxury dental care in Dallas. Fill out the form below and our team will contact you within 24 hours to confirm your appointment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content - Light Background */}
      <section className="py-20 bg-zinc-50 relative overflow-hidden">
        {/* Decorative connecting circles */}
        <svg className="absolute top-20 left-1/4 w-96 h-96 opacity-20 pointer-events-none" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="180" fill="none" stroke="#D4AF7A" strokeWidth="1" />
        </svg>
        <svg className="absolute top-1/3 right-1/4 w-64 h-64 opacity-15 pointer-events-none" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="180" fill="none" stroke="#D4AF7A" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-1/4 left-1/3 w-80 h-80 opacity-10 pointer-events-none" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="180" fill="none" stroke="#D4AF7A" strokeWidth="1" />
        </svg>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form Section */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative bg-white border border-zinc-200 p-8 md:p-12 shadow-lg">
                {/* Decorative corner brackets */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-[#D4AF7A]/40"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-[#D4AF7A]/40"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-[#D4AF7A]/40"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-[#D4AF7A]/40"></div>

                <h2 className="text-zinc-950 text-3xl mb-8">Appointment Request Form</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Patient Type */}
                  <div>
                    <label className="text-zinc-700 mb-3 block">I am a *</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="relative cursor-pointer">
                        <input
                          type="radio"
                          name="patientType"
                          value="new"
                          checked={formData.patientType === "new"}
                          onChange={handleChange}
                          className="peer sr-only"
                        />
                        <div className="border-2 border-zinc-300 bg-zinc-50 p-4 text-center peer-checked:border-[#D4AF7A] peer-checked:bg-[#D4AF7A]/10 transition-all">
                          <span className="text-zinc-700 peer-checked:text-[#D4AF7A] font-medium">New Patient</span>
                        </div>
                      </label>
                      <label className="relative cursor-pointer">
                        <input
                          type="radio"
                          name="patientType"
                          value="existing"
                          checked={formData.patientType === "existing"}
                          onChange={handleChange}
                          className="peer sr-only"
                        />
                        <div className="border-2 border-zinc-300 bg-zinc-50 p-4 text-center peer-checked:border-[#D4AF7A] peer-checked:bg-[#D4AF7A]/10 transition-all">
                          <span className="text-zinc-700 peer-checked:text-[#D4AF7A] font-medium">Existing Patient</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Name Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-zinc-700 mb-3 block">First Name *</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                          placeholder="John"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-zinc-700 mb-3 block">Last Name *</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-zinc-700 mb-3 block">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                          placeholder="john.doe@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-zinc-700 mb-3 block">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                          placeholder="(214) 555-0123"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service Type */}
                  <div>
                    <label className="text-zinc-700 mb-3 block">Reason for Visit *</label>
                    <div className="relative">
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        required
                        className="w-full bg-white border-2 border-zinc-300 text-zinc-950 px-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select a service...</option>
                        <option value="cleaning">Routine Cleaning & Check-up</option>
                        <option value="cosmetic">Cosmetic Consultation</option>
                        <option value="emergency">Emergency Care</option>
                        <option value="whitening">Teeth Whitening</option>
                        <option value="veneers">Veneers</option>
                        <option value="implants">Dental Implants</option>
                        <option value="orthodontics">Orthodontics</option>
                        <option value="other">Other</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF7A] pointer-events-none" size={20} />
                    </div>
                  </div>

                  {/* Preferred Date & Time */}
                  <div>
                    <label className="text-zinc-700 mb-3 block">Preferred Date & Time *</label>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          required
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <select
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          required
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors appearance-none cursor-pointer"
                        >
                          <option value="">Select time...</option>
                          <option value="8:00 AM">8:00 AM</option>
                          <option value="9:00 AM">9:00 AM</option>
                          <option value="10:00 AM">10:00 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="12:00 PM">12:00 PM</option>
                          <option value="1:00 PM">1:00 PM</option>
                          <option value="2:00 PM">2:00 PM</option>
                          <option value="3:00 PM">3:00 PM</option>
                          <option value="4:00 PM">4:00 PM</option>
                          <option value="5:00 PM">5:00 PM</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF7A] pointer-events-none" size={20} />
                      </div>
                    </div>
                  </div>

                  {/* Alternate Date & Time */}
                  <div>
                    <label className="text-zinc-700 mb-3 block">Alternate Date & Time (Optional)</label>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <input
                          type="date"
                          name="alternateDate"
                          value={formData.alternateDate}
                          onChange={handleChange}
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
                        <select
                          name="alternateTime"
                          value={formData.alternateTime}
                          onChange={handleChange}
                          className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors appearance-none cursor-pointer"
                        >
                          <option value="">Select time...</option>
                          <option value="8:00 AM">8:00 AM</option>
                          <option value="9:00 AM">9:00 AM</option>
                          <option value="10:00 AM">10:00 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="12:00 PM">12:00 PM</option>
                          <option value="1:00 PM">1:00 PM</option>
                          <option value="2:00 PM">2:00 PM</option>
                          <option value="3:00 PM">3:00 PM</option>
                          <option value="4:00 PM">4:00 PM</option>
                          <option value="5:00 PM">5:00 PM</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF7A] pointer-events-none" size={20} />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-zinc-700 mb-3 block">Additional Comments or Questions (Optional)</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-6 text-[#D4AF7A]" size={20} />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors resize-none"
                        placeholder="Please let us know if you have any special requests or concerns..."
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full bg-[#D4AF7A] text-zinc-950 py-5 px-8 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider font-semibold text-sm"
                    >
                      Request Appointment
                    </button>
                    <p className="text-zinc-600 text-sm mt-4 text-center">
                      * Required fields. We'll contact you within 24 hours to confirm your appointment.
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Sidebar Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Office Hours */}
              <div className="bg-zinc-900 border border-zinc-800 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="text-[#D4AF7A]" size={24} />
                  <h3 className="text-white text-2xl">Office Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-zinc-300">
                    <span>Monday - Friday</span>
                    <span className="text-white">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="w-full h-px bg-zinc-800"></div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Saturday</span>
                    <span className="text-white">9:00 AM - 3:00 PM</span>
                  </div>
                  <div className="w-full h-px bg-zinc-800"></div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Sunday</span>
                    <span className="text-zinc-500">Closed</span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-zinc-900 border border-zinc-800 p-8">
                <h3 className="text-white text-2xl mb-6">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="text-zinc-400 text-sm mb-1">Phone</div>
                      <a href="tel:2145550123" className="text-white hover:text-[#D4AF7A] transition-colors">
                        (214) 555-0123
                      </a>
                    </div>
                  </div>
                  <div className="w-full h-px bg-zinc-800"></div>
                  <div className="flex items-start gap-3">
                    <Mail className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="text-zinc-400 text-sm mb-1">Email</div>
                      <a href="mailto:info@thedentalmethod.com" className="text-white hover:text-[#D4AF7A] transition-colors break-all">
                        info@thedentalmethod.com
                      </a>
                    </div>
                  </div>
                  <div className="w-full h-px bg-zinc-800"></div>
                  <div className="flex items-start gap-3">
                    <svg className="text-[#D4AF7A] flex-shrink-0 mt-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <div>
                      <div className="text-zinc-400 text-sm mb-1">Address</div>
                      <address className="text-white not-italic">
                        123 Main Street<br />
                        Dallas, TX 75201
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              {/* What to Expect */}
              <div className="bg-[#D4AF7A]/5 border border-[#D4AF7A]/20 p-8">
                <h3 className="text-[#D4AF7A] text-2xl mb-6">What to Expect</h3>
                <ul className="space-y-4 text-zinc-700">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#D4AF7A] rotate-45 flex-shrink-0 mt-2"></div>
                    <span>We'll confirm your appointment within 24 hours</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#D4AF7A] rotate-45 flex-shrink-0 mt-2"></div>
                    <span>Arrive 15 minutes early for paperwork</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#D4AF7A] rotate-45 flex-shrink-0 mt-2"></div>
                    <span>Bring your insurance card and ID</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#D4AF7A] rotate-45 flex-shrink-0 mt-2"></div>
                    <span>Most appointments are 45-60 minutes</span>
                  </li>
                </ul>
              </div>

              {/* Emergency Notice */}
              <div className="bg-zinc-900 border-2 border-[#D4AF7A]/30 p-8">
                <h3 className="text-[#D4AF7A] text-xl mb-4">Need Immediate Care?</h3>
                <p className="text-zinc-300 mb-6">
                  For dental emergencies, please call us directly. We offer same-day appointments for urgent cases.
                </p>
                <a
                  href="tel:2145550123"
                  className="flex items-center justify-center gap-2 w-full bg-[#D4AF7A] text-zinc-950 py-4 px-6 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider text-sm font-semibold"
                >
                  <Phone size={18} />
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <MembershipPlans />
    </div>
  );
}