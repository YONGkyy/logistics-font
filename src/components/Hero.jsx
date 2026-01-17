import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Play, ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToTracking = () => {
    document.getElementById('tracking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }}></div>
        ))}
      </div>
      
      <div className="container hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="badge"
          >
            Trusted Global Logistics Partner
          </motion.span>
          <h1>Moving the World, <span className="highlight">One Shipment</span> at a Time</h1>
          <p>
            Experience seamless, reliable, and fast logistics solutions tailored for your business. 
            From air freight to sea shipping, we handle it all with precision and care.
          </p>
          <div className="cta-group">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-glow"
            >
              Start Tracking <ChevronRight size={20} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="btn btn-play"
            >
              <span className="play-icon"><Play size={20} fill="currentColor" /></span>
              How it works
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hero-stats-card glass-card"
        >
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Support</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>150+</h3>
            <p>Countries</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3>12k+</h3>
            <p>Shipments</p>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="scroll-indicator"
        onClick={scrollToTracking}
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
