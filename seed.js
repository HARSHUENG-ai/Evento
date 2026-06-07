const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Purana data delete karo
    await Event.deleteMany();
    await User.deleteMany();

    // Admin user banao
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@evento.com',
      password: hashedPassword,
      role: 'admin',
      isVerified: true
    });

    console.log('Admin created:', admin.email);

    // Dummy events
    const events = [
      {
        title: 'Sunburn Music Festival 2025',
        description: 'India ka sabse bada electronic music festival. World class DJs, amazing light shows aur unforgettable experience.',
        date: new Date('2025-12-15'),
        location: 'Pune, Maharashtra',
        price: 2999,
        totalSeats: 500,
        availableSeats: 500,
        image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
        createdBy: admin._id
      },
      {
        title: 'TechConf India 2025',
        description: 'India ki top tech conference. AI, Web3, Cloud aur latest technologies pe expert talks aur workshops.',
        date: new Date('2025-11-20'),
        location: 'Bangalore, Karnataka',
        price: 1499,
        totalSeats: 300,
        availableSeats: 300,
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
        createdBy: admin._id
      },
      {
        title: 'Bollywood Night Live',
        description: 'Top Bollywood singers ke saath ek magical evening. Dance, music aur entertainment ka perfect combo.',
        date: new Date('2025-10-25'),
        location: 'Mumbai, Maharashtra',
        price: 1999,
        totalSeats: 1000,
        availableSeats: 1000,
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
        createdBy: admin._id
      },
      {
        title: 'Stand Up Comedy Night',
        description: 'India ke top comedians ke saath hasne ka ek yaadgar raat. Zakir Khan, Biswa aur aur bhi!',
        date: new Date('2025-10-10'),
        location: 'Delhi, NCR',
        price: 999,
        totalSeats: 200,
        availableSeats: 200,
        image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800',
        createdBy: admin._id
      },
      {
        title: 'Food & Culture Festival',
        description: 'India ke har kone ka khana ek jagah. 100+ food stalls, live cooking shows aur cultural performances.',
        date: new Date('2025-11-05'),
        location: 'Hyderabad, Telangana',
        price: 499,
        totalSeats: 2000,
        availableSeats: 2000,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
        createdBy: admin._id
      },
      {
        title: 'Yoga & Wellness Retreat',
        description: '3 din ka wellness retreat. Morning yoga, meditation, healthy food aur mental peace.',
        date: new Date('2025-12-01'),
        location: 'Rishikesh, Uttarakhand',
        price: 3999,
        totalSeats: 50,
        availableSeats: 50,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
        createdBy: admin._id
      }
    ];

    await Event.insertMany(events);
    console.log('6 Events created successfully!');
    console.log('\n--- Login Credentials ---');
    console.log('Email: admin@evento.com');
    console.log('Password: admin123');
    console.log('-------------------------');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();