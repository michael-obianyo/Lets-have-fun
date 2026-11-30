const prompt = require("prompt-sync")();
const numbersOfArray = [];
const doubled = [];
let index = 0;
let sum = 0;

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
if (numbersOfArray.length === 1){
console.log("Number inputted is: ", numbersOfArray[0]);
console.log("The Double of the number inputted is: ", doubled[0]);
}
else if (numbersOfArray.length > 1) {
console.log("The doubled numbers are:", doubled);
}

for (let indexAverage = 0; indexAverage < numbersOfArray.length; indexAverage++) {
sum = sum + numbersOfArray[indexAverage];
}
const mean = sum / numbersOfArray.length;
console.log("Mean for the provided numbers is:", mean);