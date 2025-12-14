import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    before: 'https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Renovare acoperiș casă familială',
    location: 'București, Sector 1',
  },
  {
    before: 'https://images.pexels.com/photos/186078/pexels-photo-186078.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Acoperiș nou casă cu mansardă',
    location: 'Cluj-Napoca',
  },
  {
    before: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/164522/pexels-photo-164522.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Montaj țiglă metalică',
    location: 'Brașov',
  },
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBefore, setShowBefore] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
    setShowBefore(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setShowBefore(false);
  };

  const currentProject = projects[currentIndex];

  return (
    <section className="py-20 bg-stone-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Proiectele noastre
          </h2>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            Transformăm acoperișuri vechi în construcții moderne și durabile
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
            <img
              src={showBefore ? currentProject.before : currentProject.after}
              alt={currentProject.title}
              className="w-full h-full object-cover"
            />

            <div className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg font-semibold">
              {showBefore ? 'Înainte' : 'După'}
            </div>

            <button
              onClick={() => setShowBefore(!showBefore)}
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-xl"
            >
              {showBefore ? 'Vezi după' : 'Vezi înainte'}
            </button>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-stone-900 p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-stone-900 p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="mt-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              {currentProject.title}
            </h3>
            <p className="text-stone-300 text-lg">
              {currentProject.location}
            </p>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setShowBefore(false);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-orange-500 w-8' : 'bg-stone-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
