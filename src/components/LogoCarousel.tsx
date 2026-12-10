import brandLogos from "@/assets/brand-logos-extended.png";

const LogoCarousel = () => {
  return (
    <section className="py-12 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 mb-8">
        <p className="text-center text-muted-foreground text-sm uppercase tracking-widest">
          Trusted by Leading Brands
        </p>
      </div>
      <div className="relative group">
        {/* Gradient overlays for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary/50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary/50 to-transparent z-10" />
        
        {/* Scrolling container - pauses on hover */}
        <div className="flex animate-scroll-logos group-hover:[animation-play-state:paused]">
          {/* First set of logos */}
          <div className="flex items-center gap-16 px-8 shrink-0">
            <img
              src={brandLogos}
              alt="Brand logos including TEDx, CNN, MTN, GTBank, FirstBank, Access Bank, Flutterwave, and more"
              className="h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          {/* Duplicate for seamless loop */}
          <div className="flex items-center gap-16 px-8 shrink-0">
            <img
              src={brandLogos}
              alt="Brand logos including TEDx, CNN, MTN, GTBank, FirstBank, Access Bank, Flutterwave, and more"
              className="h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCarousel;
