import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import EventCard from './EventCard';
import { events } from '../data/eventsData';

const FeaturedEvents = () => {
  const featured = events.slice(0, 3);

  return (
    <section className="py-24 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Don't Miss Out</span>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Featured Events</h2>
            <p className="text-slate-500 mt-4 max-w-xl text-lg">
              Explore the most anticipated events happening across departments this month.
            </p>
          </div>
          <Link 
            to="/events" 
            className="group flex items-center gap-2 text-primary-600 font-bold hover:gap-4 transition-all"
          >
            View All Events
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
