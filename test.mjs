
import { parseUnits, formatUnits, formatEther } from "ethers";

//Relever Gas Used
const gasUsed = 21000n;

//Relever Base Fee et Priority Fee (en Gwei)
const baseFee = 3;
const priorityFee = 0.5;

//Calculer les frais en Gwei
const totalGasPrice = baseFee + priorityFee;
const fraisGwei = Number(gasUsed) * totalGasPrice;

//Convertir les frais en ETH (division par 10^9)
const fraisETH = fraisGwei / 1e9;

// Conversion avec Ethers.js pour vérifier le résultat
const fraisWei = parseUnits(fraisGwei.toString(), "gwei");

// Affichage des résultats
console.log("========== TRANSACTION ETHEREUM ==========");

console.log("1. Gas Used :", gasUsed.toString());

console.log("2. Base Fee :", baseFee, "Gwei");
console.log("   Priority Fee :", priorityFee, "Gwei");

console.log("\n3. Calcul des frais :");
console.log(`${gasUsed} * (${baseFee} + ${priorityFee})`);
console.log("Frais en Gwei :", fraisGwei, "Gwei");

console.log("\n4. Conversion en ETH :");
console.log("Frais en ETH :", fraisETH, "ETH");

console.log("\nVérification avec Ethers.js :");
console.log("Frais en Wei :", fraisWei.toString());
console.log("Transaction Fee :", formatEther(fraisWei), "ETH");

console.log("==========================================");
