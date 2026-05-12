const mongoose = require('mongoose');

const uri = "mongodb+srv://aasthakumari20002_db_user:Task%40123@taskmanagercluster0.0ct7wab.mongodb.net/?appName=TaskManagerCluster0";

mongoose.connect(uri)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  });
