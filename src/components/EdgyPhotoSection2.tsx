import teamImg from "figma:asset/33e36f97e08f15e9a85222395a117c8f6b32c7bb.png";

export function EdgyPhotoSection2() {
  return (
    <section className="relative bg-[#20232a] min-h-[600px] flex items-center overflow-hidden z-10">
      <div className="w-full grid md:grid-cols-2">
        {/* Left Side - Content on Dark Background */}
        <div className="flex items-center justify-center px-8 md:px-16 py-16 order-2 md:order-1">
          <div className="max-w-xl space-y-6">
            <h2 className="text-[#D4AF7A]">
              Luxurious Experience
            </h2>
            <p className="text-white text-lg leading-relaxed">
              Where comfort meets clinical excellence.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              Our dedicated team brings decades of combined experience and a genuine passion for 
              creating healthy, beautiful smiles. Experience dentistry reimagined in a modern, 
              sophisticated environment designed for your comfort.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider text-sm font-semibold">
                Meet Dr. Stegall
              </button>
              <button className="px-8 py-4 border border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-all uppercase tracking-wider text-sm font-semibold">
                Call (214) 555-0123
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Large Photo */}
        <div className="relative h-[600px] md:h-[700px] order-1 md:order-2">
          <img 
            src={teamImg} 
            alt="The Dental Method Team"
            className="w-full h-full object-cover"
          />
          {/* Decorative curved line */}
          <svg className="absolute bottom-0 left-0 w-64 h-64 -translate-x-1/2 translate-y-1/2" viewBox="0 0 200 200">
            <path 
              d="M 200 0 Q 100 100 200 200" 
              stroke="rgba(212, 175, 122, 0.3)" 
              strokeWidth="2" 
              fill="none"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}