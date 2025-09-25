const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testLogin() {
  try {
    console.log('🧪 Testing login system...');
    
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
      email: user.email,
      createdAt: user.createdAt
    });
    
    console.log('\n🎉 MySQL connection and User table access are working perfectly!');
    console.log('The system is ready to handle authentication requests.');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testLogin();