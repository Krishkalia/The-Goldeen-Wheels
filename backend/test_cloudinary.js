require('dotenv').config();
const cloudinary = require('./config/cloudinary');

async function testCloudinary() {
  try {
    const result = await cloudinary.api.ping();
    console.log('Cloudinary Connection Successful:', result);
  } catch (err) {
    console.error('Cloudinary Connection Failed:', err);
  }
}

testCloudinary();
