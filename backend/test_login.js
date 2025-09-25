
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function testLogin() {
  try {
    console.log('🧪 Testing login system with existing user...');
    
    // Get the existing user
    const user = await prisma.user.findUnique({
      where: { email: 'newadmin@example.com' }
    });
    
    if (!user) {
      console.log('❌ User not found');
      return;
    }
    
    console.log('✅ User found:', {
      id: user.id,
      email: user.email
    });
    
    // Test login with correct password
    console.log('\n🔐 Testing login with correct password...');
    const testPassword = 'admin123'; // Common admin password
    const isPasswordValid = await bcrypt.compare(testPassword, user.password);
    
    if (isPasswordValid) {
      console.log('✅ Login successful with password:', testPassword);
      
      // Generate token
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'your-secret-key', {
        expiresIn: '1h',
      });
      
      console.log('✅ JWT token generated successfully');
      console.log('Token:', token);
    } else {
      console.log('❌ Login failed - incorrect password');
      console.log('Trying other common passwords...');
      
      // Try other common passwords
      const commonPasswords = ['admin', 'password', '123456', 'qwerty', 'admin123'];
      
      for (const password of commonPasswords) {
        const isValid = await bcrypt.compare(password, user.password);
        if (isValid) {
          console.log('✅ Login successful with password:', password);
          break;
        }
      }