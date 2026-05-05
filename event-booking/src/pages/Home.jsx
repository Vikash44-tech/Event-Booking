import React from 'react';
import Hero from '../components/Hero';
import FeaturedEvents from '../components/FeaturedEvents';
import { motion } from 'framer-motion';
import { Calendar, Shield, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-primary-500" />,
      title: 'Instant Booking',
      desc: 'Get your tickets in seconds with our optimized booking flow.'
    },
    {
      icon: <Shield className="w-6 h-6 text-primary-500" />,
      title: 'Secure Access',
      desc: 'All bookings are verified and linked to your student ID.'
    },
    {
      icon: <Calendar className="w-6 h-6 text-primary-500" />,
      title: 'Event Reminders',
      desc: 'Never miss an event with our automatic email and push notifications.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mb-6">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedEvents />

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[3rem] overflow-hidden bg-primary-600 px-8 py-16 text-center text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-700/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Experience More?</h2>
              <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto">
                Join thousands of students and faculty members who are discovering amazing events every day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => navigate('/events')}
                  className="bg-white text-primary-600 font-bold py-4 px-10 rounded-full hover:bg-primary-50 transition-colors shadow-xl active:scale-95"
                >
                  Browse All Events
                </button>
                <button 
                  onClick={() => navigate('/signup')}
                  className="bg-primary-700 text-white font-bold py-4 px-10 rounded-full border border-primary-500 hover:bg-primary-800 transition-colors active:scale-95"
                >
                  Register as Organizer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
