const mongoose = require('mongoose');
const dotenv = require('dotenv');
const AdminUser = require('./models/AdminUser');
const Category = require('./models/Category');

dotenv.config();

const categories = [
  { 
    name: 'Tractors', 
    order: 1, 
    description: 'High-performance tractors from Escorts Kubota',
    image: 'https://images.unsplash.com/photo-1594913785162-e6786b42dea3?auto=format&fit=crop&q=80&w=1200'
  },
  { 
    name: 'Spare Parts', 
    order: 2, 
    description: 'Genuine spare parts for agricultural machinery',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200'
  },
  { 
    name: 'Implements', 
    order: 3, 
    description: 'Modern agricultural implements',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=1200'
  },
  { 
    name: 'Trolleys', 
    order: 4, 
    description: 'Durable trolleys for agricultural transport',
    image: 'https://images.unsplash.com/photo-1622127202341-318e38870163?auto=format&fit=crop&q=80&w=1200'
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await AdminUser.deleteMany();
    await Category.deleteMany();

    // Create Admin
    const admin = await AdminUser.create({
      username: 'goldenwheels',
      email: 'admin@goldenwheels.com',
      password: 'goldenwheels1',
      role: 'admin'
    });
    console.log('Admin user created: goldenwheels');

    // Create Categories
    await Category.create(categories);
    console.log('Categories created');

    console.log('Data seeding completed successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
