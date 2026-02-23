export function VideoSection() {
  return (
    <section className="relative h-[70vh] md:h-screen overflow-hidden z-10 bg-[#20232a]">
      {/* Video background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-aerial-view-of-dallas-skyline-9090/1080p.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-transparent to-zinc-950/50"></div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-6">
          <div className="inline-block px-6 py-2 border border-[#D4AF7A]/50 backdrop-blur-sm bg-zinc-950/30 mb-6">
            <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Dallas, Texas</span>
          </div>
          <h2 className="text-white text-4xl md:text-6xl mb-6">
            Proudly Serving
            <br />
            <span className="text-[#D4AF7A] italic">The Heart of Dallas</span>
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-[#D4AF7A]"></div>
            <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
            <div className="w-16 h-px bg-[#D4AF7A]"></div>
          </div>
        </div>
      </div>

      {/* Bottom border decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF7A]/50 to-transparent"></div>
    </section>
  );
}