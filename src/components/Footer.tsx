import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v2h20V7l-10-5zM4 11v9h3v-6h10v6h3v-9H4zm5 9v-4h6v4H9z" />
                </svg>
              </div>
              <span className="text-2xl font-bold">Acoperișuri Premium</span>
            </div>
            <p className="text-stone-400 leading-relaxed mb-4">
              Soluții complete pentru acoperișuri rezidențiale și comerciale.
              Calitate, experiență și garanții extinse.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-stone-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-stone-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-stone-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Servicii</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Montaj acoperișuri noi
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Renovare acoperișuri
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Reparații și întreținere
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Izolații termice
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Sisteme de jgheaburi
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Link-uri utile</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Despre noi
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Portofoliu proiecte
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Blog și sfaturi
                </a>
              </li>
              <li>
                <a href="#" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Cariere
                </a>
              </li>
              <li>
                <a href="#contact" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <div>
                  <a href="tel:+40721234567" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                    0721 234 567
                  </a>
                  <div className="text-sm text-stone-500">Luni - Vineri, 08:00 - 18:00</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <a href="mailto:contact@acoperisuri-premium.ro" className="text-stone-400 hover:text-orange-500 transition-colors duration-300">
                  contact@acoperisuri-premium.ro
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <div className="text-stone-400">
                  Str. Constructorilor nr. 45<br />
                  București, Sector 3
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-400 text-sm">
              © {currentYear} Acoperișuri Premium. Toate drepturile rezervate.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-stone-400 hover:text-orange-500 text-sm transition-colors duration-300">
                Termeni și condiții
              </a>
              <a href="#" className="text-stone-400 hover:text-orange-500 text-sm transition-colors duration-300">
                Politică de confidențialitate
              </a>
              <a href="#" className="text-stone-400 hover:text-orange-500 text-sm transition-colors duration-300">
                GDPR
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
