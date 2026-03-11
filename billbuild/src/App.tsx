import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Supplies } from './components/Supplies';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { BookingModal } from './components/BookingModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const handleBookService = (serviceName: string) => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onBookNow={() => setIsBookingOpen(true)} />
      <Hero onBookNow={() => setIsBookingOpen(true)} />
      <Services onBookService={handleBookService} />
      <Projects />
      <Supplies />
      <About />
      <Contact />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedService={selectedService}
      />
    </div>
  );
}

export default App;
