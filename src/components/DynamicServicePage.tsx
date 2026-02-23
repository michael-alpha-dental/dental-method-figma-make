import { CheckCircle2, Clock, Shield, Sparkles, Phone, Calendar, ChevronDown, Award, Smile } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ServiceData } from "../data/services";

interface DynamicServicePageProps {
  service: ServiceData;
  onNavigate: (page: 'home' | 'book-appointment' | 'service', serviceId?: string) => void;
}

const iconMap: Record<string, any> = {
  Sparkles,
  Shield,
  Clock,
  Award,
  Smile
};

export function DynamicServicePage({ service, onNavigate }: DynamicServicePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Safety check - if service is undefined, show error state
  if (!service) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-white text-4xl mb-4">Service Not Found</h1>
          <p className="text-zinc-400 mb-8">The requested service could not be found.</p>
          <button
            onClick={() => onNavigate('home')}
            className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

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
              <div className="inline-block px-6 py-2 mb-6">
                <span className="text-amber-500 uppercase tracking-widest text-sm">{service.category}</span>
              </div>
              <h1 className="text-white text-5xl md:text-6xl mb-6">
                {service.name}
              </h1>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-px bg-amber-500/30"></div>
                <div className="w-3 h-3 bg-amber-500 rotate-45"></div>
                <div className="w-16 h-px bg-amber-500/30"></div>
              </div>
              <p className="text-zinc-300 text-xl mb-10 leading-relaxed">
                {service.tagline}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('book-appointment')}
                  className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold flex items-center gap-2"
                >
                  <Calendar size={20} />
                  Book Appointment
                </button>
                <a
                  href="tel:2145550123"
                  className="px-8 py-4 border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-zinc-950 transition-colors uppercase tracking-wider font-semibold flex items-center gap-2"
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
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-amber-500/20">
                <ImageWithFallback
                  src={service.heroImage}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent"></div>
              </div>
              {/* Decorative corner accents */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-amber-500/40"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-amber-500/40"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is Section - Light */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-amber-500/50"></div>
              <div className="w-2 h-2 bg-amber-500 rotate-45"></div>
              <div className="w-12 h-px bg-amber-500/50"></div>
            </div>
            <h2 className="text-zinc-950 text-4xl mb-6">{service.sections.whatIs.title}</h2>
          </div>
          <div className="prose prose-lg max-w-none">
            {service.sections.whatIs.content.map((paragraph, index) => (
              <p key={index} className="text-zinc-700 leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={() => onNavigate('book-appointment')}
              className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold"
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
            <h2 className="text-white text-4xl mb-6">{service.sections.benefits.title}</h2>
            <p className="text-zinc-400 text-xl max-w-3xl mx-auto">
              {service.sections.benefits.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {service.sections.benefits.items.map((benefit, index) => {
              const Icon = iconMap[benefit.icon] || Sparkles;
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
                <h3 className="text-white text-3xl mb-6">{service.sections.whoBenefits.title}</h3>
                {service.sections.whoBenefits.content.map((paragraph, index) => (
                  <p key={index} className="text-zinc-300 leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}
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
                  src={service.sections.whoBenefits.image}
                  alt="Patient consultation"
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
                src={service.sections.technology.image}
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
              <h2 className="text-zinc-950 text-4xl mb-6">{service.sections.technology.title}</h2>
              {service.sections.technology.content.map((paragraph, index) => (
                <p key={index} className="text-zinc-700 leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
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
            <h2 className="text-white text-4xl mb-6">{service.sections.whatToExpect.title}</h2>
          </div>
          <div className="space-y-8">
            {service.sections.whatToExpect.content.map((paragraph, index) => (
              <p key={index} className="text-zinc-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-zinc-900 border border-zinc-800 p-8">
              <h3 className="text-amber-500 text-xl mb-4">Before Your Appointment</h3>
              <ul className="space-y-3 text-zinc-300">
                {service.sections.whatToExpect.beforeItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-8">
              <h3 className="text-amber-500 text-xl mb-4">After Your Appointment</h3>
              <ul className="space-y-3 text-zinc-300">
                {service.sections.whatToExpect.afterItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('book-appointment')}
              className="px-8 py-4 bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase tracking-wider font-semibold"
            >
              Book Your Appointment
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
              See what our patients are saying about their results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {service.reviews.map((review, index) => (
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
                  &ldquo;{review.text}&rdquo;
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
              Everything you need to know about {service.name.toLowerCase()}
            </p>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, index) => (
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
            <h2 className="text-zinc-950 text-4xl mb-6">Ready to Transform Your Smile?</h2>
            <p className="text-zinc-700 text-xl mb-10 leading-relaxed">
              Join hundreds of satisfied patients who have experienced the exceptional care at The Dental Method. Book your appointment today and discover the difference luxury dental care can make.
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