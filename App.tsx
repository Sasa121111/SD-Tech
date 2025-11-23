import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ResultsChart from './components/ResultsChart';
import ContactAI from './components/ContactAI';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-sd-900 text-slate-50 selection:bg-sd-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ResultsChart />
        <ContactAI />
      </main>
      <Footer />
    </div>
  );
}

export default App;