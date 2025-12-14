import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="text-3xl font-bold text-amber-400">去你鸭的</div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Go Duck Yourself
            </h3>
            <p className="text-amber-400 font-semibold mb-4">
              Authentic Cantonese BBQ — Roast Duck & More!
            </p>
            <p className="text-stone-400 leading-relaxed">
              Family-owned restaurant serving authentic Cantonese roast duck,
              BBQ pork, and traditional dishes in the heart of San Francisco's
              Bernal Heights neighborhood.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#menu"
                  className="hover:text-amber-400 transition-colors"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#order"
                  className="hover:text-amber-400 transition-colors"
                >
                  Order Online
                </a>
              </li>
              <li>
                <a
                  href="#reservations"
                  className="hover:text-amber-400 transition-colors"
                >
                  Reservations
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-amber-400 transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-amber-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-amber-400 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  439 Cortland Ave
                  <br />
                  San Francisco, CA 94110
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="tel:415-963-1222"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  (415) 963-1222
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="mailto:goduckyourself439@gmail.com"
                  className="text-sm hover:text-amber-400 transition-colors break-all"
                >
                  goduckyourself439@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Instagram size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="https://instagram.com/go_duck_yourself_sf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  @go_duck_yourself_sf
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-stone-500 mb-4 md:mb-0">
            © {currentYear} Go Duck Yourself. All rights reserved.
          </p>
          <p className="text-sm text-stone-500">
            Crafted by the Cheung Brothers
          </p>
        </div>
      </div>
    </footer>
  );
}
