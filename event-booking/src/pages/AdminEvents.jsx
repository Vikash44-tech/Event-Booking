import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Search, 
  Calendar, MapPin, Tag, ArrowRight,
  X, Save, Info, Image as ImageIcon
} from 'lucide-react';
import api from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '', description: '', date: '', time: '', 
    venue: '', category: '', price: '', capacity: '', 
    image: '', organizer: '', whatToExpect: ''
  });

  const fetchEvents = async () => {
    try {
      const res = await api.get('/admin/events');
      setEvents(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      price: Number(formData.price),
      capacity: Number(formData.capacity),
      whatToExpect: formData.whatToExpect.split(',').map(s => s.trim())
    };

    try {
      if (editingEvent) {
        await api.put(`/admin/events/${editingEvent._id}`, data);
      } else {
        await api.post('/admin/events', data);
      }
      setIsModalOpen(false);
      setEditingEvent(null);
      setFormData({
        title: '', description: '', date: '', time: '', 
        venue: '', category: '', price: '', capacity: '', 
        image: '', organizer: '', whatToExpect: ''
      });
      fetchEvents();
    } catch (err) {
      alert('Error saving event');
    }
  };

  const deleteEvent = async (id) => {
    if (window.confirm('Delete this event?')) {
      await api.delete(`/admin/events/${id}`);
      fetchEvents();
    }
  };

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-600"></div></div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Manage Events</h1>
          <p className="text-slate-500">Create and organize your platform experiences.</p>
        </div>
        <button 
          onClick={() => { 
            setEditingEvent(null); 
            setFormData({
              title: '', description: '', date: '', time: '', 
              venue: '', category: '', price: '', capacity: '', 
              image: '', organizer: '', whatToExpect: ''
            });
            setIsModalOpen(true); 
          }}
          className="bg-primary-600 text-white font-bold py-4 px-8 rounded-2xl flex items-center gap-2 shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all"
        >
          <Plus className="w-5 h-5" /> Add New Event
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <div className="relative w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" placeholder="Search events..."
              className="w-full pl-12 pr-6 py-3 rounded-xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{filteredEvents.length} Events Total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Event Detail</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Date/Time</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Pricing</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredEvents.map(event => (
                <tr key={event._id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <img src={event.image} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                      <div>
                        <div className="font-extrabold text-slate-900">{event.title}</div>
                        <div className="text-xs text-primary-600 font-bold">{event.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="text-sm font-bold text-slate-700">{event.date}</div>
                    <div className="text-xs text-slate-400">{event.time}</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="text-lg font-black text-slate-900">₹{event.price}</div>
                    <div className="text-[10px] font-bold text-slate-400">PER TICKET</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => {
                        setEditingEvent(event);
                        setFormData({...event, whatToExpect: event.whatToExpect.join(', ')});
                        setIsModalOpen(true);
                      }} className="p-3 text-blue-500 hover:bg-blue-50 rounded-xl transition-colors">
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button onClick={() => deleteEvent(event._id)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
            >
              <div className="flex items-center justify-between p-8 border-b border-slate-100">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {editingEvent ? 'Edit Event Details' : 'Create New Event'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 overflow-y-auto max-h-[calc(90vh-160px)] grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Event Title</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="e.g. Annual Music Fest"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Category</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="Technology, Music, etc."
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Description</label>
                  <textarea 
                    required rows="3"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all resize-none"
                    placeholder="Event details..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Date</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="2026-06-15"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Time</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="10:00 AM"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Venue</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="Main Hall"
                    value={formData.venue}
                    onChange={(e) => setFormData({...formData, venue: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Price (₹)</label>
                  <input 
                    type="number" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Capacity</label>
                  <input 
                    type="number" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    value={formData.capacity}
                    onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Organizer</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    value={formData.organizer}
                    onChange={(e) => setFormData({...formData, organizer: e.target.value})}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Image URL</label>
                  <input 
                    type="url" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="https://images.unsplash.com/..."
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">What to Expect (Comma separated)</label>
                  <input 
                    type="text" required
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20 transition-all"
                    placeholder="Networking, Lunch, Keynote"
                    value={formData.whatToExpect}
                    onChange={(e) => setFormData({...formData, whatToExpect: e.target.value})}
                  />
                </div>

                <div className="md:col-span-2 pt-4">
                  <button type="submit" className="bg-primary-600 text-white font-bold w-full py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20">
                    <Save className="w-6 h-6" />
                    {editingEvent ? 'Update Event' : 'Create Event'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminEvents;
