import { AsaasProvider } from './apps/api/src/payments/asaas.provider';

async function verify() {
    const provider = new AsaasProvider();

    console.log('--- Testing Split Calculation ---');
    const price = 100.00;
    const platformPct = 15; // 15%

    const split = provider.calculateSplit(price, platformPct);

    console.log(`Lesson Price: R$ ${price.toFixed(2)}`);
    console.log(`Platform %: ${platformPct}%`);
    console.log(`Platform Gross: R$ ${(price * platformPct / 100).toFixed(2)}`);
    console.log(`Asaas Fee (Fixed): R$ 1.99`);
    console.log(`Platform Net (Expected ~13.01): R$ ${split.platformFee.toFixed(2)}`);
    console.log(`Instructor Amount (Expected 85.00): R$ ${split.instructorAmount.toFixed(2)}`);

    if (split.platformFee !== 13.01 || split.instructorAmount !== 85.00) {
        console.error('❌ Split calculation FAILED');
    } else {
        console.log('✅ Split calculation PASSED');
    }

    console.log('\n--- Testing Charge Creation ---');
    const pix = await provider.createPixCharge('lesson_123', price);
    console.log('Pix Charge:', pix);

    if (pix.id.startsWith('pay_') && pix.qrCode) {
        console.log('✅ Pix creation PASSED');
    } else {
        console.error('❌ Pix creation FAILED');
    }
}

verify();
