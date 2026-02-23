import { Shield, CreditCard, FileText, Phone } from "lucide-react";
import { motion } from "framer-motion";

const insuranceProviders = [
  "Delta Dental",
  "MetLife",
  "Cigna",
  "Aetna",
  "Blue Cross Blue Shield",
  "United Healthcare",
  "Humana",
  "Guardian"
];

export function Insurance() {
  return (
    <section className="relative bg-zinc-950 z-10">
      {/* Decorative Diamond Divider */}
      <div className="flex items-center justify-center py-16">
        <div className="w-24 h-px bg-[#D4AF7A]/30"></div>
        <div className="w-3 h-3 bg-[#D4AF7A] rotate-45 mx-8"></div>
        <div className="w-24 h-px bg-[#D4AF7A]/30"></div>
      </div>
      
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white mb-6 text-5xl md:text-6xl">
              Insurance & Financing
            </h2>
            <p className="text-zinc-400 text-xl max-w-3xl mx-auto leading-relaxed">
              Quality dental care should be accessible. We accept most major insurance plans and offer flexible financing options to fit your budget.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Insurance Card */}
            <motion.div 
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-[#D4AF7A]/10 rounded-xl flex items-center justify-center">
                  <Shield className="text-[#D4AF7A]" size={32} />
                </div>
                <h3 className="text-white">Insurance Accepted</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {insuranceProviders.map((provider, index) => (
                  <div
                    key={index}
                    className="bg-zinc-800 border border-zinc-700 rounded-lg px-5 py-4 text-zinc-300 text-center"
                  >
                    {provider}
                  </div>
                ))}
              </div>
              <p className="text-zinc-600 flex items-center gap-2">
                <Phone size={18} className="text-[#D4AF7A]" />
                Call to verify your specific plan coverage
              </p>
            </motion.div>

            {/* Financing Card */}
            <motion.div 
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-[#D4AF7A]/10 rounded-xl flex items-center justify-center">
                  <CreditCard className="text-[#D4AF7A]" size={32} />
                </div>
                <h3 className="text-white">Flexible Financing</h3>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-[#D4AF7A] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="text-white mb-2">CareCredit</div>
                    <p className="text-zinc-400 leading-relaxed">
                      Special financing available with approved credit
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-[#D4AF7A] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="text-white mb-2">Payment Plans</div>
                    <p className="text-zinc-400 leading-relaxed">
                      Custom payment plans to fit your budget
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-[#D4AF7A] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="text-white mb-2">Membership Plan</div>
                    <p className="text-zinc-400 leading-relaxed">
                      No insurance? Ask about our in-house membership plan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 bg-[#D4AF7A] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="text-white mb-2">Major Cards Accepted</div>
                    <p className="text-zinc-400 leading-relaxed">
                      Visa, Mastercard, American Express, Discover
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* New Patient Special */}
          <motion.div 
            className="bg-gradient-to-br from-[#D4AF7A] to-[#B8956A] rounded-2xl p-12 text-center shadow-xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <FileText className="text-zinc-950" size={32} />
              <h3 className="text-zinc-950">New Patient Special</h3>
            </div>
            <p className="text-zinc-950 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
              Schedule your first visit and receive a comprehensive exam, digital X-rays, and consultation for just $99 (regularly $300). Limited time offer for new patients.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-10 py-5 bg-zinc-950 text-white hover:bg-zinc-900 transition-colors uppercase tracking-wider font-semibold text-sm">
                Claim Your Offer
              </button>
              <a
                href="tel:2145550123"
                className="px-10 py-5 bg-white text-zinc-950 hover:bg-zinc-100 transition-colors uppercase tracking-wider font-semibold text-sm"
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