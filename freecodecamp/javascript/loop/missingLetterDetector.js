import PromptSync from "prompt-sync";
const prompt = PromptSync();

const letter = prompt("Enter the serial aphabetical string: ");

const fearNotLetter = (letter) => {
  const alphabet = "abcdefghijklmnopqrstuvwxyz"
  let get_first= letter[0];
  let get_last = letter[letter.length - 1];
  let get_first_index = alphabet.indexOf(get_first);
  let get_last_index = alphabet.indexOf(get_last);
  let get_slice = alphabet.slice(get_first_index, get_last_index + 1);

  for(let char of get_slice) {
    if (!letter.includes(char)) {
      return char;
     }
   }
   return undefined;
};

console.log(`The missing letter in ${letter} is ${fearNotLetter(letter)}.`);

// console.log(fearNotLetter("abce"));
// console.log(fearNotLetter("abcdefghjklmno"));
// console.log(fearNotLetter("stvwx"));
// console.log(fearNotLetter("bcdf"));
// console.log(fearNotLetter("abcdefghijklmnopqrstuvwxyz"));