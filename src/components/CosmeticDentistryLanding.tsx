import { Sparkles, Award, Smile, Phone, Calendar, ArrowUpRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import serviceImage1 from "figma:asset/dc9e3e880a58f0ddf1eacf81ecaa15abc4f3f1bf.png";
import serviceImage2 from "figma:asset/0034579750d384226bf409d86a65e2edc8a0db0c.png";
import serviceImage3 from "figma:asset/5cc99eb933a5892ebbf138f68fe984d2a82ecf56.png";

export function CosmeticDentistryLanding() {
  const services = [
    {
      icon: Sparkles,
      title: "Teeth Whitening",
      description: "Professional whitening treatments that deliver stunning results in just one visit, brightening your smile up to 8 shades.",
      features: ["Professional-Grade Results", "Fast Treatment", "Safe & Effective"],
      image: serviceImage1
    },
    {
      icon: Award,
      title: "Veneers",
      description: "Custom-crafted veneers that transform your smile with natural-looking, stain-resistant porcelain shells.",
      features: ["Custom Design", "Natural Look", "Long-Lasting"],
      image: serviceImage2
    },
    {
      icon: Smile,
      title: "Bonding",
      description: "Quick, painless procedures to repair chips, close gaps, and reshape teeth for an improved appearance.",
      features: ["Same-Day Results", "Painless", "Natural Appearance"],
      image: serviceImage3
    },
    {
      icon: Smile,
      title: "Smile Makeover",
      description: "Comprehensive smile transformations combining multiple treatments for dramatic, life-changing results.",
      features: ["Complete Transformation", "Personalized Plan", "Expert Care"],
      useGradient: true
    }
  ];

  const reviews = [
    {
      name: "Sarah Martinez",
      rating: 5,
      text: "I've always been nervous about dental visits, but the team at The Dental Method made me feel completely at ease. My smile has never looked better after getting veneers!"
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "The teeth whitening results exceeded my expectations. Professional, thorough, and amazing outcome. Highly recommend!"
    },
    {
      name: "Jennifer Thompson",
      rating: 5,
      text: "From consultation to final result, everything was top-notch. The digital preview helped me visualize my new smile perfectly."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-6 py-2 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Cosmetic Dentistry</span>
            </div>
            <h1 className="text-white mb-6 text-5xl md:text-6xl">
              Transform Your Smile with
              <br />
              <span className="text-[#D4AF7A] italic">Cosmetic Excellence</span>
            </h1>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#D4AF7A]"></div>
              <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-12 h-px bg-[#D4AF7A]"></div>
            </div>
            <p className="text-zinc-300 text-xl mb-12 leading-relaxed max-w-3xl mx-auto">
              Explore our dental services designed to help you feel more confident in your smile. Whether you're looking for a brighter appearance, subtle reshaping, or a natural-looking repair, our team at The Dental Method provides personalized care tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors flex items-center justify-center gap-2 uppercase tracking-wider">
                <Calendar size={20} />
                Book Appointment
              </button>
              <a
                href="tel:2145550123"
                className="px-10 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors flex items-center justify-center uppercase tracking-wider"
              >
                <Phone size={20} className="mr-2" />
                (214) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-[#20232a] relative overflow-hidden">
        {/* Decorative corner elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-[#D4AF7A]/20"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-r border-t border-[#D4AF7A]/20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l border-b border-[#D4AF7A]/20"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-[#D4AF7A]/20"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Our Services</span>
            </div>
            <h2 className="text-white mb-6 text-4xl md:text-5xl">
              Cosmetic Dental Treatments
            </h2>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#D4AF7A]"></div>
              <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-12 h-px bg-[#D4AF7A]"></div>
            </div>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              From whitening to complete smile makeovers, we offer a full range of cosmetic treatments tailored to your unique aesthetic goals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-0">
            {services.map((service, index) => {
              const Icon = service.icon;
              
              return (
                <motion.div
                  key={index}
                  className="group relative bg-zinc-900 border-r border-b border-[#D4AF7A]/20 overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[500px]"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                  {/* Background - Conditional rendering */}
                  <div className="absolute inset-0">
                    {service.useGradient ? (
                      // Granite gradient background
                      <div className="w-full h-full bg-gradient-to-br from-black via-zinc-950 to-black relative">
                        {/* White streak texture overlay for granite effect */}
                        <div className="absolute inset-0 opacity-30" style={{
                          backgroundImage: `
                            radial-gradient(ellipse at 15% 40%, rgba(255, 255, 255, 0.15) 0%, transparent 40%),
                            radial-gradient(ellipse at 85% 20%, rgba(255, 255, 255, 0.12) 0%, transparent 35%),
                            radial-gradient(ellipse at 45% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 30%),
                            radial-gradient(ellipse at 70% 85%, rgba(255, 255, 255, 0.08) 0%, transparent 25%),
                            radial-gradient(ellipse at 25% 15%, rgba(255, 255, 255, 0.14) 0%, transparent 38%)
                          `
                        }}></div>
                        {/* Veiny white streaks */}
                        <div className="absolute inset-0 opacity-25" style={{
                          backgroundImage: `
                            linear-gradient(125deg, transparent 30%, rgba(255, 255, 255, 0.12) 35%, rgba(255, 255, 255, 0.08) 40%, transparent 45%),
                            linear-gradient(215deg, transparent 45%, rgba(255, 255, 255, 0.1) 48%, rgba(255, 255, 255, 0.06) 52%, transparent 55%),
                            linear-gradient(75deg, transparent 60%, rgba(255, 255, 255, 0.09) 63%, transparent 68%)
                          `
                        }}></div>
                        {/* Fine grain texture */}
                        <div className="absolute inset-0 opacity-15 mix-blend-overlay" style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`
                        }}></div>
                        {/* Gold accent overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF7A]/5 via-transparent to-[#D4AF7A]/10"></div>
                      </div>
                    ) : (
                      // Image background for other cards
                      <>
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/40 to-zinc-950/70"></div>
                      </>
                    )}
                  </div>
                  
                  {/* Corner decorations */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-[#D4AF7A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-[#D4AF7A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-[#D4AF7A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-[#D4AF7A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12">
                    {/* Top section - Icon and number */}
                    <div className="flex items-start justify-between">
                      <div className="w-14 h-14 border border-[#D4AF7A]/50 backdrop-blur-sm bg-zinc-950/30 flex items-center justify-center group-hover:border-[#D4AF7A] group-hover:bg-zinc-950/50 transition-all duration-500">
                        <Icon className="text-[#D4AF7A]" size={28} />
                      </div>
                    </div>
                    
                    {/* Bottom section - Content */}
                    <div>
                      <h3 className="text-white mb-3 text-2xl md:text-3xl">{service.title}</h3>
                      
                      {/* Decorative line */}
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-12 h-px bg-[#D4AF7A] group-hover:w-20 transition-all duration-500"></div>
                        <div className="w-1 h-1 bg-[#D4AF7A] rotate-45"></div>
                      </div>
                      
                      <p className="text-zinc-200 mb-6 leading-relaxed text-sm md:text-base drop-shadow-md">{service.description}</p>
                      
                      <button className="text-[#D4AF7A] uppercase tracking-wider text-sm hover:text-[#E5C89A] transition-colors flex items-center gap-2 group/btn">
                        <span>Learn More</span>
                        <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-12 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-all duration-300 uppercase tracking-wider">
                Book Appointment
              </button>
              <a
                href="tel:2145550123"
                className="px-12 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-all duration-300 uppercase tracking-wider"
              >
                (214) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Testimonials</span>
            </div>
            <h2 className="text-white text-4xl md:text-5xl mb-6">
              What Our Patients Say
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-px bg-[#D4AF7A]"></div>
              <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-12 h-px bg-[#D4AF7A]"></div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                className="bg-zinc-900 border border-[#D4AF7A]/20 p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#D4AF7A] text-[#D4AF7A]" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed">{review.text}</p>
                <p className="text-[#D4AF7A] uppercase tracking-wider text-sm">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
