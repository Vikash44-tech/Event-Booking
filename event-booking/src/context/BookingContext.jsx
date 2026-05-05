import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from './AuthContext';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchBookings();
    } else {
      setBookings([]);
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings/mybookings');
      if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  const addBooking = async (bookingData) => {
    try {
      const res = await api.post('/bookings', bookingData);
      if (res.data.success) {
        setBookings([...bookings, res.data.data]);
        return res.data.data;
      }
    } catch (err) {
      console.error('Error adding booking:', err);
      return null;
    }
  };

  const getUserBookings = (userId) => {
    return bookings;
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, getUserBookings, fetchBookings }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);
