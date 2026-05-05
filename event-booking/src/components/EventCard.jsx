import React from 'react';
import { Calendar, MapPin, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EventCard = ({ event }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-600 shadow-sm uppercase tracking-wider">
            {event.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-bold text-slate-800">{event.rating}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1">
            {event.title}
          </h3>
          <p className="text-sm text-slate-500 font-medium">{event.organizer}</p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-slate-600">
            <Calendar className="w-4 h-4 text-primary-500" />
            <span className="text-sm">{event.date} • {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin className="w-4 h-4 text-primary-500" />
            <span className="text-sm line-clamp-1">{event.venue}</span>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block uppercase font-semibold">Ticket Price</span>
            <span className="text-2xl font-bold text-primary-600">₹{event.price}</span>
          </div>
          <Link 
            to={`/events/${event._id || event.id}`}
            className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
