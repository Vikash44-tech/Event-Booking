import React from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-50"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-primary-500/20 text-primary-300 border border-primary-500/30 text-sm font-semibold mb-6 backdrop-blur-sm">
            Event Ticket Booking Made Easy
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Book Your Spot, Be Part of the <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-primary-200">Experience</span>
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            Discover internal department events, workshops, and fests. Secure your tickets in seconds.
          </p>
        </motion.div>

        {/* Search Bar UI */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-2 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-2 max-w-4xl mx-auto"
        >
          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full md:w-auto border-b md:border-b-0 md:border-r border-slate-100">
            <Search className="text-primary-500 w-5 h-5 flex-shrink-0" />
            <input 
              type="text" 
              placeholder="Search for events, departments..." 
              className="w-full outline-none text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div className="flex-1 hidden md:flex items-center gap-3 px-6 py-3 border-r border-slate-100">
            <MapPin className="text-primary-500 w-5 h-5 flex-shrink-0" />
            <span className="text-slate-500 whitespace-nowrap">All Venues</span>
          </div>
          <div className="flex-1 hidden md:flex items-center gap-3 px-6 py-3">
            <Calendar className="text-primary-500 w-5 h-5 flex-shrink-0" />
            <span className="text-slate-500 whitespace-nowrap">Any Date</span>
          </div>
          <button 
            onClick={() => navigate('/events')}
            className="w-full md:w-auto btn-primary whitespace-nowrap"
          >
            Search Events
          </button>
        </motion.div>

        {/* Stats/Quick Links */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-white/80"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">50+</span>
            <span className="text-sm">Weekly Events</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/20 px-8">
            <span className="text-2xl font-bold text-white">10k+</span>
            <span className="text-sm">Happy Students</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">15+</span>
            <span className="text-sm">Departments</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
