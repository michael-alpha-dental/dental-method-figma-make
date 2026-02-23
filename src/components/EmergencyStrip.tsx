import { Phone, AlertCircle } from "lucide-react";

export function EmergencyStrip() {
  return (
    <section className="relative py-20 bg-zinc-950 border-y border-[#D4AF7A]/20 z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Diamond Divider */}
        <div className="flex items-center justify-center mb-12">
          <div className="w-24 h-px bg-[#D4AF7A]/30"></div>
          <div className="w-3 h-3 bg-[#D4AF7A] rotate-45 mx-8"></div>
          <div className="w-24 h-px bg-[#D4AF7A]/30"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-[#D4AF7A]/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#D4AF7A]/20">
              <AlertCircle className="text-[#D4AF7A]" size={32} />
            </div>
            <div>
              <h3 className="text-white mb-3 text-3xl md:text-4xl">Dental Emergency?</h3>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                We offer same-day emergency appointments for urgent dental care. Don't wait in pain – our experienced team is ready to help you immediately.
              </p>
            </div>
          </div>
          <a
            href="tel:2145550123"
            className="flex items-center gap-3 px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors flex-shrink-0 uppercase tracking-wider font-semibold text-sm"
          >
            <Phone size={20} />
            (214) 555-0123
          </a>
        </div>

        {/* Diamond Divider */}
        <div className="flex items-center justify-center mt-12">
          <div className="w-24 h-px bg-[#D4AF7A]/30"></div>
          <div className="w-3 h-3 bg-[#D4AF7A] rotate-45 mx-8"></div>
          <div className="w-24 h-px bg-[#D4AF7A]/30"></div>
        </div>
      </div>
    </section>
  );
}