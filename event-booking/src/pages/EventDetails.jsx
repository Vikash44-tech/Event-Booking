import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, MapPin, Star, Share2, Heart, 
  ChevronLeft, CheckCircle2, Clock, Users,
  Ticket, Info
} from 'lucide-react';
import api from '../api/api';
import { motion } from 'framer-motion';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await api.get(`/events/${id}`);
        if (res.data.success) {
          setEvent(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching event details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-32 px-4">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Event not found</h2>
        <Link to="/events" className="btn-primary">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Banner Section */}
      <div className="relative h-[400px] md:h-[500px]">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <div className="absolute top-28 left-4 md:left-8">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-slate-900 transition-all border border-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        <div className="absolute bottom-8 left-4 md:left-8 right-4 md:right-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-primary-600 px-4 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                  {event.category}
                </span>
                <div className="flex items-center gap-1 text-white bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold">{event.rating} (120+ reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                {event.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-slate-200">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary-400" />
                  <span className="font-medium">{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-400" />
                  <span className="font-medium">{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-400" />
                  <span className="font-medium">{event.venue}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
                <Share2 className="w-6 h-6" />
              </button>
              <button className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
                <Heart className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Info className="text-primary-600" />
                About the Event
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                {event.description}
              </p>
              <div className="flex items-center gap-4 p-6 bg-primary-50 rounded-3xl border border-primary-100">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary-600 shadow-sm">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Organized by {event.organizer}</h4>
                  <p className="text-sm text-slate-500">Official department event with certified organizers.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-primary-600" />
                What to Expect
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.whatToExpect.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Pricing Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 glass-card p-8 rounded-[2.5rem] border border-slate-100 shadow-2xl">
              <div className="mb-8">
                <span className="text-slate-500 font-medium block mb-1">Ticket starting from</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900">₹{event.price}</span>
                  <span className="text-slate-500">/person</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-500">Date</span>
                  <span className="font-bold text-slate-900">{event.date}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-500">Time</span>
                  <span className="font-bold text-slate-900">{event.time}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-500">Venue</span>
                  <span className="font-bold text-slate-900 line-clamp-1">{event.venue}</span>
                </div>
              </div>

              <Link 
                to={`/booking/${event._id || event.id}`}
                className="btn-primary w-full py-4 text-center flex items-center justify-center gap-2 group"
              >
                <Ticket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Book Your Spot Now
              </Link>
              <p className="text-center text-xs text-slate-400 mt-4">
                * Cancellation available up to 24 hours before event.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Mobile Book Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 uppercase font-bold">Total Price</span>
            <span className="text-2xl font-bold text-primary-600 block">₹{event.price}</span>
          </div>
          <Link 
            to={`/booking/${event.id}`}
            className="btn-primary px-8 py-4 flex-1 text-center"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
