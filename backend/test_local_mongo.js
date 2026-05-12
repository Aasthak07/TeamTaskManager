const mongoose = require('mongoose');

const uri = "mongodb://localhost:27017/taskmanager";

mongoose.connect(uri)
  .then(() => {
    console.log("Local MongoDB Connected Successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("Local MongoDB Connection Error:", err);
    process.exit(1);
  });
