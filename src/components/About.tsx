import { Award, Users, Clock, Heart } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Committed to the highest standards of dental care"
  },
  {
    icon: Users,
    title: "Patient-Focused",
    description: "Your comfort and satisfaction are our top priorities"
  },
  {
    icon: Clock,
    title: "Convenience",
    description: "Flexible scheduling with evening and weekend hours"
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "Gentle care in a welcoming, anxiety-free environment"
  }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 rounded-full mb-4">
              <span className="text-[#D4AF7A]">About Us</span>
            </div>
            <h2 className="text-zinc-950 mb-6">
              Dallas's Premier
              <br />
              Dental Practice
            </h2>
            <p className="text-zinc-700 mb-6">
              Located in the heart of Dallas, TX, our practice has been serving the community for over 15 years. We combine advanced dental technology with a warm, personalized approach to create exceptional experiences for every patient.
            </p>
            <p className="text-zinc-700 mb-8">
              Our team of experienced dentists and hygienists are dedicated to helping you achieve and maintain optimal oral health. We believe that everyone deserves a beautiful, healthy smile, and we're here to make that a reality.
            </p>
            
            <div className="space-y-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="flex items-start gap-4 bg-zinc-50 border border-zinc-200 rounded-xl p-4">
                    <div className="w-10 h-10 bg-[#D4AF7A]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="text-[#D4AF7A]" size={20} />
                    </div>
                    <div>
                      <div className="text-zinc-950 mb-1">{value.title}</div>
                      <div className="text-zinc-600 text-sm">{value.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-4 border-zinc-200">
              <img
                src="https://images.unsplash.com/photo-1758205307804-097f5437189f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjYXJlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NDc4NjAxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dental care professional"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#D4AF7A] to-[#B8956A] rounded-2xl p-8 shadow-2xl">
              <div className="text-zinc-950 text-4xl mb-2">15+</div>
              <div className="text-zinc-900">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}