const hre = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const CarbonOffsetCertificate =
    await hre.ethers.getContractFactory("CarbonOffsetCertificate");

  const contract = CarbonOffsetCertificate.attach(contractAddress);

  const tx = await contract.issueCertificate(
    "CO2-ABC-001",
    "QmHashOfCertificatePDF"
  );

  await tx.wait();
  console.log("Certificate issued on blockchain");
}

main().catch(console.error);
