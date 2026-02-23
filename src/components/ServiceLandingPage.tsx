import { Phone, Star, ChevronRight, Check, LucideIcon } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServiceCategoryCard {
  title: string;
  description: string;
  link: string;
  icon?: LucideIcon;
}

interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

interface Review {
  name: string;
  rating: number;
  text: string;
}

interface ServiceLandingPageProps {
  serviceTitle: string;
  serviceDescription: string;
  category: string;
  heroImage: string;
  relatedServices: ServiceCategoryCard[];
  processSteps: ProcessStep[];
  processTitle: string;
  processContent: string[];
  reviews: Review[];
  gallery?: string[];
}

export function ServiceLandingPage({
  serviceTitle,
  serviceDescription,
  category,
  heroImage,
  relatedServices,
  processSteps,
  processTitle,
  processContent,
  reviews,
  gallery
}: ServiceLandingPageProps) {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section 
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Category Badge */}
          <div className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm border border-[#D4AF7A]/50 mb-8">
            <span className="text-[#D4AF7A] uppercase tracking-[2.4px] text-xs font-medium">
              {category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-[#D4AF7A] mb-8 text-5xl md:text-6xl">
            {serviceTitle}
          </h1>

          {/* Description */}
          <p className="text-white text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            {serviceDescription}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
            <button className="px-8 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors font-medium">
              Book Appointment
            </button>
            <a
              href="tel:2145550123"
              className="px-10 py-4 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-all uppercase tracking-wider text-sm font-semibold text-center"
            >
              Call (214) 555-0123
            </a>
          </div>
        </div>
      </section>

      {/* Related Services Grid */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {relatedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="relative bg-[rgba(212,175,122,0.1)] border border-[#D4AF7A] p-10 flex flex-col gap-10 hover:bg-[rgba(212,175,122,0.15)] transition-colors cursor-pointer group w-full max-w-sm"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-full bg-[#D4AF7A]/20 flex items-center justify-center">
                    {Icon && <Icon size={32} className="text-[#D4AF7A]" />}
                  </div>

                  <div className="flex flex-col gap-10">
                    <div>
                      <h3 className="text-white mb-6 text-4xl">
                        {service.title}
                      </h3>
                      <p className="text-white leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <button className="text-[#D4AF7A] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#20232a]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Title and Content */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-24">
            <div className="lg:w-1/2">
              <h2 className="text-[#D4AF7A] mb-8 text-5xl md:text-6xl">
                {processTitle}
              </h2>
              <button className="px-6 py-3 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors font-medium">
                Schedule a Call
              </button>
            </div>

            <div className="lg:w-1/2 space-y-6">
              {processContent.map((paragraph, index) => (
                <p key={index} className="text-white leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {processSteps.map((step, index) => (
              <div key={index} className="text-white">
                <h3 className="text-5xl mb-6 tracking-tight">
                  Step {step.number}
                </h3>
                <p className="leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-[#D4AF7A] text-center mb-16 text-5xl md:text-6xl">
            Hear from our clients
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-[rgba(212,175,122,0.2)] backdrop-blur-sm border border-slate-200/20 rounded-lg p-6 flex flex-col gap-6"
              >
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < review.rating ? 'fill-white text-white' : 'text-white/30'}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <div className="flex-1">
                  <div className="text-white/10 text-4xl mb-2">"</div>
                  <p className="text-white leading-relaxed italic text-sm">
                    {review.text}
                  </p>
                </div>

                {/* Name */}
                <p className="text-white font-semibold text-sm">
                  {review.name}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="px-8 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors font-medium">
              See More Reviews
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section (if provided) */}
      {gallery && gallery.length > 0 && (
        <section className="py-24 bg-[#20232a]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="relative h-[500px] overflow-hidden">
              <ImageWithFallback
                src={gallery[0]}
                alt="Office Gallery"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}