import { Phone } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/80 to-stone-900/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:px-8 w-full">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Acoperișuri care
            <span className="block text-orange-500">durează o viață</span>
          </h1>

          <p className="text-xl md:text-2xl text-stone-200 mb-12 leading-relaxed">
            Peste 15 ani de experiență în montaj și renovare acoperișuri.
            Echipă certificată, garanție extinsă și rezultate impecabile.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToContact}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Cere ofertă gratuită
            </button>

            <a
              href="tel:+40721234567"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 border-2 border-white/30 flex items-center justify-center gap-3"
            >
              <Phone className="w-5 h-5" />
              0746 541 355
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
