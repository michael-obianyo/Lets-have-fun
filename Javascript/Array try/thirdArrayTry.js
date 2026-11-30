const prompt = require("prompt-sync")();
const numbersOfArray = [];
const doubled = [];
let index = 0;

while (true) {
const userInput = prompt("Enter a number(When you are satisfied type 'done'): ");
if (userInput.toLowerCase() == "done") {
break;
}

const tempStorageUnit = Number(userInput);

if (Number.isNaN(tempStorageUnit) || tempStorageUnit < 0 || tempStorageUnit == " ") {
console.log("Invalid input, please try again");
process.exit(1);
} 
else {
numbersOfArray[index] = tempStorageUnit;
index++; 
console.log(numbersOfArray);
}
}

for (let indexSecond = 0; indexSecond < numbersOfArray.length; indexSecond++) {
  doubled[indexSecond] = numbersOfArray[indexSecond] * 2;
}

console.log("The doubled numbers are:", doubled);
