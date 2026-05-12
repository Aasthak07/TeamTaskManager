const mongoose = require('mongoose');

// Testing with 'Task123' as per user's hint about removing '@'
const uri = "mongodb+srv://aasthakumari20002_db_user:Task123@taskmanagercluster0.0ct7wab.mongodb.net/?appName=TaskManagerCluster0";

mongoose.connect(uri)
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully with new password!");
    process.exit(0);
  })
  .catch(err => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  });
