import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Supply Chain Director',
    company: 'TechCorp Industries',
    image: '👩‍💼',
    rating: 5,
    text: 'SwiftLogix transformed our international shipping operations. Their real-time tracking and dedicated support team have been game-changers for our business.'
  },
  {
    name: 'Michael Chen',
    role: 'Operations Manager',
    company: 'Global Retail Co.',
    image: '👨‍💼',
    rating: 5,
    text: 'Exceptional service and reliability. We\'ve been using SwiftLogix for 3 years and they consistently exceed our expectations with on-time deliveries.'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Logistics Coordinator',
    company: 'MedSupply Inc.',
    image: '👩‍💻',
    rating: 5,
    text: 'The attention to detail and care they put into handling our sensitive medical equipment shipments is outstanding. Truly a partner we can trust.'
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Client Success Stories</span>
          <h2>Trusted by Industry Leaders</h2>
          <p>See what our clients have to say about their experience with SwiftLogix</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="testimonial-card"
            >
              <div className="quote-icon">
                <Quote size={40} />
              </div>
              
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="testimonial-text">{testimonial.text}</p>

              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.image}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                  <p className="company">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
