import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Solicită o ofertă gratuită
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Completează formularul și te contactăm în maxim 24 de ore
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-stone-900 text-white rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-6">Contactează-ne direct</h3>

              <div className="space-y-6">
                <a
                  href="tel:+40721234567"
                  className="flex items-start gap-4 hover:text-orange-500 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Telefon</div>
                    <div className="text-stone-300">0721 234 567</div>
                    <div className="text-sm text-stone-400">Luni - Vineri: 08:00 - 18:00</div>
                  </div>
                </a>

                <a
                  href="mailto:contact@acoperisuri-premium.ro"
                  className="flex items-start gap-4 hover:text-orange-500 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <div className="text-stone-300">contact@acoperisuri-premium.ro</div>
                    <div className="text-sm text-stone-400">Răspundem în 24h</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Sediu</div>
                    <div className="text-stone-300">Str. Constructorilor nr. 45</div>
                    <div className="text-stone-300">București, Sector 3</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orange-100 border-l-4 border-orange-500 p-6 rounded-lg">
              <p className="text-stone-900 font-semibold mb-2">
                Program vizită la sediu
              </p>
              <p className="text-stone-700">
                Poți veni la sediul nostru pentru consultanță gratuită.
                Te rugăm să programezi întâlnirea telefonic în prealabil.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Send className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">
                  Mulțumim pentru solicitare!
                </h3>
                <p className="text-stone-600 text-lg">
                  Te vom contacta în maxim 24 de ore.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-stone-900 mb-2">
                    Nume complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="Ion Popescu"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-stone-900 mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="0721 234 567"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-stone-900 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="ion.popescu@email.ro"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-stone-900 mb-2">
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Descrie pe scurt proiectul tău..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Trimite solicitarea
                </button>

                <p className="text-sm text-stone-600 text-center">
                  * Câmpuri obligatorii
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
