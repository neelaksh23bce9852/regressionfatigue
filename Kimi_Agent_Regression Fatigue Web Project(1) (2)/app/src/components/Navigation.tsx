import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'theory', label: 'Theory' },
  { id: 'data', label: 'Data' },
  { id: 'python', label: 'Python Code' },
  { id: 'results', label: 'Results' },
  { id: 'analysis', label: 'Analysis' },
  { id: 'ml-concepts', label: 'ML Concepts' },
];

export default function Navigation({ activeSection }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1A1D21]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#DC2626] rounded-lg flex items-center justify-center">
            <span className="font-heading text-xl font-bold text-white">FC</span>
          </div>
          <span className="font-heading text-lg font-bold text-[#E8E9EB] hidden sm:block">
            Fatigue Crack Growth
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-4 py-2 rounded-lg font-body text-sm transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-[#DC2626] text-white font-semibold'
                  : 'text-[#A9B4C2] hover:text-[#E8E9EB] hover:bg-[#2D3136]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-[#E8E9EB] hover:bg-[#2D3136] rounded-lg"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#1A1D21]/98 backdrop-blur-md border-t border-[#2D3136]">
          <div className="px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg font-body text-sm transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-[#DC2626] text-white font-semibold'
                    : 'text-[#A9B4C2] hover:text-[#E8E9EB] hover:bg-[#2D3136]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
