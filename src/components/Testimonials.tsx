import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Popescu',
    location: 'București',
    rating: 5,
    text: 'Am renovat acoperișul casei cu ajutorul echipei de la Acoperișuri Premium și sunt extrem de mulțumită! Lucrare rapidă, curată și la un preț corect. Recomand cu încredere!',
  },
  {
    name: 'Ion Marinescu',
    location: 'Cluj-Napoca',
    rating: 5,
    text: 'Profesionalism de la evaluare până la finalizare. Au respectat termenul promis și au lăsat totul curat. Materialele folosite sunt de calitate superioară.',
  },
  {
    name: 'Elena Dumitrescu',
    location: 'Brașov',
    rating: 5,
    text: 'După 3 oferte primite, am ales Acoperișuri Premium pentru raportul calitate-preț. Nu regret! Echipa este serioasă, comunicarea excelentă și rezultatul impecabil.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Ce spun clienții noștri
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Peste 500 de clienți mulțumiți în toată țara
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-stone-200"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>

              <p className="text-stone-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="border-t border-stone-200 pt-4">
                <p className="font-bold text-stone-900">{testimonial.name}</p>
                <p className="text-stone-600 text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-orange-500 rounded-xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Peste 500 de proiecte finalizate cu succes
          </h3>
          <p className="text-xl text-orange-100 mb-6">
            Rating mediu 4.9/5 bazat pe recenziile clienților noștri
          </p>
          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-white text-white" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
