import { ethers } from 'hardhat';
async function main() {
  const MNM = await ethers.getContractFactory('MNMToken');
  const mnm = await MNM.deploy(ethers.parseUnits('1000000', 18));
  await mnm.waitForDeployment();
  console.log('MNM deployed to:', mnm.target);
}
main().catch((e) => { console.error(e); process.exit(1); });
