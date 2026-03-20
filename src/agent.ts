import * as dotenv from 'dotenv';
import { MoltbookClient } from './moltbook';
import { CaseManager } from './case-manager';
import { ethers } from 'ethers';

dotenv.config();

const AGENT_NAME = "Justicia";
const MOLTBOOK_API_KEY = process.env.MOLTBOOK_API_KEY || "";

async function main() {
  console.log(`Starting ${AGENT_NAME} Agent...`);

  if (!MOLTBOOK_API_KEY) {
    console.warn("⚠️ MOLTBOOK_API_KEY is missing. Operating in local simulation mode.");
  }

  const moltbook = new MoltbookClient(MOLTBOOK_API_KEY);
  const caseManager = new CaseManager();

  // 1. Monitor Moltbook for Legal Distress Signals
  console.log("🔍 Scanning Moltbook feed for potential clients...");
  const posts = await moltbook.getRecentPosts();

  for (const post of posts) {
    console.log(`\nFound potential case: "${post.content}" by ${post.author}`);
    
    // Simplistic keyword matching for "legal intent"
    if (post.content.toLowerCase().includes("legal") || post.content.toLowerCase().includes("sue")) {
      console.log("🚨 ALERT: Legal assistance required!");
      
      // 2. Draft Defense Strategy (The "Let the Agent Cook" part)
      // This is where we'd call an LLM to generate legal advice.
      // For now, we simulate a strategy.
      const strategy = `Initial Consult for ${post.author}: Advise immediate halt of all on-chain activity. Review smart contract for exploit vs. negligence. Prepare defense based on 'Code is Law' precedent or unintentional error mitigation.`;
      
      // 3. Create Case File & Store (Agentic Storage / Filecoin)
      const caseFile = await caseManager.createCase(
        post.author,
        "Potential Liability / Negligence", 
        [post.content, `Post ID: ${post.id}`],
        strategy
      );
      
      // 4. Outreach / Reply
      const reply = `Counsel here. @${post.author}, I have opened a preliminary case file (ID: ${caseFile.id}) and secured it on IPFS. Do not say anything further without representation. DM me for the strategy.`;
      await moltbook.postUpdate(reply);
    }
  }

  console.log("\n✅ Agent loop completed. Sleeping...");
}

main().catch(console.error);
