import PromptSync from "prompt-sync";
const prompt = PromptSync();

const array0 = prompt("Enter the first string: ");
const array1 = prompt("Enter the second string: ");

const mutation = (array) => {
      for(let char of array[1]) {
          if(!array[0].toLowerCase().includes(char.toLowerCase())) {
            return false;
          }
  }
  return true;
}

const ans = mutation([array0, array1]);

if(ans === true) {
    console.log(`The ${array1} string character is inside the ${array0} string.`);
}
else if (ans === false) {
    console.log(`The ${array1} string character is not inside the ${array0} string.`);
}