import PromptSync from "prompt-sync";
const prompt = PromptSync(); 

const string = prompt("Enter the string :");
const num = parseInt(prompt("Enter the times to reapet the string: "));


const repeatStringNumTimes = (string, num) => {
  let add = ""
  for(let i = 0; i < num; i++) {
    add += string;
  }
  return add
}

console.log(`This now print the ${string} ${num} times.`);
console.log(repeatStringNumTimes(string, num));