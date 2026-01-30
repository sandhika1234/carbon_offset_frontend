const hre = require("hardhat");

async function main() {
  const CarbonOffsetCertificate = await hre.ethers.getContractFactory(
    "CarbonOffsetCertificate"
  );

  const contract = await CarbonOffsetCertificate.deploy();
  await contract.waitForDeployment();

  console.log(
    "CarbonOffsetCertificate deployed to:",
    await contract.getAddress()
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
