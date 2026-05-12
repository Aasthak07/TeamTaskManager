const mongoose = require('mongoose');

// Trying username 'aasthakumari20002' and password 'Task123'
const uri = "mongodb+srv://aasthakumari20002:Task123@taskmanagercluster0.0ct7wab.mongodb.net/?appName=TaskManagerCluster0";

mongoose.connect(uri)
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully with username 'aasthakumari20002'!");
    process.exit(0);
  })
  .catch(err => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  });
