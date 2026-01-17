import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Get In Touch</span>
          <h2>Let's Start Your Logistics Journey</h2>
          <p>Have questions? Our team is ready to help you find the perfect shipping solution.</p>
        </div>

        <div className="contact-wrapper">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form-container"
          >
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john.doe@company.com" />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="+1 (555) 000-0000" />
              </div>

              <div className="form-group">
                <label>Service Interested In</label>
                <select>
                  <option>Select a service</option>
                  <option>Air Freight</option>
                  <option>Ocean Freight</option>
                  <option>Road Transport</option>
                  <option>Warehousing</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="Tell us about your shipping needs..."></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <div className="info-card glass-card">
              <h3>Contact Information</h3>
              <p>Reach out to us through any of these channels</p>

              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4>Visit Us</h4>
                    <p>123 Logistics Way, Suite 500<br />San Francisco, CA 94105</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4>Call Us</h4>
                    <p>+1 (800) 555-LOGI<br />Mon-Fri, 8AM-6PM PST</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4>Email Us</h4>
                    <p>support@swiftlogix.com<br />sales@swiftlogix.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-placeholder">
              <img src="/network.png" alt="Global Network" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
