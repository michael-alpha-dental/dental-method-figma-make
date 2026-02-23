import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Jennifer Martinez",
    rating: 5,
    text: "Dr. Stegall and her team are absolutely wonderful! I was nervous about getting veneers, but they made me feel comfortable throughout the entire process. My new smile has completely changed my confidence. Highly recommend The Dental Method!",
    date: "2 weeks ago"
  },
  {
    name: "Michael Thompson",
    rating: 5,
    text: "Best dental experience I've ever had. The office is spotless and modern, the staff is incredibly friendly, and Dr. Stegall is a true professional. They take the time to explain everything and never try to upsell unnecessary treatments.",
    date: "1 month ago"
  },
  {
    name: "Sarah Johnson",
    rating: 5,
    text: "I had a dental emergency on a Saturday, and they got me in the same day. The pain relief was immediate, and they fixed my tooth beautifully. The entire team went above and beyond. This is what exceptional dental care looks like!",
    date: "3 weeks ago"
  }
];

export function Reviews() {
  return (
    <section className="relative py-32 bg-white overflow-hidden z-10">
      {/* Decorative border frame */}
      <div className="absolute inset-8 border border-[#D4AF7A]/10 pointer-events-none hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-6 py-2 mb-6">
            <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Patient Reviews</span>
          </div>
          <h2 className="text-zinc-950 mb-6 text-4xl md:text-5xl">
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-zinc-300"></div>
            <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
            <div className="w-12 h-px bg-zinc-300"></div>
          </div>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Don't just take our word for it – hear from the Dallas families who trust us with their smiles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="bg-zinc-50 border border-zinc-200 p-8 relative hover:border-[#D4AF7A]/30 transition-colors"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Quote className="absolute top-6 right-6 text-[#D4AF7A] opacity-20" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="text-[#D4AF7A] fill-[#D4AF7A]" size={16} />
                ))}
              </div>
              <p className="text-zinc-700 mb-6 leading-relaxed italic">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-zinc-200">
                <div>
                  <div className="text-zinc-950 text-sm">{review.name}</div>
                  <div className="text-zinc-500 text-xs uppercase tracking-wider">{review.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="flex items-center justify-center gap-16 pt-12 border-t border-zinc-200"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center">
            <div className="text-[#D4AF7A] text-4xl mb-2">4.9/5</div>
            <div className="text-zinc-600 text-sm uppercase tracking-wider">Average Rating</div>
          </div>
          <div className="w-px h-16 bg-zinc-200"></div>
          <div className="text-center">
            <div className="text-[#D4AF7A] text-4xl mb-2">500+</div>
            <div className="text-zinc-600 text-sm uppercase tracking-wider">Google Reviews</div>
          </div>
          <div className="w-px h-16 bg-zinc-200"></div>
          <div className="text-center">
            <div className="text-[#D4AF7A] text-4xl mb-2">98%</div>
            <div className="text-zinc-600 text-sm uppercase tracking-wider">Would Recommend</div>
          </div>
        </motion.div>
        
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