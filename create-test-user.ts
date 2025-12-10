import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function createTestUser() {
    console.log('Creating test user...');

    // Delete test user if exists
    await prisma.user.deleteMany({
        where: {
            email: 'test@lehrer.com'
        }
    });

    // Create simple test user
    const user = await prisma.user.create({
        data: {
            email: 'test@lehrer.com',
            password: 'test123',
            name: 'Test User',
            role: 'ADMIN',
        },
    });

    console.log('✅ Test user created:', user);
    console.log('\n📧 Email: test@lehrer.com');
    console.log('🔑 Password: test123');

    await prisma.$disconnect();
}

createTestUser();
