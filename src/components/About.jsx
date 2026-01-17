import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe2, TrendingUp, Shield, Clock } from 'lucide-react';

const stats = [
  { icon: <Globe2 size={28} />, value: '150+', label: 'Countries Served' },
  { icon: <Users size={28} />, value: '5000+', label: 'Happy Clients' },
  { icon: <Award size={28} />, value: '25+', label: 'Industry Awards' },
  { icon: <TrendingUp size={28} />, value: '99.8%', label: 'On-Time Delivery' }
];

const values = [
  {
    icon: <Shield size={32} />,
    title: 'Security First',
    description: 'End-to-end cargo protection with comprehensive insurance and real-time monitoring.'
  },
  {
    icon: <Clock size={32} />,
    title: 'Time Efficiency',
    description: 'Optimized routes and processes ensure your shipments arrive exactly when needed.'
  },
  {
    icon: <Globe2 size={32} />,
    title: 'Global Reach',
    description: 'Extensive network spanning 6 continents with local expertise everywhere.'
  }
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Stats Section */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="stat-card glass-card"
            >
              <div className="stat-icon">{stat.icon}</div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* About Content */}
        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-text"
          >
            <span className="subtitle">About SwiftLogix</span>
            <h2>Pioneering the Future of Global Logistics</h2>
            <p>
              Since 2012, SwiftLogix has been at the forefront of logistics innovation, 
              combining cutting-edge technology with unparalleled service excellence. 
              Our mission is simple: to make global shipping seamless, transparent, and reliable.
            </p>
            <p>
              With a team of over 10,000 logistics professionals and a network spanning 
              150+ countries, we handle everything from small parcels to large-scale 
              industrial shipments with the same dedication and precision.
            </p>
            <button className="btn btn-primary">Learn More About Us</button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-image"
          >
            <img src="/team.png" alt="SwiftLogix Team" />
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="values-section">
          <div className="section-header">
            <span className="subtitle">Our Core Values</span>
            <h2>What Drives Us Forward</h2>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="value-card"
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
