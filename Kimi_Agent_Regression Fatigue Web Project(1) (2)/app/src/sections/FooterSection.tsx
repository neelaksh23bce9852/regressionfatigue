import { Microscope, ChartLine, Cog, ChevronUp, Mail, User } from 'lucide-react';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 bg-[#1A1D21] border-t border-[#2D3136]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#DC2626] rounded-lg flex items-center justify-center">
                <span className="font-heading text-xl font-bold text-white">FC</span>
              </div>
              <span className="font-heading text-xl font-bold text-[#E8E9EB]">
                Fatigue Crack Growth
              </span>
            </div>
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              A comprehensive investigation demonstrating fundamental approaches to fatigue crack 
              growth analysis through numerical differentiation and constitutive modeling techniques 
              in linear elastic fracture mechanics.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#E8E9EB] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { id: 'introduction', label: 'Introduction' },
                { id: 'theory', label: 'Theoretical Foundations' },
                { id: 'data', label: 'Experimental Data' },
                { id: 'python', label: 'Python Implementation' },
                { id: 'results', label: 'Results & Analysis' },
                { id: 'ml-concepts', label: 'ML Concepts' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="font-body text-base text-[#A9B4C2] hover:text-[#DC2626] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#E8E9EB] mb-4">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#A9B4C2]">
                <div className="w-10 h-10 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-[#DC2626]" />
                </div>
                <div>
                  <div className="font-caption text-sm text-[#6B7885]">Created By</div>
                  <div className="font-body text-base text-[#E8E9EB]">Mithinti Dilip</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[#A9B4C2]">
                <div className="w-10 h-10 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#DC2626]" />
                </div>
                <div>
                  <div className="font-caption text-sm text-[#6B7885]">Email</div>
                  <a 
                    href="mailto:mithintidilip@gmail.com" 
                    className="font-body text-base text-[#E8E9EB] hover:text-[#DC2626] transition-colors"
                  >
                    mithintidilip@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Topics */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="flex items-center gap-3 text-[#A9B4C2]">
            <div className="w-10 h-10 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
              <Microscope className="w-5 h-5 text-[#DC2626]" />
            </div>
            <span className="font-caption text-sm">Experimental Analysis</span>
          </div>
          <div className="flex items-center gap-3 text-[#A9B4C2]">
            <div className="w-10 h-10 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
              <ChartLine className="w-5 h-5 text-[#DC2626]" />
            </div>
            <span className="font-caption text-sm">Statistical Modeling</span>
          </div>
          <div className="flex items-center gap-3 text-[#A9B4C2]">
            <div className="w-10 h-10 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
              <Cog className="w-5 h-5 text-[#DC2626]" />
            </div>
            <span className="font-caption text-sm">Engineering Applications</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2D3136] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p className="font-body text-sm text-[#6B7885]">
              Linear Regression Approach in Fracture Mechanics
            </p>
            <span className="hidden md:inline text-[#6B7885]">|</span>
            <p className="font-body text-sm text-[#DC2626] font-semibold">
              Made By Mithinti Dilip
            </p>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-[#DC2626] text-white rounded-lg font-body text-sm font-semibold hover:bg-[#B91C1C] transition-colors"
          >
            Back to Top
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
