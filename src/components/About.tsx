export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Peste 15 ani de experiență în construcții
            </h2>
            <div className="space-y-4 text-lg text-stone-600 leading-relaxed">
              <p>
                <strong className="text-stone-900">Acoperișuri Premium</strong> este o companie românească
                specializată în montaj, renovare și întreținere acoperișuri pentru case particulare și clădiri comerciale.
              </p>
              <p>
                Am realizat peste 500 de proiecte în întreaga țară, de la acoperișuri clasice din țiglă
                până la sisteme moderne cu panouri sandwich și membrane impermeabile.
              </p>
              <p>
                Echipa noastră este formată din <strong className="text-stone-900">meseriași certificați</strong>,
                cu experiență vastă în domeniu și pasionați de calitatea execuției.
                Ne mândrim cu relații de lungă durată cu clienții noștri, mulți dintre ei ajungând
                să ne recomande prietenilor și familiei.
              </p>
              <p>
                Oferim consultanță gratuită și ne deplasăm pentru evaluarea pe teren,
                pentru a putea oferi cele mai precise și avantajoase soluții.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Lucrări acoperișuri"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                <img
                  src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Materiale premium"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Acoperiș modern"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
                <img
                  src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Echipă profesionistă"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>

            <div className="absolute -bottom-8 -left-8 bg-orange-500 text-white p-8 rounded-lg shadow-xl">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-lg font-semibold">Proiecte finalizate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
