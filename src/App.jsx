import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tracking from './components/Tracking';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Tracking />
      <Services />
      <WhyChooseUs />
      <About />
      <Testimonials />
      <Contact />
      <section className="quote-cta">
        <div className="container">
          <div className="quote-wrapper">
            <h2>Ready to Optimize Your Logistics?</h2>
            <p>Get a personalized quote for your shipping needs today.</p>
            <button className="btn btn-primary btn-large">
              Request a Quote
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
