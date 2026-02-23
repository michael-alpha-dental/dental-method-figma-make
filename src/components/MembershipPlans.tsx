import { Check } from "lucide-react";
import { motion } from "motion/react";

export function MembershipPlans() {
  const plans = [
    {
      name: "Child Wellness Plan",
      subtitle: "14 & under",
      price: "$45",
      period: "/mo",
      yearlyPrice: "Or $495/yr",
      color: "zinc",
      benefits: [
        "2 child cleanings per year",
        "Fluoride treatment with cleaning",
        "Regular exam with cleaning",
        "Oral cancer screening with cleaning",
        "1 set of routine X-rays per year",
        "2 emergency exams with X-rays per year",
        "Up to 15% off additional treatment (not including specialty services and orthodontics)",
        "1 Child Sonicare Toothbrush",
        "Most HSA & FSA cards accepted!",
        "Total plan valued $1150+"
      ]
    },
    {
      name: "Adult Wellness Plan",
      subtitle: "15 & over",
      price: "$55",
      period: "/mo",
      yearlyPrice: "Or $605/yr",
      color: "amber",
      featured: true,
      benefits: [
        "2 routine cleanings per year",
        "Regular exam with cleaning",
        "Oral cancer screening with cleaning",
        "1 set of routine X-rays per year",
        "2 emergency exams with X-rays per year",
        "Up to 10% off additional treatment (not including specialty services and orthodontics)",
        "Most HSA & FSA cards accepted!",
        "Total plan valued $1200+"
      ]
    },
    {
      name: "Adult Wellness Plan Plus Whitening",
      subtitle: "15 & over",
      price: "$75",
      period: "/mo",
      yearlyPrice: "Or $825/yr",
      color: "zinc",
      benefits: [
        "2 routine cleanings per year",
        "Regular exam with cleaning",
        "Oral cancer screening with cleaning",
        "1 set of routine X-rays per year",
        "2 emergency exams with X-rays per year",
        "Up to 15% off additional treatment (not including specialty services and orthodontics)",
        "50% Zoom Whitening Session or 1 KOR Home Package",
        "1 Adult Sonicare Toothbrush",
        "Most HSA & FSA cards accepted!",
        "Total plan valued $1525+"
      ]
    }
  ];

  return (
    <section id="membership" className="py-32 bg-[#20232a] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 border border-[#D4AF7A] rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 border border-[#D4AF7A] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-6 py-2 mb-6">
            <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Membership Plans</span>
          </div>
          <h2 className="text-white mb-6 text-4xl md:text-5xl lg:text-6xl">
            Wellness Membership Plans
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
            <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
            <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
          </div>
          <p className="text-zinc-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Comprehensive dental care with incredible value. Our membership plans are designed to make exceptional dental care affordable for you and your family.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`relative bg-white rounded-sm overflow-hidden ${
                plan.featured ? 'md:-mt-4 md:mb-0 shadow-2xl' : 'shadow-lg'
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Header */}
              <div
                className={`py-8 px-6 text-center ${
                  plan.color === 'amber'
                    ? 'bg-[#D4AF7A]'
                    : 'bg-zinc-800'
                }`}
              >
                <h3 className={`text-xl uppercase tracking-wide mb-1 ${
                  plan.color === 'amber' ? 'text-zinc-950' : 'text-white'
                }`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${
                  plan.color === 'amber' ? 'text-zinc-700' : 'text-zinc-400'
                }`}>
                  {plan.subtitle}
                </p>
              </div>

              {/* Price */}
              <div className="py-10 px-6 text-center border-b border-zinc-200">
                <div className="flex items-start justify-center mb-2">
                  <span className="text-3xl text-zinc-800 mt-2">$</span>
                  <span className="text-6xl text-zinc-950">
                    {plan.price.replace('$', '')}
                  </span>
                  <span className="text-2xl text-zinc-600 mt-6">/mo</span>
                </div>
                <p className="text-zinc-600 text-sm">{plan.yearlyPrice}</p>
              </div>

              {/* Benefits */}
              <div className="p-8">
                <h4 className="text-zinc-950 uppercase tracking-wider text-sm mb-6 text-center">
                  Includes
                </h4>
                <ul className="space-y-4">
                  {plan.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="text-[#D4AF7A] flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-zinc-700 text-sm leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="p-8 pt-0">
                <button
                  className={`w-full py-4 uppercase tracking-wider text-sm transition-all ${
                    plan.featured
                      ? 'bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A]'
                      : 'border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950'
                  }`}
                >
                  Select Plan
                </button>
              </div>

              {/* Featured badge */}
              {plan.featured && (
                <div className="absolute top-4 right-4">
                  <div className="bg-zinc-950 text-[#D4AF7A] px-4 py-1 text-xs uppercase tracking-wider">
                    Popular
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-zinc-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Have questions about our membership plans? Our team is here to help you choose the perfect plan for your dental health needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider font-semibold text-sm">
              Book Consultation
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