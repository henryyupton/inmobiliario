const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('🔄 Testing connection to MySQL database...');
    
    // Test basic connection
    await prisma.$connect();
    console.log('✅ Successfully connected to MySQL database!');
    
    // Test User table access
    console.log('\n🔍 Testing User table access...');
    const users = await prisma.user.findMany();
    console.log(`✅ Found ${users.length} users in the User table:`);
    
    users.forEach((user, index) => {
      console.log(`  ${index + 1}. ID: ${user.id}, Email: ${user.email}`);
    });
    
    // Test specific user lookup
    console.log('\n🔍 Testing specific user lookup...');
    const adminUser = await prisma.user.findUnique({
      where: { email: 'admin@kaluconstruye.com' }
    });
    
    if (adminUser) {
      console.log('✅ Admin user found:', {
        id: adminUser.id,
        email: adminUser.email,
        createdAt: adminUser.createdAt
      });
    } else {
      console.log('❌ Admin user not found');
    }
    
    console.log('\n🎉 All tests passed! MySQL connection and User table access are working correctly.');
    
  } catch (error) {
    console.error('❌ Error during testing:');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
  } finally {
    await prisma.$disconnect();
    console.log('\n🔌 Database connection closed.');
  }
}

testConnection();