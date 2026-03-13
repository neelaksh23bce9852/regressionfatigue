import { ChevronDown, Microscope, ChartLine, Cog } from 'lucide-react';

export default function HeroSection() {
  const scrollToIntroduction = () => {
    const element = document.getElementById('introduction');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[#1A1D21]">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#A9B4C2" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        {/* Abstract crack pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1200 800">
          <path
            d="M600 100 L580 200 L620 300 L590 400 L610 500 L600 700"
            stroke="#DC2626"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M580 200 L500 250 L450 350"
            stroke="#DC2626"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M620 300 L700 320 L750 400"
            stroke="#DC2626"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M590 400 L520 450 L480 550"
            stroke="#DC2626"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M610 500 L680 520 L720 600"
            stroke="#DC2626"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1A1D21]/50 to-[#1A1D21]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="inline-block px-6 py-2 bg-[#DC2626] text-white text-sm font-bold tracking-widest mb-8">
            FRACTURE MECHANICS
          </div>
        </div>

        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-[#E8E9EB] leading-tight mb-8">
          Fatigue Crack
          <br />
          Growth Rate
          <br />
          <span className="text-[#DC2626]">Analysis</span>
        </h1>

        <p className="font-body text-xl sm:text-2xl text-[#A9B4C2] max-w-3xl mx-auto mb-12 leading-relaxed">
          Linear Regression Approach in Fracture Mechanics
          <br />
          <span className="text-base">
            A comprehensive investigation demonstrating fundamental approaches to fatigue crack growth analysis
          </span>
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <div className="flex items-center gap-3 text-[#6B7885]">
            <div className="w-12 h-12 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
              <Microscope className="w-6 h-6 text-[#DC2626]" />
            </div>
            <span className="font-caption text-sm">Experimental Analysis</span>
          </div>
          <div className="flex items-center gap-3 text-[#6B7885]">
            <div className="w-12 h-12 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
              <ChartLine className="w-6 h-6 text-[#DC2626]" />
            </div>
            <span className="font-caption text-sm">Statistical Modeling</span>
          </div>
          <div className="flex items-center gap-3 text-[#6B7885]">
            <div className="w-12 h-12 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
              <Cog className="w-6 h-6 text-[#DC2626]" />
            </div>
            <span className="font-caption text-sm">Engineering Applications</span>
          </div>
        </div>

        <button
          onClick={scrollToIntroduction}
          className="group flex flex-col items-center gap-2 text-[#A9B4C2] hover:text-[#DC2626] transition-colors"
        >
          <span className="font-caption text-sm tracking-wider">EXPLORE</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </button>
      </div>
    </div>
  );
}
