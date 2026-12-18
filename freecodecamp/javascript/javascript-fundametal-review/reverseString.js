import PromptSync from "prompt-sync";
const prompt = PromptSync();

let name = prompt("Enter the string to reverse it : ")

const reverseString = (name) => {
  let reverse = "";
  for (let i = 1; i < name.length; i++) {
    reverse += name[name.length - i];
  }
  return reverse + name[0];
}

console.log(reverseString(name))