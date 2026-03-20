import { createPublicClient, http, formatEther } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { base } from 'viem/chains';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const pk = process.env.PRIVATE_KEY;
  if (!pk) { throw new Error("No PRIVATE_KEY in .env"); }
  
  const account = privateKeyToAccount(pk as `0x${string}`);
  const client = createPublicClient({
    chain: base,
    transport: http()
  });

  const balance = await client.getBalance({ address: account.address });
  console.log(`Address: ${account.address}`);
  console.log(`Balance: ${formatEther(balance)} ETH`);

  if (balance === 0n) {
    console.log("⚠️  Wallet is empty. Please fund it to proceed.");
    // process.exit(1); // Don't exit error, just report
  } else {
    console.log("✅ Wallet funded. Ready to register.");
  }
}

main();
