import React from 'react';
import { Plane, Ship, Server, Truck, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: <Plane size={32} />,
    title: 'Air Freight',
    description: 'Fast and reliable air transport solutions for time-sensitive cargo with global coverage.',
    color: '#3b82f6'
  },
  {
    icon: <Ship size={32} />,
    title: 'Ocean Freight',
    description: 'Cost-effective sea shipping for large volumes, including container and bulk cargo.',
    color: '#0ea5e9'
  },
  {
    icon: <Truck size={32} />,
    title: 'Road Transport',
    description: 'Extensive trucking network for door-to-door delivery and regional distribution.',
    color: '#6366f1'
  },
  {
    icon: <Server size={32} />,
    title: 'Warehousing',
    description: 'Secure, climate-controlled storage and advanced inventory management systems.',
    color: '#8b5cf6'
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Cargo Insurance',
    description: 'Comprehensive protection for your shipments against all risks during transit.',
    color: '#a855f7'
  },
  {
    icon: <Globe size={32} />,
    title: 'Customs Brokerage',
    description: 'Expert handling of international regulations and documentation for smooth clearance.',
    color: '#d946ef'
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Our Expertise</span>
          <h2>Comprehensive Logistics Services</h2>
          <p>We offer a wide range of logistics solutions designed to streamline your supply chain and grow your business.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="service-card"
            >
              <div className="icon-box" style={{ '--icon-color': service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#" className="read-more">Learn more <span>→</span></a>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Services;
