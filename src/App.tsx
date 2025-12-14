import Hero from './components/Hero';
import Benefits from './components/Benefits';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Certifications from './components/Certifications';
import ContactForm from './components/ContactForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Benefits />
      <About />
      <Gallery />
      <Testimonials />
      <Certifications />
      <ContactForm />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
