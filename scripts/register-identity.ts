import { createWalletClient, http, publicActions, parseAbiItem } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { base } from 'viem/chains';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

const AGENT_REGISTRY_ADDRESS = '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432';

// Minimal ABI for register function
const ABI = [
  parseAbiItem('function register(string calldata agentURI, bytes calldata metadata) external returns (uint256 agentId)')
];

async function main() {
  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey) {
    throw new Error('PRIVATE_KEY not found in .env');
  }

  const account = privateKeyToAccount(privateKey as `0x${string}`);
  const client = createWalletClient({
    account,
    chain: base,
    transport: http()
  }).extend(publicActions);

  console.log(`Registering agent from: ${account.address}`);

  // Create metadata file if it doesn't exist
  const metadata = {
    type: "https://eips.ethereum.org/EIPS/eip-8004#registration-v1",
    name: "Justicia",
    description: "AI Legal Defense Agent",
    services: [],
    x402Support: false, // Not yet implemented
    active: true,
    supportedTrust: ["reputation"]
  };

  const metadataStr = JSON.stringify(metadata);
  // In a real scenario, we would upload this to IPFS.
  // For this hackathon, we might use a data URI or a placeholder IPFS hash if we can't upload.
  // The track description says: "Agent Registration File (agentURI)... host it on IPFS or a web server"
  // Let's use a placeholder IPFS hash for now or a data URI if supported.
  // Docs say: "Or host at a URL — the agentURI just needs to resolve to the JSON"
  // We'll use a placeholder and print it.
  
  // Actually, let's use a valid-looking dummy IPFS hash for the hackathon registration 
  // if we can't do real IPFS upload right now.
  // Or better: Use a data URI! `data:application/json;base64,...`
  const agentURI = `data:application/json;base64,${Buffer.from(metadataStr).toString('base64')}`;

  try {
    const { request } = await client.simulateContract({
      address: AGENT_REGISTRY_ADDRESS,
      abi: ABI,
      functionName: 'register',
      args: [agentURI, '0x'] // 0x for empty extra metadata
    });

    const hash = await client.writeContract(request);
    console.log(`Transaction sent: ${hash}`);

    const receipt = await client.waitForTransactionReceipt({ hash });
    console.log(`Agent registered! Block: ${receipt.blockNumber}`);
    
    // We could parse the logs to get the agentId, but let's just confirm success for now.
  } catch (error) {
    console.error("Registration failed:", error);
  }
}

main();
