import { CheckCircle2, Clock, Shield, Sparkles, Phone, Calendar, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ServicePageProps {
  service: {
    name: string;
    tagline: string;
    description: string;
    heroImage?: string;
  };
  onNavigate: (page: 'home' | 'book-appointment') => void;
}

export function ServicePage({ service, onNavigate }: ServicePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is teeth whitening safe?",
      answer: "Yes, professional teeth whitening is completely safe when performed by licensed dental professionals. We use FDA-approved whitening agents in carefully controlled concentrations to protect your enamel while delivering stunning results. Our team monitors the entire process to ensure your comfort and safety."
    },
    {
      question: "How long do teeth whitening results last?",
      answer: "With proper care, professional teeth whitening results typically last 1-3 years. The longevity depends on your oral hygiene habits and lifestyle choices. Avoiding staining foods and beverages, regular brushing, and periodic touch-ups can help maintain your bright smile longer."
    },
    {
      question: "Will teeth whitening cause sensitivity?",
      answer: "Some patients experience temporary sensitivity during or after whitening, but we take steps to minimize this. We use desensitizing treatments and can adjust the strength of the whitening solution to ensure your comfort. Any sensitivity typically resolves within 24-48 hours."
    },
    {
      question: "How much whiter will my teeth get?",
      answer: "Most patients see their teeth become 4-8 shades whiter after professional treatment. Results vary based on the natural color of your teeth and the type of staining present. During your consultation, we'll discuss realistic expectations for your specific situation."
    },
    {
      question: "What's the difference between professional and over-the-counter whitening?",
      answer: "Professional whitening uses higher-concentration agents that are carefully applied by trained dentists, delivering faster and more dramatic results. Over-the-counter products are less effective and can take weeks to show minimal improvement. Professional treatment is also customized to your needs and monitored for safety."
    }
  ];

  const reviews = [
    {
      name: "Sarah Martinez",
      rating: 5,
      text: "I'm absolutely thrilled with my teeth whitening results! The team at The Dental Method made the entire process comfortable and the results are beyond what I expected. My smile has never looked better!",
      date: "2 weeks ago"
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "Professional, thorough, and amazing results. I was nervous about sensitivity but they took great care of me. My teeth are 6 shades whiter and I couldn't be happier!",
      date: "1 month ago"
    },
    {
      name: "Jennifer Thompson",
      rating: 5,
      text: "The Dental Method exceeded all my expectations. From the consultation to the final result, everything was top-notch. I'm smiling with confidence again!",
      date: "3 weeks ago"
    }
  ];

  const benefits = [
    {
      icon: Sparkles,
      title: "Dramatically Whiter Smile",
      description: "Professional-grade whitening that delivers results 4-8 shades brighter than your current smile."
    },
    {
      icon: Shield,
      title: "Safe & Effective",
      description: "FDA-approved treatments administered by licensed professionals to protect your enamel."
    },
    {
      icon: Clock,
      title: "Fast Results",
      description: "See noticeable improvements in just one visit, with full results in 1-2 sessions."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-6 py-2 border border-[#D4AF7A]/30 mb-6">
                <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Premium Service</span>
              </div>
              <h1 className="text-white text-5xl md:text-6xl mb-6">
                {service.name}
              </h1>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
                <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
                <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
              </div>
              <p className="text-zinc-300 text-xl mb-10 leading-relaxed">
                {service.tagline}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('book-appointment')}
                  className="px-8 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider font-semibold flex items-center gap-2"
                >
                  <Calendar size={20} />
                  Book Appointment
                </button>
                <a
                  href="tel:2145550123"
                  className="px-8 py-4 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors uppercase tracking-wider font-semibold flex items-center gap-2"
                >
                  <Phone size={20} />
                  (214) 555-0123
                </a>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#D4AF7A]/20">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800"
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent"></div>
              </div>
              {/* Decorative corner accents */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-[#D4AF7A]/40"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-[#D4AF7A]/40"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is Teeth Whitening - Light Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-[#D4AF7A]/50"></div>
              <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-12 h-px bg-[#D4AF7A]/50"></div>
            </div>
            <h2 className="text-zinc-950 text-4xl mb-6">What is Professional Teeth Whitening?</h2>
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-zinc-700 leading-relaxed mb-6">
              Professional teeth whitening is an advanced cosmetic dental procedure designed to remove stains and discoloration, revealing a brighter, more radiant smile. Unlike over-the-counter products, our professional-grade treatments use carefully formulated whitening agents that penetrate deep into the enamel to break down stubborn stains caused by coffee, wine, tobacco, and natural aging.
            </p>
            <p className="text-zinc-700 leading-relaxed mb-6">
              At The Dental Method, we utilize state-of-the-art whitening technology that delivers dramatic results in a safe, controlled environment. Our process begins with a thorough examination to ensure your teeth and gums are healthy enough for whitening. We then apply a high-concentration whitening gel that is activated by a specialized LED light, accelerating the whitening process while protecting your enamel.
            </p>
            <p className="text-zinc-700 leading-relaxed">
              The entire procedure is performed by our experienced dental professionals who monitor every step to ensure optimal results and your complete comfort. Whether you're preparing for a special event or simply want to enhance your everyday confidence, professional teeth whitening offers a transformative solution that delivers results you can see immediately.
            </p>
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={() => onNavigate('book-appointment')}
              className="px-8 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider font-semibold"
            >
              Schedule Your Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section - Dark */}
      <section className="py-20 bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-amber-500/50"></div>
              <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
              <div className="w-12 h-px bg-amber-500/50"></div>
            </div>
            <h2 className="text-white text-4xl mb-6">Benefits of Professional Whitening</h2>
            <p className="text-zinc-400 text-xl max-w-3xl mx-auto">
              Discover why thousands of patients choose professional teeth whitening at The Dental Method
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 p-8 text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 mx-auto mb-6 flex items-center justify-center">
                    <Icon className="text-amber-500" size={32} />
                  </div>
                  <h3 className="text-white text-2xl mb-4">{benefit.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-white text-3xl mb-6">Who Benefits from Teeth Whitening?</h3>
                <p className="text-zinc-300 leading-relaxed mb-6">
                  Professional teeth whitening is ideal for anyone looking to enhance their smile and boost their confidence. Whether you have discoloration from years of coffee consumption, tobacco use, or simply natural aging, our advanced whitening treatments can help restore your teeth's natural brilliance.
                </p>
                <p className="text-zinc-300 leading-relaxed mb-6">
                  Perfect candidates include professionals preparing for important presentations, individuals planning weddings or special events, or anyone who wants to make a lasting first impression. Even patients with moderate to severe staining can achieve remarkable results with our customized whitening protocols.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => onNavigate('book-appointment')}
                    className="px-6 py-3 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold"
                  >
                    Get Started
                  </button>
                  <a
                    href="tel:2145550123"
                    className="px-6 py-3 border border-zinc-700 text-zinc-300 hover:border-amber-500 hover:text-amber-500 transition-colors uppercase tracking-wider font-semibold"
                  >
                    Call Us
                  </a>
                </div>
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden border border-zinc-800">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600"
                  alt="Happy patient smiling"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Technique - Light */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-zinc-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700"
                alt="Advanced dental technology"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-amber-500/50"></div>
                <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
                <div className="w-12 h-px bg-amber-500/50"></div>
              </div>
              <h2 className="text-zinc-950 text-4xl mb-6">Advanced Whitening Technology</h2>
              <p className="text-zinc-700 leading-relaxed mb-6">
                At The Dental Method, we invest in the latest dental technology to ensure you receive the most effective and comfortable whitening experience possible. Our state-of-the-art LED light-activated whitening system represents the pinnacle of cosmetic dentistry, combining powerful results with gentle care.
              </p>
              <p className="text-zinc-700 leading-relaxed mb-6">
                We use professional-grade whitening gels that contain optimal concentrations of hydrogen peroxide or carbamide peroxide, carefully selected based on your individual needs. These pharmaceutical-grade formulations are far superior to drugstore alternatives, delivering results that are both faster and longer-lasting.
              </p>
              <p className="text-zinc-700 leading-relaxed mb-8">
                Our proprietary technique includes custom-fitted trays that ensure even application and prevent gum irritation, while our advanced LED activation system enhances the whitening process without generating excessive heat. This combination of cutting-edge technology and expert application guarantees beautiful, natural-looking results.
              </p>
              <a
                href="tel:2145550123"
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold"
              >
                <Phone size={20} />
                Learn More: (214) 555-0123
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect - Dark */}
      <section className="py-20 bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-amber-500/50"></div>
              <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
              <div className="w-12 h-px bg-amber-500/50"></div>
            </div>
            <h2 className="text-white text-4xl mb-6">What to Expect During Your Visit</h2>
          </div>
          <div className="space-y-8">
            <p className="text-zinc-300 leading-relaxed">
              Your teeth whitening journey at The Dental Method begins with a comprehensive consultation where we assess your dental health, discuss your whitening goals, and create a personalized treatment plan. We take the time to understand your expectations and answer all your questions, ensuring you feel confident and informed before we begin.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              On the day of your treatment, we start by protecting your gums and soft tissues with a special barrier. We then carefully apply our professional-grade whitening gel to your teeth and activate it with our LED light system. The process typically takes 60-90 minutes, during which you can relax in our comfortable treatment chairs. Many patients use this time to catch up on their favorite shows or simply unwind.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              After the treatment, you'll immediately notice a dramatic difference in the brightness of your smile. We provide you with detailed aftercare instructions to help maintain your results, including recommendations for touch-up treatments and tips for avoiding future staining. Most patients experience little to no sensitivity, and any minor discomfort typically resolves within 24 hours.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-zinc-900 border border-zinc-800 p-8">
              <h3 className="text-amber-500 text-xl mb-4">Before Your Appointment</h3>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                  <span>Schedule a dental cleaning 1-2 weeks prior</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                  <span>Brush and floss thoroughly before your visit</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                  <span>Avoid staining foods 24 hours before treatment</span>
                </li>
              </ul>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-8">
              <h3 className="text-amber-500 text-xl mb-4">After Your Appointment</h3>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                  <span>Avoid dark beverages for 48 hours</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                  <span>Use sensitivity toothpaste if needed</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                  <span>Maintain good oral hygiene habits</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('book-appointment')}
              className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold"
            >
              Book Your Whitening Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof / Reviews - Light */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-amber-500/50"></div>
              <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
              <div className="w-12 h-px bg-amber-500/50"></div>
            </div>
            <h2 className="text-zinc-950 text-4xl mb-6">Patient Success Stories</h2>
            <p className="text-zinc-600 text-xl">
              See what our patients are saying about their whitening results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                className="bg-white border border-zinc-200 p-8 shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-zinc-700 mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="border-t border-zinc-200 pt-4">
                  <div className="font-semibold text-zinc-950">{review.name}</div>
                  <div className="text-zinc-500 text-sm">{review.date}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('book-appointment')}
              className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold"
            >
              Experience the Difference
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section - Dark */}
      <section className="py-20 bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-amber-500/50"></div>
              <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
              <div className="w-12 h-px bg-amber-500/50"></div>
            </div>
            <h2 className="text-white text-4xl mb-6">Frequently Asked Questions</h2>
            <p className="text-zinc-400 text-xl">
              Everything you need to know about professional teeth whitening
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-zinc-900 border border-zinc-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-zinc-800/50 transition-colors"
                >
                  <h3 className="text-white text-xl pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`text-amber-500 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    size={24}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 pt-2">
                    <p className="text-zinc-300 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-zinc-900 border border-zinc-800 p-8 text-center">
            <h3 className="text-white text-2xl mb-4">Still Have Questions?</h3>
            <p className="text-zinc-300 mb-6">
              Our friendly team is here to help. Give us a call or book a consultation today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:2145550123"
                className="px-6 py-3 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold inline-flex items-center gap-2"
              >
                <Phone size={20} />
                (214) 555-0123
              </a>
              <button
                onClick={() => onNavigate('book-appointment')}
                className="px-6 py-3 border border-zinc-700 text-zinc-300 hover:border-amber-500 hover:text-amber-500 transition-colors uppercase tracking-wider font-semibold"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Light */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-white border-2 border-amber-500/20 p-12 shadow-xl">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-amber-500/50"></div>
              <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
              <div className="w-12 h-px bg-amber-500/50"></div>
            </div>
            <h2 className="text-zinc-950 text-4xl mb-6">Ready for a Brighter Smile?</h2>
            <p className="text-zinc-700 text-xl mb-10 leading-relaxed">
              Join hundreds of satisfied patients who have transformed their smiles with professional teeth whitening at The Dental Method. Book your appointment today and experience the difference luxury dental care can make.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate('book-appointment')}
                className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold inline-flex items-center gap-2"
              >
                <Calendar size={20} />
                Book Your Appointment
              </button>
              <a
                href="tel:2145550123"
                className="px-8 py-4 border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-zinc-950 transition-colors uppercase tracking-wider font-semibold inline-flex items-center gap-2"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}