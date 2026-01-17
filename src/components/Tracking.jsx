import React, { useState } from 'react';
import { Search, Package, MapPin, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Tracking = () => {
  const [trackingId, setTrackingId] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackingId.trim()) {
      setShowResult(true);
    }
  };

  return (
    <section id="tracking" className="tracking-section">
      <div className="container">
        <div className="tracking-wrapper glass-card">
          <div className="tracking-header">
            <h2>Track Your Shipment</h2>
            <p>Enter your tracking number below to see the status of your package in real-time.</p>
          </div>
          
          <form className="tracking-form" onSubmit={handleTrack}>
            <div className="input-group">
              <Package className="input-icon" size={24} />
              <input 
                type="text" 
                placeholder="Ex: SLX-123456789" 
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Track Now <Search size={18} />
            </button>
          </form>

          <AnimatePresence>
            {showResult && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="tracking-result"
              >
                <div className="status-timeline">
                  <div className="status-item active">
                    <div className="status-dot"></div>
                    <div className="status-info">
                      <h4>Shipment Picked Up</h4>
                      <div className="status-meta">
                        <span><MapPin size={14} /> Singapore Hub</span>
                        <span><Calendar size={14} /> Oct 12, 2023</span>
                        <span><Clock size={14} /> 10:30 AM</span>
                      </div>
                    </div>
                  </div>
                  <div className="status-item active">
                    <div className="status-dot"></div>
                    <div className="status-info">
                      <h4>In Transit</h4>
                      <div className="status-meta">
                        <span><MapPin size={14} /> International Waters</span>
                        <span><Calendar size={14} /> Oct 14, 2023</span>
                        <span><Clock size={14} /> 02:45 PM</span>
                      </div>
                    </div>
                  </div>
                  <div className="status-item current">
                    <div className="status-dot pulse"></div>
                    <div className="status-info">
                      <h4>Arrived at Destination Port</h4>
                      <p>Processing for customs clearance.</p>
                      <div className="status-meta">
                        <span><MapPin size={14} /> San Francisco, CA</span>
                        <span><Calendar size={14} /> Oct 17, 2023</span>
                        <span><Clock size={14} /> 09:15 AM</span>
                      </div>
                    </div>
                  </div>
                  <div className="status-item pending">
                    <div className="status-dot"></div>
                    <div className="status-info">
                      <h4>Out for Delivery</h4>
                      <div className="status-meta">
                        <span>Pending</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </section>
  );
};

export default Tracking;
