import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Calendar, MapPin, Ticket, User, 
  Phone, Plus, Minus, CreditCard,
  ChevronLeft
} from 'lucide-react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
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
        console.error('Error fetching event for booking:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const [ticketCount, setTicketCount] = useState(1);
  const [phone, setPhone] = useState('');
  
  const totalPrice = event ? event.price * ticketCount : 0;
  const platformFee = 20;
  const finalAmount = totalPrice + platformFee;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!event) return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-32 px-4">
      <h2 className="text-3xl font-bold text-slate-900 mb-4">Event not found</h2>
      <Link to="/events" className="btn-primary">Back to Events</Link>
    </div>
  );

  const handleBooking = (e) => {
    e.preventDefault();
    // In a real app, we'd validate here
    navigate('/payment', { 
      state: { 
        event, 
        ticketCount, 
        phone, 
        finalAmount,
        totalPrice
      } 
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-8 font-bold"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Event Details
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl">
              <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{event.title}</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium line-clamp-1">{event.venue}</span>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-500">Ticket Price</span>
                    <span className="font-bold text-slate-900">₹{event.price}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-500">Quantity</span>
                    <span className="font-bold text-slate-900">x{ticketCount}</span>
                  </div>
                  <div className="flex justify-between items-center text-xl font-bold text-primary-600 mt-4">
                    <span>Total</span>
                    <span>₹{totalPrice}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-600 rounded-[2rem] p-8 text-white shadow-xl shadow-primary-500/20">
              <div className="flex items-center gap-3 mb-4">
                <Ticket className="w-6 h-6" />
                <h3 className="text-lg font-bold">Booking Perks</h3>
              </div>
              <ul className="space-y-3 text-primary-100 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  Instant QR code ticket
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  Digital certificate for technical events
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  Priority entry at the venue
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Confirm Details</h2>
              
              <form onSubmit={handleBooking} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                      <input 
                        type="text"
                        disabled
                        value={user?.fullName || 'Student Guest'}
                        className="input-field pl-12 bg-slate-50 cursor-not-allowed opacity-75"
                      />
                    </div>
                    <p className="text-xs text-slate-400 ml-1">Linked to your registered account.</p>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                      <input 
                        type="tel"
                        required
                        placeholder="+91 00000 00000"
                        className="input-field pl-12"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-700 ml-1">Number of Tickets</label>
                  <div className="flex items-center gap-6 bg-slate-50 w-fit p-2 rounded-2xl border border-slate-100">
                    <button 
                      type="button"
                      onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                      className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-slate-600 hover:text-primary-600 shadow-sm active:scale-95 transition-all"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-2xl font-bold text-slate-900 min-w-[2rem] text-center">{ticketCount}</span>
                    <button 
                      type="button"
                      onClick={() => setTicketCount(Math.min(10, ticketCount + 1))}
                      className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-slate-600 hover:text-primary-600 shadow-sm active:scale-95 transition-all"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 ml-1">Max 10 tickets per booking.</p>
                </div>

                <div className="bg-slate-50 p-8 rounded-3xl space-y-4 border border-slate-100">
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Base Amount</span>
                    <span className="font-bold">₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Platform Fee</span>
                    <span className="font-bold">₹{platformFee}</span>
                  </div>
                  <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-lg font-bold text-slate-900">Total Amount</span>
                    <span className="text-3xl font-extrabold text-primary-600">₹{finalAmount}</span>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full py-5 flex items-center justify-center gap-3 text-lg group">
                  <CreditCard className="w-6 h-6" />
                  Proceed to Payment
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple ArrowRight icon for the button
const ArrowRight = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export default Booking;
