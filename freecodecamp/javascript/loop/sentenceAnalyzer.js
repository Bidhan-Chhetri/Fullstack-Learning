import PromptSync from "prompt-sync";
const prompt = PromptSync();

const sentence = prompt("Enter the string to analyze sentence: ");

// This show the vowel count of sentence

function getVowelCount(sentence) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
const vowelCount = getVowelCount(sentence);
console.log(`Vowel Count: ${vowelCount}`);

// This show consonant count of sentence

function getConsonantCount(sentence) {
  const consonants = "bcdfghjklmnpqrstvwxyz";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (consonants.includes(char)) {
      count++;
    }
  }
  return count;
}
const consonantCount = getConsonantCount(sentence);
console.log(`Consonant Count: ${consonantCount}`);

// This show the punctuation count in the sentence

function getPunctuationCount(sentence) {
  const punctuations = ".,!?;:-()[]{}\"'–";
  let count = 0;

  for (const char of sentence) {
    if (punctuations.includes(char)) {
      count++;
    }
  }
  return count;
}
const punctuationCount = getPunctuationCount(sentence);
console.log(`Punctuation Count: ${punctuationCount}`);

// This show the total word in sentence

function getWordCount(sentence) {
  const sentenceArray = sentence.trim();
  if(sentenceArray === "") {
    return 0;
  }
  else {
    return (sentenceArray.split(" ")).length
  }
}
const wordCount = getWordCount(sentence);
console.log(`Word Count: ${wordCount}`);