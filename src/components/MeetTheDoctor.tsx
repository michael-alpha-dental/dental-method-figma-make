import { GraduationCap, Award, Heart } from "lucide-react";
import { motion } from "framer-motion";
import doctorImage from "figma:asset/7d766acb5ead3e96960a00b00e05371c21b223d3.png";

export function MeetTheDoctor() {
  return (
    <section className="py-32 bg-zinc-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            {/* Decorative circular arc - homage to current site */}
            <div className="absolute -inset-8 md:-inset-12 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Large circular arc */}
                <path
                  d="M 350 250 A 200 200 0 0 1 200 450"
                  stroke="url(#goldGradient)"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.6"
                />
                {/* Medium circular arc */}
                <path
                  d="M 360 250 A 210 210 0 0 1 200 460"
                  stroke="#D4AF7A"
                  strokeWidth="0.5"
                  fill="none"
                  opacity="0.3"
                />
                {/* Small accent circle */}
                <circle cx="350" cy="250" r="3" fill="#D4AF7A" opacity="0.8" />
                <circle cx="200" cy="450" r="3" fill="#D4AF7A" opacity="0.8" />
                
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF7A" />
                    <stop offset="100%" stopColor="#E5C89A" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <div className="aspect-[3/4] rounded-sm overflow-hidden border border-zinc-200 relative">
              <img
                src={doctorImage}
                alt="Dr. Daniel Stegall"
                className="w-full h-full object-cover object-[80%_top]"
              />
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block px-6 py-2 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Meet The Doctor</span>
            </div>
            <h2 className="text-zinc-950 mb-6 text-4xl md:text-5xl">
              Dr. Daniel Stegall, DDS
            </h2>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-zinc-300"></div>
              <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-12 h-px bg-zinc-300"></div>
            </div>
            
            <p className="text-zinc-600 mb-6 leading-relaxed">
              With over 15 years of experience in cosmetic and restorative dentistry, Dr. Stegall is committed to providing exceptional care tailored to each patient's unique needs. His dedication to continuing education and advanced training ensures you receive the most current, effective treatments available.
            </p>
            
            <p className="text-zinc-600 mb-8 leading-relaxed">
              Dr. Stegall believes in building lasting relationships with his patients based on trust, transparency, and outstanding results. His gentle approach and attention to detail have earned him the loyalty of countless Dallas families.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-2 border border-[#D4AF7A]/30 px-5 py-3">
                <GraduationCap className="text-[#D4AF7A]" size={20} />
                <span className="text-zinc-700 text-sm">UT Health Science Center</span>
              </div>
              <div className="flex items-center gap-2 border border-[#D4AF7A]/30 px-5 py-3">
                <Award className="text-[#D4AF7A]" size={20} />
                <span className="text-zinc-700 text-sm">15+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 border border-[#D4AF7A]/30 px-5 py-3">
                <Heart className="text-[#D4AF7A]" size={20} />
                <span className="text-zinc-700 text-sm">Patient-Focused Care</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider">
                Book Appointment
              </button>
              <a
                href="tel:2145550123"
                className="px-10 py-4 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors uppercase tracking-wider text-center"
              >
                (214) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}