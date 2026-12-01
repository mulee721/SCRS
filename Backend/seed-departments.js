/**
 * Seed Departments Data into MongoDB Atlas
 * Run: node seed-departments.js
 * 
 * This script creates initial departments to enable student registration
 */

const mongoose = require('mongoose');
require('dotenv').config();

const departmentSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true, index: true },
  name: { type: String, required: true },
  headId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lecturer' },
  description: String,
  phoneNumber: String,
  officeLocation: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Department = mongoose.model('Department', departmentSchema, 'departments');

const seedDepartments = [
  {
    code: 'CS',
    name: 'Computer Science',
    description: 'Study of computer science and programming',
    phoneNumber: '+251911234567',
    officeLocation: 'Building A, Floor 1',
  },
  {
    code: 'ENG',
    name: 'Engineering',
    description: 'Engineering and technology programs',
    phoneNumber: '+251911234568',
    officeLocation: 'Building B, Floor 2',
  },
  {
    code: 'BUS',
    name: 'Business',
    description: 'Business administration and management',
    phoneNumber: '+251911234569',
    officeLocation: 'Building C, Floor 3',
  },
  {
    code: 'SCI',
    name: 'Science',
    description: 'Natural sciences and research',
    phoneNumber: '+251911234570',
    officeLocation: 'Building D, Floor 1',
  },
  {
    code: 'ART',
    name: 'Arts & Humanities',
    description: 'Arts, humanities, and social sciences',
    phoneNumber: '+251911234571',
    officeLocation: 'Building E, Floor 2',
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
    console.log('✅ Connected successfully');

    // Check existing departments
    const existing = await Department.countDocuments();
    console.log(`📊 Found ${existing} existing department(s)`);

    if (existing > 0) {
      console.log('⚠️  Departments already exist. Skipping seed.');
      await mongoose.disconnect();
      return;
    }

    // Insert seed data
    console.log(`\n📝 Creating ${seedDepartments.length} departments...`);
    const result = await Department.insertMany(seedDepartments);
    console.log(`✅ Successfully created ${result.length} departments:\n`);

    result.forEach((dept) => {
      console.log(`   • ${dept.code} - ${dept.name}`);
    });

    console.log('\n✨ Seed complete! Departments are now available for registration.');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
