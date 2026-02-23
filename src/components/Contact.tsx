import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-zinc-50 z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-6 py-2 mb-6">
            <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Get In Touch</span>
          </div>
          <h2 className="text-zinc-950 mb-6 text-4xl md:text-5xl">
            Schedule Your Visit
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-zinc-300"></div>
            <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
            <div className="w-12 h-px bg-zinc-300"></div>
          </div>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Ready to experience luxury dental care? Contact us today to schedule your appointment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-start gap-4 bg-white border border-zinc-200 p-8">
              <div className="w-12 h-12 border border-[#D4AF7A]/30 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-[#D4AF7A]" size={24} />
              </div>
              <div>
                <div className="text-zinc-950 mb-2 uppercase tracking-wide text-sm">Location</div>
                <div className="text-zinc-600">
                  123 Main Street
                  <br />
                  Dallas, TX 75201
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white border border-zinc-200 p-8">
              <div className="w-12 h-12 border border-[#D4AF7A]/30 flex items-center justify-center flex-shrink-0">
                <Phone className="text-[#D4AF7A]" size={24} />
              </div>
              <div>
                <div className="text-zinc-950 mb-2 uppercase tracking-wide text-sm">Phone</div>
                <div className="text-zinc-600">
                  (214) 555-0123
                  <br />
                  Call us for appointments
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white border border-zinc-200 p-8">
              <div className="w-12 h-12 border border-[#D4AF7A]/30 flex items-center justify-center flex-shrink-0">
                <Mail className="text-[#D4AF7A]" size={24} />
              </div>
              <div>
                <div className="text-zinc-950 mb-2 uppercase tracking-wide text-sm">Email</div>
                <div className="text-zinc-600">
                  info@thedentalmethod.com
                  <br />
                  We'll respond within 24 hours
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white border border-zinc-200 p-8">
              <div className="w-12 h-12 border border-[#D4AF7A]/30 flex items-center justify-center flex-shrink-0">
                <Clock className="text-[#D4AF7A]" size={24} />
              </div>
              <div>
                <div className="text-zinc-950 mb-2 uppercase tracking-wide text-sm">Hours</div>
                <div className="text-zinc-600 space-y-1">
                  <div>Mon - Fri: 8:00 AM - 6:00 PM</div>
                  <div>Saturday: 9:00 AM - 3:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white border border-zinc-200 p-10"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-zinc-950 mb-8 text-2xl">Send us a message</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-zinc-700 mb-2 uppercase tracking-wide text-xs">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-4 bg-zinc-50 border border-zinc-300 text-zinc-950 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-zinc-700 mb-2 uppercase tracking-wide text-xs">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-4 bg-zinc-50 border border-zinc-300 text-zinc-950 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-zinc-700 mb-2 uppercase tracking-wide text-xs">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-4 bg-zinc-50 border border-zinc-300 text-zinc-950 focus:outline-none focus:border-[#D4AF7A] transition-colors"
                  placeholder="(214) 555-0123"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-zinc-700 mb-2 uppercase tracking-wide text-xs">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-4 bg-zinc-50 border border-zinc-300 text-zinc-950 focus:outline-none focus:border-[#D4AF7A] transition-colors resize-none"
                  placeholder="Tell us about your dental needs..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-10 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}