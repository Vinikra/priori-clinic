import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Technologies from './components/Technologies';
import DentistProfile from './components/DentistProfile';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-on-background font-sans">
      <Header />
      
      <main>
        <Hero />
        <DentistProfile />
        <Technologies />
      </main>

      <Footer />
    </div>
  );
}

export default App;
