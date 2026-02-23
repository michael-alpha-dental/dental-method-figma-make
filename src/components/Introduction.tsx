import { motion } from "motion/react";

export function Introduction() {
  return (
    <section className="py-32 bg-zinc-50 relative overflow-hidden">
      {/* Decorative border frame */}
      <div className="absolute inset-8 border border-[#D4AF7A]/20 pointer-events-none hidden lg:block"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <div className="mb-8">
          <h1 className="text-zinc-950 mb-6 uppercase tracking-wider text-4xl md:text-5xl">
            Timeless smiles. Thoughtfully delivered.
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#D4AF7A]"></div>
            <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
            <div className="w-12 h-px bg-[#D4AF7A]"></div>
          </div>
          <p className="text-[#D4AF7A] uppercase tracking-widest text-sm">
            Your Premier Dentist in Dallas, TX
          </p>
        </div>
        
        <div className="flex items-center justify-center mb-8">
          <motion.div 
            className="flex flex-col items-center gap-4"
            animate={{ 
              y: [0, -8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#D4AF7A] to-[#D4AF7A]"></div>
            <motion.div 
              className="w-2 h-2 bg-[#D4AF7A] rotate-45"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
            <div className="w-px h-16 bg-gradient-to-b from-[#D4AF7A] via-[#D4AF7A] to-transparent"></div>
          </motion.div>
        </div>
        
        <p className="text-zinc-700 leading-relaxed text-lg max-w-3xl mx-auto">
          At The Dental Method, we believe exceptional dental care starts with a personalized approach. Our Dallas practice combines cutting-edge technology with genuine compassion to deliver results that transform lives. Whether you're seeking routine preventive care or advanced cosmetic procedures, our experienced team is dedicated to helping you achieve optimal oral health in a comfortable, welcoming environment.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <button className="px-10 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider">
            Book Appointment
          </button>
          <a
            href="tel:2145550123"
            className="px-10 py-4 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors uppercase tracking-wider"
          >
            (214) 555-0123
          </a>
        </div>
      </div>
    </section>
  );
}