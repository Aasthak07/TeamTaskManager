const mongoose = require('mongoose');
require('dotenv').config();

console.log("Connecting to:", process.env.MONGODB_URI.replace(/:([^@]+)@/, ":****@")); // Hide password in logs

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("SUCCESS: MongoDB Atlas Connected!");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAILURE:", err.message);
    process.exit(1);
  });
