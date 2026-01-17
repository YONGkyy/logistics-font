import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const features = [
  'Real-time GPS tracking on all shipments',
  'Automated customs clearance',
  'AI-powered route optimization',
  'Carbon footprint reporting',
  'Dedicated account manager',
  '24/7 customer support',
  'Flexible payment terms',
  'Insurance coverage included'
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-section">
      <div className="container">
        <div className="why-choose-wrapper">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="why-choose-content"
          >
            <span className="subtitle">Why Choose SwiftLogix</span>
            <h2>The Smart Choice for Modern Logistics</h2>
            <p>
              We combine decades of logistics expertise with cutting-edge technology 
              to deliver solutions that are faster, smarter, and more reliable than 
              traditional shipping methods.
            </p>

            <div className="features-list">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="feature-item"
                >
                  <CheckCircle2 size={20} className="check-icon" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <button className="btn btn-primary">
              Get Started Today <ArrowRight size={18} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="why-choose-image"
          >
            <img src="/warehouse.png" alt="Modern Warehouse" />
            <div className="image-badge glass-card">
              <h3>ISO 9001</h3>
              <p>Certified Quality</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
