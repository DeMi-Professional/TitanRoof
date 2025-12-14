import { Shield, Clock, Award, Wrench } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Garanție extinsă',
    description: 'Toate lucrările beneficiază de garanție de 10 ani pentru structură și 5 ani pentru manoperă.',
  },
  {
    icon: Clock,
    title: 'Execuție rapidă',
    description: 'Respectăm termenele stabilite. Proiect mediu finalizat în 5-7 zile lucrătoare.',
  },
  {
    icon: Award,
    title: 'Materiale premium',
    description: 'Lucrăm exclusiv cu producători recunoscuți: Lindab, Bilka, Wetterbest, Bramac.',
  },
  {
    icon: Wrench,
    title: 'Echipă certificată',
    description: 'Montatori cu experiență de peste 15 ani și certificări în domeniu.',
  },
];

export default function Benefits() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            De ce să alegi Acoperișuri Premium?
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Calitate superioară, transparență totală și rezultate garantate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-stone-200"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
