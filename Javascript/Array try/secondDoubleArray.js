const prompt = require("prompt-sync")();
const numbersOfArray = [];
console.log(numbersOfArray);

for (let index = 0; index < 5; index++) {
const userInput = prompt("Enter an element: ");
const tempStorageUnit = Number(userInput);

	if(tempStorageUnit == " " || tempStorageUnit < 0){
console.log("Invalid input, please try again");
process.exit(1);
}
else{
numbersOfArray[index] = tempStorageUnit;
console.log(numbersOfArray);
}
}

const doubled = [];
for (let index = 0; index < numbersOfArray.length; index++) {
  doubled[index] = numbersOfArray[index] * 2;
}
console.log(doubled);