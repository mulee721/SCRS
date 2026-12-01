/**
 * Seed Test Users for Different Dashboards
 * Run: node seed-users.js
 * 
 * Creates test users for Admin, Lecturer, and Student roles
 */

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  password: { type: String, required: true },
  username: { type: String, required: true },
  role: { type: String, enum: ['admin', 'lecturer', 'student'], default: 'student' },
  refId: mongoose.Schema.Types.ObjectId,
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema, 'users');

const testUsers = [
  {
    email: 'admin@university.edu',
    username: 'admin',
    password: 'Admin@123456',
    role: 'admin',
  },
  {
    email: 'lecturer@university.edu',
    username: 'lecturer',
    password: 'Lecturer@123456',
    role: 'lecturer',
  },
  {
    email: 'student@university.edu',
    username: 'student',
    password: 'Student@123456',
    role: 'student',
  },
];

async function seed() {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI not found in .env');
    }

    console.log('🔗 Connecting to MongoDB Atlas...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected successfully\n');

    // Check existing users
    const existing = await User.countDocuments();
    console.log(`📊 Found ${existing} existing user(s)\n`);

    if (existing > 0) {
      console.log('⚠️  Users already exist. Clearing old test users...');
      await User.deleteMany({ role: { $in: ['admin', 'lecturer', 'student'] } });
      console.log('✅ Cleared old test users\n');
    }

    // Hash passwords and insert
    console.log('📝 Creating test users...\n');
    const usersToCreate = [];

    for (const user of testUsers) {
      const hashedPassword = await bcrypt.hash(user.password, 12);
      usersToCreate.push({
        ...user,
        password: hashedPassword,
      });
    }

    const result = await User.insertMany(usersToCreate);

    console.log('✅ Test Users Created Successfully:\n');
    console.log('═══════════════════════════════════════════════════════════\n');

    result.forEach((user, index) => {
      const originalUser = testUsers[index];
      console.log(`${index + 1}. ${user.role.toUpperCase()} DASHBOARD`);
      console.log(`   Email:    ${originalUser.email}`);
      console.log(`   Password: ${originalUser.password}`);
      console.log(`   Role:     ${user.role}`);
      console.log('');
    });

    console.log('═══════════════════════════════════════════════════════════\n');
    console.log('🔗 Login at: http://localhost:8081/login\n');
    console.log('📌 IMPORTANT:\n');
    console.log('   • Admin can manage departments, courses, students, and lecturers');
    console.log('   • Lecturer can view class rosters and enter grades');
    console.log('   • Student can browse courses and register\n');
    console.log('✨ All dashboards are now ready to use!\n');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
