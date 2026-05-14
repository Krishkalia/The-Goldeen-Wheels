const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Event = require('./models/Event');
const Team = require('./models/Team');
const Gallery = require('./models/Gallery');
const Inquiry = require('./models/Inquiry');

dotenv.config();

const cleanupData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for cleanup...');

    // Clear dummy data collections
    const results = await Promise.all([
      Product.deleteMany({}),
      Event.deleteMany({}),
      Team.deleteMany({}),
      Gallery.deleteMany({}),
      Inquiry.deleteMany({})
    ]);

    console.log('--- Cleanup Report ---');
    console.log(`Products removed: ${results[0].deletedCount}`);
    console.log(`Events removed: ${results[1].deletedCount}`);
    console.log(`Team members removed: ${results[2].deletedCount}`);
    console.log(`Gallery items removed: ${results[3].deletedCount}`);
    console.log(`Inquiries removed: ${results[4].deletedCount}`);
    console.log('Categories were PRESERVED as requested.');
    console.log('Admin user was PRESERVED for login.');
    console.log('----------------------');

    console.log('Website is now deployment ready with a clean database.');
    process.exit();
  } catch (err) {
    console.error('Cleanup Failed:', err);
    process.exit(1);
  }
};

cleanupData();
