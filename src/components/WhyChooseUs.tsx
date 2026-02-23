import { Sparkles, Clock, Shield, Users, Award, Heart } from "lucide-react";
import { motion } from "motion/react";

const reasons = [
  {
    icon: Sparkles,
    title: "State-of-the-Art Technology",
    description: "Advanced digital imaging and treatment tools for precision care"
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Evening and weekend appointments to fit your busy lifestyle"
  },
  {
    icon: Shield,
    title: "Comprehensive Care",
    description: "From preventive to cosmetic, all services under one roof"
  },
  {
    icon: Users,
    title: "Family-Friendly",
    description: "Welcoming environment for patients of all ages"
  },
  {
    icon: Award,
    title: "Experienced Team",
    description: "Highly trained professionals committed to excellence"
  },
  {
    icon: Heart,
    title: "Comfort-Focused",
    description: "Gentle techniques and sedation options available"
  }
];

export function WhyChooseUs() {
  return (
    <section className="relative py-32 bg-white z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-6 py-2 mb-6">
            <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Why Choose Us</span>
          </div>
          <h2 className="text-zinc-950 mb-6 text-4xl md:text-5xl">
            What Makes The Dental Method Different
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-zinc-300"></div>
            <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
            <div className="w-12 h-px bg-zinc-300"></div>
          </div>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            We're not just another dental office. Our commitment to personalized care, advanced technology, and patient comfort sets us apart as Dallas's premier dental destination.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                className="bg-white border border-zinc-200 p-10 hover:shadow-lg hover:border-zinc-300 transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 flex items-center justify-center mb-6 group-hover:bg-[#D4AF7A]/20 transition-colors">
                  <Icon className="text-[#D4AF7A]" size={24} />
                </div>
                <h3 className="text-zinc-950 mb-3">{reason.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
        </motion.div>
      </div>
    </section>
  );
}