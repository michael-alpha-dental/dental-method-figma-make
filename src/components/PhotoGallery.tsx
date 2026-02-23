import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from "framer-motion";
import galleryImage1 from "figma:asset/e23c5a2f5f3b31229d841ced19a229e957e6c240.png";
import galleryImage2 from "figma:asset/7d766acb5ead3e96960a00b00e05371c21b223d3.png";
import galleryImage3 from "figma:asset/0034579750d384226bf409d86a65e2edc8a0db0c.png";

export function PhotoGallery() {
  const images = [
    {
      url: galleryImage1,
      alt: "The Dental Method team with patient"
    },
    {
      url: galleryImage2,
      alt: "Dr. Mitchell at The Dental Method"
    },
    {
      url: galleryImage3,
      alt: "Welcoming reception area"
    }
  ];

  return (
    <section className="relative py-32 bg-zinc-50 z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-zinc-950 mb-6 text-5xl md:text-6xl">
            Experience The Dental Method
          </h2>
          <p className="text-zinc-600 text-xl max-w-3xl mx-auto leading-relaxed">
            A modern, state-of-the-art facility designed for your comfort and care.
          </p>
        </motion.div>

        {/* Elegant Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Large Featured Image - Spans 2 columns */}
          <motion.div 
            className="md:col-span-2 relative group overflow-hidden"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-[16/10] relative overflow-hidden border-2 border-[#D4AF7A]/20">
              <ImageWithFallback
                src={images[0].url}
                alt={images[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </motion.div>

          {/* Tall Side Image */}
          <motion.div 
            className="relative group overflow-hidden"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="aspect-[4/5] md:aspect-auto md:h-full relative overflow-hidden border-2 border-[#D4AF7A]/20">
              <ImageWithFallback
                src={images[1].url}
                alt={images[1].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Featured Image - Full Width */}
        <motion.div 
          className="relative group overflow-hidden mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="aspect-[21/9] relative overflow-hidden border-2 border-[#D4AF7A]/20">
            <ImageWithFallback
              src={images[2].url}
              alt={images[2].alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </motion.div>
        
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider font-semibold text-sm">
              Book Your Visit
            </button>
            <a
              href="tel:2145550123"
              className="px-10 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors uppercase tracking-wider font-semibold text-sm"
            >
              (214) 555-0123
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}