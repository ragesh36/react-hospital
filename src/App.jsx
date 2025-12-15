import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Founder from './components/Founder';
import Doctors from './components/Doctors';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Founder />
      <Doctors />
      <AppointmentForm />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
