import axios from 'axios';

async function testLogin() {
    console.log('🔍 Testando Login...\n');

    const baseURL = 'http://localhost:2301';

    try {
        // Test 1: Check if API is alive
        console.log('1. Verificando se API está online...');
        const healthCheck = await axios.get(`${baseURL}/`).catch(() => null);
        if (!healthCheck) {
            console.log('❌ API não está respondendo na porta 2301');
            console.log('💡 Execute: cd apps/api && npm run start:dev\n');
            return;
        }
        console.log('✅ API está online\n');

        // Test 2: Try to login
        console.log('2. Testando login com test@lehrer.com / test123...');
        const loginResponse = await axios.post(`${baseURL}/auth/login`, {
            email: 'test@lehrer.com',
            password: 'test123'
        });

        console.log('✅ Login bem-sucedido!');
        console.log('Token:', loginResponse.data.access_token.substring(0, 20) + '...');
        console.log('Usuário:', loginResponse.data.user);
        console.log('\n🎉 TUDO FUNCIONANDO!\n');

    } catch (error: any) {
        if (error.response) {
            console.log('❌ Erro no login:', error.response.status);
            console.log('Mensagem:', error.response.data);

            if (error.response.status === 401) {
                console.log('\n🔍 Credenciais inválidas. Verificando banco de dados...');

                // Import prisma client to check
                const { PrismaClient } = await import('@prisma/client');
                const prisma = new PrismaClient();

                const user = await prisma.user.findUnique({
                    where: { email: 'test@lehrer.com' }
                });

                if (user) {
                    console.log('✅ Usuário existe no banco:');
                    console.log('  Email:', user.email);
                    console.log('  Senha (armazenada):', user.password);
                    console.log('  Role:', user.role);

                    if (user.password !== 'test123') {
                        console.log('\n⚠️  PROBLEMA ENCONTRADO!');
                        console.log('A senha no banco NÃO é "test123"');
                        console.log('Atualizando senha...');

                        await prisma.user.update({
                            where: { email: 'test@lehrer.com' },
                            data: { password: 'test123' }
                        });

                        console.log('✅ Senha atualizada para "test123"');
                        console.log('🔄 Tente fazer login novamente!');
                    }
                } else {
                    console.log('❌ Usuário NÃO existe no banco!');
                    console.log('Criando usuário...');

                    await prisma.user.create({
                        data: {
                            email: 'test@lehrer.com',
                            password: 'test123',
                            name: 'Test Admin',
                            role: 'ADMIN'
                        }
                    });

                    console.log('✅ Usuário criado!');
                }

                await prisma.$disconnect();
            }
        } else if (error.request) {
            console.log('❌ API não respondeu');
            console.log('Certifique-se que a API está rodando na porta 2301');
        } else {
            console.log('❌ Erro:', error.message);
        }
    }
}

testLogin();
