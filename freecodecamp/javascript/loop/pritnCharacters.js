import PromptSync from "prompt-sync";
const prompt = PromptSync();

let word = prompt("Enter the string: ");

console.log("--print the character of the string--");

function printCharacters(str) {
  for (const char of str) {
    console.log(char);
  }
}
printCharacters(word);

let match = prompt("Give me single character that matches with character of string: ");

function matchWord(word, match) {
    let count = 0;
    for(const char of word) {
        if(char === match) {
            count += 1;
        }
        console.log(`Checking the ${char} against the ${match}. | Running count: ${count}`);
    }
    return count;
}

console.log(`Total count of char ${match} in string ${word} is ${matchWord(word, match)}`);

