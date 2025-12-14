import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
}

export default function Navigation({ currentPage }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Order Online', href: '#order' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-red-900 shadow-lg' : 'bg-red-900/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="text-3xl font-bold text-amber-400 tracking-tight">
              去你鸭的
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-xl tracking-wide">
                Go Duck Yourself
              </div>
              <div className="text-amber-300 text-xs uppercase tracking-widest">
                Cantonese BBQ
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors duration-200 ${
                  currentPage === link.href.slice(1)
                    ? 'text-amber-400'
                    : 'text-white hover:text-amber-300'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:415-963-1222"
              className="flex items-center space-x-2 bg-amber-500 text-red-900 px-5 py-2.5 rounded-lg font-semibold hover:bg-amber-400 transition-colors duration-200"
            >
              <Phone size={18} />
              <span>(415) 963-1222</span>
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-red-900 border-t border-red-800">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 font-medium transition-colors ${
                  currentPage === link.href.slice(1)
                    ? 'text-amber-400'
                    : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:415-963-1222"
              className="flex items-center space-x-2 bg-amber-500 text-red-900 px-5 py-3 rounded-lg font-semibold justify-center"
            >
              <Phone size={18} />
              <span>(415) 963-1222</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
