import "dotenv/config";
import { ethers } from "ethers";

const rpcUrl = process.env.ETHEREUM_RPC_URL;

if (!rpcUrl) {
  console.error("Missing ETHEREUM_RPC_URL in .env file.");
  process.exit(1);
}

const provider = new ethers.JsonRpcProvider(rpcUrl);

async function main() {
  try {
    const network = await provider.getNetwork();
    const latestBlockNumber = await provider.getBlockNumber();

    console.log("Connected to Ethereum RPC provider");
    console.log("----------------------------------");
    console.log(`Network name: ${network.name}`);
    console.log(`Chain ID: ${network.chainId}`);
    console.log(`Latest block number: ${latestBlockNumber}`);
  } catch (error) {
    console.error("Failed to fetch latest block number.");
    console.error(error.message);
    process.exit(1);
  }
}

main();
