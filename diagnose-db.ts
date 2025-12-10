import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function diagnoseLogin() {
    console.log('🔍 DIAGNÓSTICO COMPLETO DO LOGIN\n');
    console.log('='.repeat(50));

    try {
        // 1. Verificar conexão com banco
        console.log('\n📊 1. VERIFICANDO BANCO DE DADOS...');
        await prisma.$connect();
        console.log('✅ Conectado ao banco de dados');

        // 2. Listar todos os usuários
        console.log('\n👥 2. USUÁRIOS NO BANCO:');
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                password: true,
                role: true,
                name: true
            }
        });
        console.log(`Total de usuários: ${users.length}\n`);

        users.forEach((user, index) => {
            console.log(`[${index + 1}] ${user.email}`);
            console.log(`    Nome: ${user.name}`);
            console.log(`    Role: ${user.role}`);
            console.log(`    Senha: "${user.password}"`);
            console.log(`    ID: ${user.id}`);
            console.log('');
        });

        // 3. Verificar usuário de teste específico
        console.log('🔍 3. VERIFICANDO test@lehrer.com:');
        const testUser = await prisma.user.findUnique({
            where: { email: 'test@lehrer.com' }
        });

        if (testUser) {
            console.log('✅ Usuário encontrado!');
            console.log(`   Email: ${testUser.email}`);
            console.log(`   Senha armazenada: "${testUser.password}"`);
            console.log(`   Comparação: "${testUser.password}" === "test123" ? ${testUser.password === 'test123'}`);
        } else {
            console.log('❌ Usuário test@lehrer.com NÃO EXISTE!');
            console.log('Criando agora...');

            const newUser = await prisma.user.create({
                data: {
                    email: 'test@lehrer.com',
                    password: 'test123',
                    name: 'Test Admin',
                    role: 'ADMIN'
                }
            });
            console.log('✅ Usuário criado:', newUser.email);
        }

        // 4. Verificar admin@lehrer.com também
        console.log('\n🔍 4. VERIFICANDO admin@lehrer.com:');
        const adminUser = await prisma.user.findUnique({
            where: { email: 'admin@lehrer.com' }
        });

        if (adminUser) {
            console.log('✅ Usuário encontrado!');
            console.log(`   Email: ${adminUser.email}`);
            console.log(`   Senha armazenada: "${adminUser.password}"`);
        } else {
            console.log('❌ Usuário admin@lehrer.com NÃO EXISTE!');
        }

        console.log('\n' + '='.repeat(50));
        console.log('\n✅ DIAGNÓSTICO COMPLETO!\n');
        console.log('📝 CREDENCIAIS VÁLIDAS:');
        console.log('');

        const validUsers = await prisma.user.findMany({
            where: {
                email: {
                    in: ['test@lehrer.com', 'admin@lehrer.com']
                }
            }
        });

        validUsers.forEach(user => {
            console.log(`📧 ${user.email}`);
            console.log(`🔑 ${user.password}`);
            console.log('');
        });

    } catch (error) {
        console.error('❌ Erro:', error);
    } finally {
        await prisma.$disconnect();
    }
}

diagnoseLogin();
