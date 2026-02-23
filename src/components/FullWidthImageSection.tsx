import { motion } from "motion/react";
import fullWidthImage from "figma:asset/082b7d2959c81a1ab823af40fd9e1e3e91b08a91.png";

export function FullWidthImageSection() {
  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] w-full overflow-hidden sticky top-0 z-0">
      {/* Full-width background image */}
      <div className="absolute inset-0">
        <img
          src={fullWidthImage}
          alt="Luxury dental office interior"
          className="w-full h-full object-cover"
        />
        {/* Sophisticated gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/60 via-zinc-950/40 to-zinc-950/60"></div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-12 left-12 w-24 h-24 border-l-2 border-t-2 border-[#D4AF7A]/40"></div>
      <div className="absolute bottom-12 right-12 w-24 h-24 border-r-2 border-b-2 border-[#D4AF7A]/40"></div>

      {/* Content overlay */}
      <div className="relative h-full flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Decorative line above */}
            <div className="flex items-center justify-center gap-6">
              <div className="w-20 h-px bg-[#D4AF7A]"></div>
              <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-20 h-px bg-[#D4AF7A]"></div>
            </div>

            <h2 className="text-white text-5xl md:text-7xl leading-tight">
              Where Art Meets
              <br />
              <span className="text-[#D4AF7A] italic">Science</span>
            </h2>

            <p className="text-white/90 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
              Experience the perfect blend of advanced dental technology and personalized luxury care in the heart of Dallas.
            </p>

            {/* Decorative line below */}
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="w-20 h-px bg-[#D4AF7A]"></div>
              <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-20 h-px bg-[#D4AF7A]"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 1, 
          repeat: Infinity, 
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#D4AF7A] to-transparent"></div>
      </motion.div>
    </section>
  );
}