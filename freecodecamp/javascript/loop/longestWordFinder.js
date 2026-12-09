import PromptSync from "prompt-sync";
const prompt = PromptSync();

const sentence = prompt("Enter the sentence to find the larget legnth word: ");

const findLongestWordLength = (sentence) => {
    const sentenceArray = sentence.trim().split(" ");
    console.log(sentenceArray);
    let max = 0;
    if (Array.isArray(sentenceArray) && sentenceArray.length > 0) {
        for (const word of sentenceArray) {
            if(max < word.length) {
              max = word.length;
            }
        }
        return max;
    }
    else {
      return 0;
    }
}

const longestLength = findLongestWordLength(sentence);
console.log(longestLength);