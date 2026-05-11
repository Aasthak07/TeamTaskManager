require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for Seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Clearing old data...');
    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});

    console.log('Creating Admin Account...');
    const adminPassword = await bcrypt.hash('password', 10);
    const adminUser = new User({
      name: 'Jane Doe',
      email: 'admin@example.com',
      password: adminPassword,
      isAdmin: true
    });
    await adminUser.save();

    console.log('Creating Realistic User Accounts...');
    const userPassword = await bcrypt.hash('password', 10);
    const users = await User.insertMany([
      { name: 'Alice Smith', email: 'alice@example.com', password: userPassword, isAdmin: false },
      { name: 'Bob Johnson', email: 'bob@example.com', password: userPassword, isAdmin: false },
      { name: 'Charlie Lee', email: 'charlie@example.com', password: userPassword, isAdmin: false },
      { name: 'Diana Prince', email: 'diana@example.com', password: userPassword, isAdmin: false }
    ]);

    console.log('Creating Realistic Projects...');
    const p1 = new Project({
      title: 'Q3 Marketing Campaign',
      description: 'Design, launch, and monitor the Q3 digital marketing ad campaign for the new product launch.',
      createdBy: adminUser._id,
      users: [users[0]._id, users[1]._id]
    });
    await p1.save();

    const p2 = new Project({
      title: 'Website Redesign',
      description: 'Complete overhaul of the corporate homepage to improve UX and conversion rates.',
      createdBy: adminUser._id,
      users: [users[1]._id, users[2]._id, users[3]._id]
    });
    await p2.save();

    console.log('Creating Realistic Tasks...');
    const now = new Date();
    
    // Tasks for Q3 Marketing Campaign
    await Task.insertMany([
      {
        title: 'Draft Ad Copy',
        description: 'Write 3 variants of ad copy for Facebook and Google Ads targeting millennials.',
        project: p1._id,
        assignedTo: users[0]._id,
        assignedBy: adminUser._id,
        status: 'Completed',
        priority: 'High',
        dueDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
      },
      {
        title: 'Design Banner Assets',
        description: 'Create 5 banner image variants using Figma based on the approved ad copy.',
        project: p1._id,
        assignedTo: users[1]._id,
        assignedBy: adminUser._id,
        status: 'In Progress',
        priority: 'Medium',
        dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
      }
    ]);

    // Tasks for Website Redesign
    await Task.insertMany([
      {
        title: 'Wireframe Homepage',
        description: 'Create lo-fi wireframes for the new homepage layout emphasizing the call to action.',
        project: p2._id,
        assignedTo: users[2]._id,
        assignedBy: adminUser._id,
        status: 'Completed',
        priority: 'High',
        dueDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
      },
      {
        title: 'Develop Header Component',
        description: 'Implement the responsive navigation header using React and Tailwind CSS.',
        project: p2._id,
        assignedTo: users[1]._id,
        assignedBy: adminUser._id,
        status: 'In Progress',
        priority: 'High',
        dueDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000) // 1 day from now
      },
      {
        title: 'Optimize Images',
        description: 'Compress all SVG and PNG assets to ensure page load speed is under 2 seconds.',
        project: p2._id,
        assignedTo: users[3]._id,
        assignedBy: adminUser._id,
        status: 'Todo',
        priority: 'Low',
        dueDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      }
    ]);

    console.log('Database Seeding Complete with Realistic Data!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
