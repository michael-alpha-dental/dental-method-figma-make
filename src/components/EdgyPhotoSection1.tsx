import { motion } from "motion/react";
import { Sparkles, Award, Heart } from "lucide-react";
import consultationImg from "figma:asset/dc9e3e880a58f0ddf1eacf81ecaa15abc4f3f1bf.png";

export function EdgyPhotoSection1() {
  const features = [
    {
      icon: Sparkles,
      title: "Personalized Care",
      description: "Every treatment plan is uniquely crafted for you"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "State-of-the-art techniques and materials"
    },
    {
      icon: Heart,
      title: "Compassionate Team",
      description: "Your comfort and confidence are our priority"
    }
  ];

  return (
    <section className="relative bg-zinc-900 overflow-hidden">
      <div className="w-full grid lg:grid-cols-2">
        {/* Left Side - Large Photo with Decorative Elements */}
        <motion.div 
          className="relative h-[500px] lg:h-[700px] overflow-hidden"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src={consultationImg} 
            alt="Patient consultation"
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay for better text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/40 via-transparent to-zinc-900/60"></div>
          
          {/* Decorative corner elements */}
          <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-[#D4AF7A]/40"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-[#D4AF7A]/40"></div>
          
          {/* Elegant curved accent */}
          <svg className="absolute bottom-0 right-0 w-72 h-72 translate-x-1/3 translate-y-1/3 opacity-20" viewBox="0 0 200 200">
            <path 
              d="M 0 0 Q 100 100 0 200" 
              stroke="#D4AF7A" 
              strokeWidth="2" 
              fill="none"
            />
            <path 
              d="M 20 0 Q 120 100 20 200" 
              stroke="#D4AF7A" 
              strokeWidth="1" 
              fill="none"
              opacity="0.5"
            />
          </svg>
        </motion.div>

        {/* Right Side - Luxurious Content */}
        <div className="flex items-center justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-20 relative">
          {/* Background decorative elements */}
          <div className="absolute top-10 right-10 w-32 h-32 border border-[#D4AF7A]/10 rotate-45"></div>
          
          <motion.div 
            className="max-w-xl space-y-8 relative z-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Eyebrow */}
            <div className="inline-block">
              <span className="text-[#D4AF7A] uppercase tracking-[0.2em] text-sm font-medium">
                The Dental Method Difference
              </span>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-12 h-px bg-[#D4AF7A]"></div>
                <div className="w-1.5 h-1.5 bg-[#D4AF7A] rotate-45"></div>
              </div>
            </div>

            {/* Main Heading */}
            <h2 className="text-white text-4xl lg:text-5xl leading-tight">
              Patient-Centered
              <br />
              <span className="text-[#D4AF7A] italic">Excellence</span>
            </h2>

            {/* Subheading */}
            <p className="text-white text-xl leading-relaxed">
              Don't settle for anything less.
            </p>

            {/* Description */}
            <p className="text-zinc-300 text-lg leading-relaxed">
              Personal. Refined. Bespoke. Artful. Boutique. At The Dental Method, we believe 
              exceptional dental care starts with listening to your unique needs and creating 
              a treatment plan designed specifically for you.
            </p>

            {/* Feature Grid */}
            <div className="grid gap-6 pt-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="w-12 h-12 bg-[#D4AF7A]/10 border border-[#D4AF7A]/30 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF7A]/20 transition-colors">
                      <Icon className="text-[#D4AF7A]" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white mb-1 text-lg">{feature.title}</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <button className="px-10 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider text-sm font-semibold">
                Schedule Consultation
              </button>
              <a 
                href="tel:2145550123"
                className="px-10 py-4 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-all uppercase tracking-wider text-sm font-semibold text-center"
              >
                Call (214) 555-0123
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}