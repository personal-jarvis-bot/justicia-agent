import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';
import * as fs from 'fs';
import * as path from 'path';

const pk = generatePrivateKey();
const account = privateKeyToAccount(pk);

console.log(`\n🆕 Generated new Agent Wallet:`);
console.log(`Address: ${account.address}`);
console.log(`Private Key: (Saved to .env)`);

const envPath = path.join(process.cwd(), '.env');
const envContent = `PRIVATE_KEY=${pk}\nMOLTBOOK_API_KEY=moltbook_sk_4eunQ4wLL-APf67vxpuTMTqGO8Bqvr_J\n`;

fs.writeFileSync(envPath, envContent);
console.log(`\n✅ Saved credentials to ${envPath}`);
