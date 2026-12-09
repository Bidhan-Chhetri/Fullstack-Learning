import PromptSync from "prompt-sync";
const prompt = PromptSync();

const num = parseInt(prompt("Enter the number between 5 to 20 for factorial: "));

const factorialCalculator = (num) => {
  let result = 1;
  for(let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

let factorial = factorialCalculator(num);

const resultMsg = `Factorial of ${num} is ${factorial}`;

console.log(resultMsg);