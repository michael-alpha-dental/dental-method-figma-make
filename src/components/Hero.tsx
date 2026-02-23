import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import fullWidthImage from "figma:asset/082b7d2959c81a1ab823af40fd9e1e3e91b08a91.png";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-zinc-950">
      <div className="absolute inset-0 z-0">
        <img
          src={fullWidthImage}
          alt="The Dental Method Team"
          className="w-full h-full object-cover opacity-55"
          style={{ objectPosition: '-35% bottom' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            className="inline-block px-6 py-3 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Now Welcoming New Patients</span>
          </motion.div>
          
          <motion.h1 
            className="text-white mb-8 text-5xl md:text-7xl leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            General & Cosmetic
            <br />
            <span className="text-[#D4AF7A] italic">Dentistry in Dallas</span>
          </motion.h1>

          <motion.p 
            className="text-zinc-200 mb-12 max-w-2xl text-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Experience exceptional dental care in the heart of Dallas, TX. Our state-of-the-art facility combines cutting-edge technology with personalized attention to deliver the smile you've always wanted.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors flex items-center justify-center gap-2 group uppercase tracking-wider">
              Book Appointment
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <a
              href="tel:2145550123"
              className="px-10 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors flex items-center justify-center uppercase tracking-wider"
            >
              (214) 555-0123
            </a>
          </motion.div>

          <motion.div 
            className="grid grid-cols-3 gap-8 pt-8 border-t border-zinc-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <div className="border-l-2 border-[#D4AF7A] pl-6">
              <div className="text-white text-3xl mb-2">15+</div>
              <div className="text-zinc-400 text-sm uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="border-l-2 border-[#D4AF7A] pl-6">
              <div className="text-white text-3xl mb-2">10K+</div>
              <div className="text-zinc-400 text-sm uppercase tracking-wider">Happy Patients</div>
            </div>
            <div className="border-l-2 border-[#D4AF7A] pl-6">
              <div className="text-white text-3xl mb-2">98%</div>
              <div className="text-zinc-400 text-sm uppercase tracking-wider">Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}