const hre = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const CarbonOffsetCertificate =
    await hre.ethers.getContractFactory("CarbonOffsetCertificate");

  const contract = CarbonOffsetCertificate.attach(contractAddress);

  const owner = await contract.owner();
  console.log("Contract owner:", owner);
}

main().catch(console.error);
