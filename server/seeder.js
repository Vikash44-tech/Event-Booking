const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');
const User = require('./models/User');
const Booking = require('./models/Booking');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const events = [
  // Technology
  {
    title: 'Global Tech Summit 2026',
    description: 'Join industry leaders for a 3-day exploration of AI, Web3, and the future of technology.',
    date: '2026-06-15',
    time: '09:00 AM',
    venue: 'Silicon Valley Convention Center',
    category: 'Technology',
    price: 299,
    capacity: 5000,
    rating: 4.8,
    whatToExpect: ['AI Workshops', 'Keynote Speeches', 'Networking Dinner'],
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80',
    organizer: 'TechWorld Corp'
  },
  {
    title: 'AI & Robotics Expo',
    description: 'Witness the latest advancements in artificial intelligence and autonomous robotics.',
    date: '2026-06-25',
    time: '10:00 AM',
    venue: 'Future Hall A',
    category: 'Technology',
    price: 150,
    capacity: 2000,
    rating: 4.7,
    whatToExpect: ['Robot Demos', 'AI Ethics Panel', 'Innovation Labs'],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80',
    organizer: 'RoboTech'
  },
  {
    title: 'Web3 & Blockchain Forum',
    description: 'The definitive gathering for decentralized technology enthusiasts and developers.',
    date: '2026-07-05',
    time: '11:00 AM',
    venue: 'Digital Plaza',
    category: 'Technology',
    price: 199,
    capacity: 1500,
    rating: 4.6,
    whatToExpect: ['Crypto Strategy', 'NFT Gallery', 'Smart Contract Workshop'],
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80',
    organizer: 'DecentraConf'
  },

  // Music
  {
    title: 'Neon Nights Music Festival',
    description: 'The ultimate electronic dance music experience featuring world-renowned DJs.',
    date: '2026-07-20',
    time: '06:00 PM',
    venue: 'Sunset Beach Arena',
    category: 'Music',
    price: 89,
    capacity: 10000,
    rating: 4.9,
    whatToExpect: ['Live DJ Sets', 'Laser Light Show', 'Food Stalls'],
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80',
    organizer: 'Vibe Events'
  },
  {
    title: 'Rock Legends Live',
    description: 'A night of pure energy with the greatest rock bands of our generation.',
    date: '2026-08-10',
    time: '07:00 PM',
    venue: 'The Grand Arena',
    category: 'Music',
    price: 120,
    capacity: 15000,
    rating: 4.8,
    whatToExpect: ['Classic Rock Hits', 'Drum Solos', 'VIP Lounge'],
    image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80',
    organizer: 'Rock Nation'
  },
  {
    title: 'Jazz Under The Stars',
    description: 'An intimate evening of smooth melodies and soulful jazz performances.',
    date: '2026-08-25',
    time: '08:00 PM',
    venue: 'Moonlight Gardens',
    category: 'Music',
    price: 55,
    capacity: 500,
    rating: 4.9,
    whatToExpect: ['Saxophone Solos', 'Premium Wine', 'Intimate Seating'],
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80',
    organizer: 'Jazz Society'
  },

  // Sports
  {
    title: 'Championship Finals 2026',
    description: 'Experience the thrill of the season finale as the top teams compete.',
    date: '2026-08-05',
    time: '03:00 PM',
    venue: 'Metro Stadium',
    category: 'Sports',
    price: 150,
    capacity: 60000,
    rating: 4.7,
    whatToExpect: ['Live Match', 'Half-time Show', 'Fan Zone'],
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80',
    organizer: 'Sportz League'
  },
  {
    title: 'Pro Basketball Classic',
    description: 'High-flying dunks and intense action in this mid-season classic.',
    date: '2026-09-10',
    time: '06:00 PM',
    venue: 'Downtown Courts',
    category: 'Sports',
    price: 75,
    capacity: 18000,
    rating: 4.8,
    whatToExpect: ['3-Pointer Contest', 'Mascot Show', 'Player Meet'],
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80',
    organizer: 'Hoops Academy'
  },
  {
    title: 'Extreme X-Games',
    description: 'Adrenaline-pumping action with skateboarding, BMX, and freestyle motocross.',
    date: '2026-09-20',
    time: '01:00 PM',
    venue: 'X-Park Outdoor',
    category: 'Sports',
    price: 45,
    capacity: 5000,
    rating: 4.9,
    whatToExpect: ['Big Air Jumps', 'Skate Demos', 'Interactive Ramps'],
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80',
    organizer: 'X-Adrenaline'
  },

  // Art
  {
    title: 'Modern Art Expo',
    description: 'A curated collection of contemporary masterpieces from rising stars.',
    date: '2026-09-12',
    time: '10:00 AM',
    venue: 'City Gallery of Art',
    category: 'Art',
    price: 25,
    capacity: 1000,
    rating: 4.6,
    whatToExpect: ['Artist Meetups', 'Gallery Tours', 'Interactive Art'],
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80',
    organizer: 'Artistic Hub'
  },
  {
    title: 'Street Photography Workshop',
    description: 'Learn the art of capturing urban life with professional photographers.',
    date: '2026-10-05',
    time: '09:00 AM',
    venue: 'Old Town Square',
    category: 'Art',
    price: 99,
    capacity: 50,
    rating: 4.9,
    whatToExpect: ['Practical Shoot', 'Portfolio Review', 'Editing Tips'],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80',
    organizer: 'Focus Group'
  },
  {
    title: 'Digital Digital Expo',
    description: 'Explore the fusion of technology and art in this digital-first exhibition.',
    date: '2026-10-20',
    time: '11:00 AM',
    venue: 'Neon Space',
    category: 'Art',
    price: 40,
    capacity: 800,
    rating: 4.7,
    whatToExpect: ['VR Art', 'Projection Mapping', 'Digital Murals'],
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80',
    organizer: 'NeoArt'
  }
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    await Event.deleteMany();
    await Booking.deleteMany();
    await User.deleteMany();

    await Event.create(events);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
