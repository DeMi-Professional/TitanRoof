import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Cât durează în medie montajul unui acoperiș?',
    answer: 'Pentru o casă medie (100-150 mp suprafață acoperiș), durata este de 5-7 zile lucrătoare, în funcție de complexitatea construcției și condițiile meteo. Oferim un plan detaliat cu termene clare încă din faza de ofertare.',
  },
  {
    question: 'Ce materiale recomandați pentru acoperișuri?',
    answer: 'Recomandăm în funcție de buget și preferințe: țiglă metalică (raport calitate-preț excellent), țiglă ceramică (durabilitate maximă), tablă falțuită (aspect modern), sau șindrilă bituminoasă (pentru forme complexe). Lucrăm cu producători premium: Lindab, Bilka, Bramac.',
  },
  {
    question: 'Oferiți garanție pentru lucrări?',
    answer: 'Da, oferim garanție de 10 ani pentru structură și 5 ani pentru manoperă. În plus, materialele vin cu garanție de la producător (10-50 ani în funcție de tip). Toate garanțiile sunt puse în scris în contract.',
  },
  {
    question: 'Cum se calculează prețul pentru un acoperiș?',
    answer: 'Prețul depinde de: suprafața acoperișului, tipul de material ales, complexitatea construcției (număr de coșuri, lucarne, unghiuri), și starea structurii existente. Oferim evaluare gratuită și detaliem toate costurile în ofertă.',
  },
  {
    question: 'Lucrați și în afara Bucureștiului?',
    answer: 'Da, realizăm proiecte în toată România. Pentru proiecte în afara Bucureștiului, se pot aplica costuri suplimentare de deplasare, pe care le comunicăm transparent în ofertă.',
  },
  {
    question: 'Ce se întâmplă dacă vremea nu permite lucrul?',
    answer: 'Monitorizăm permanent prognoza meteo și planificăm lucrările în consecință. Dacă apar condiții meteo nefavorabile (ploi abundente, vânturi puternice), întrerupem temporar și reia în condiții optime. Termenul final este ajustat proporțional.',
  },
  {
    question: 'Trebuie să evacuez casa pe perioada lucrărilor?',
    answer: 'Nu este necesar. Lucrările se desfășoară la nivelul acoperișului, iar interiorul casei rămâne accesibil. Recomandăm totuși protejarea obiectelor din pod/mansardă pe perioada lucrărilor.',
  },
  {
    question: 'Oferiți servicii de întreținere?',
    answer: 'Da, oferim contracte de întreținere periodică: curățare jgheaburi, verificare țigle/învelitoare, control și reparații minore. Este recomandat un control anual pentru a prelungi durata de viață a acoperișului.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Întrebări frecvente
          </h2>
          <p className="text-xl text-stone-600">
            Răspunsuri la cele mai comune întrebări
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-stone-50 rounded-lg border border-stone-200 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-100 transition-colors duration-200"
              >
                <span className="font-semibold text-stone-900 text-lg pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-orange-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                <div className="px-6 pb-6 text-stone-700 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg">
          <p className="text-stone-900 font-semibold mb-2">
            Nu găsești răspunsul căutat?
          </p>
          <p className="text-stone-700">
            Contactează-ne telefonic la <a href="tel:+40721234567" className="text-orange-600 hover:text-orange-700 font-semibold">0721 234 567</a> sau
            completează <a href="#contact" className="text-orange-600 hover:text-orange-700 font-semibold">formularul de contact</a> și
            te vom ajuta cu informațiile necesare.
          </p>
        </div>
      </div>
    </section>
  );
}
