import { Shield, FileCheck, Award, CheckCircle2 } from 'lucide-react';

const certifications = [
  {
    icon: FileCheck,
    title: 'Certificare ISO 9001',
    description: 'Sistem de management al calității',
  },
  {
    icon: Shield,
    title: 'Asigurare de răspundere civilă',
    description: 'Protecție completă pentru fiecare proiect',
  },
  {
    icon: Award,
    title: 'Partener oficial Lindab',
    description: 'Autorizați să montăm produse premium',
  },
  {
    icon: CheckCircle2,
    title: 'Certificare meseriași',
    description: 'Echipă cu atestate profesionale',
  },
];

export default function Certifications() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Certificări și garanții
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Lucrăm conform standardelor europene și oferim garanții extinse
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={index}
                className="text-center"
              >
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-10 h-10 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">
                  {cert.title}
                </h3>
                <p className="text-stone-600">
                  {cert.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-stone-900 rounded-xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              Garanțiile noastre
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-stone-800/50 rounded-lg p-6">
                <div className="text-5xl font-bold text-orange-500 mb-2">10</div>
                <div className="text-xl font-semibold text-white mb-2">ani garanție</div>
                <div className="text-stone-400">pentru structură</div>
              </div>

              <div className="bg-stone-800/50 rounded-lg p-6">
                <div className="text-5xl font-bold text-orange-500 mb-2">5</div>
                <div className="text-xl font-semibold text-white mb-2">ani garanție</div>
                <div className="text-stone-400">pentru manoperă</div>
              </div>

              <div className="bg-stone-800/50 rounded-lg p-6">
                <div className="text-5xl font-bold text-orange-500 mb-2">100%</div>
                <div className="text-xl font-semibold text-white mb-2">satisfacție</div>
                <div className="text-stone-400">sau banii înapoi</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
