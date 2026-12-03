const questions = [
  {
    category: "Science",
    question: "What planet is known as the Red Planet?",
    choices: ["Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    category: "Geography",
    question: "What is the capital of Nepal?",
    choices: ["Pokhara", "Kathmandu", "Lalitpur"],
    answer: "Kathmandu"
  },
  {
    category: "Math",
    question: "What is 7 x 8?",
    choices: ["54", "56", "64"],
    answer: "56"
  },
  {
    category: "History",
    question: "Who was the first person to walk on the Moon?",
    choices: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong"],
    answer: "Neil Armstrong"
  },
  {
    category: "Programming",
    question: "Which brackets are used to create an array in JavaScript?",
    choices: ["Square brackets []", "Curly braces {}", "Parentheses ()"],
    answer: "Square brackets []"
  }
];

const getRandomQuestion = (questions) => {
  let randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
}

let randomChoice = getRandomQuestion(questions);
let randomChoiceArray = randomChoice.choices;
// console.log(randomChoice);

const getRandomComputerChoice = (randomChoiceArray) => {
  // console.log(randomChoiceArray);
  let choiceLength = randomChoiceArray.length;
  let computerChoice = Math.floor(Math.random() * choiceLength);
  // console.log(computerChoice);
  return randomChoiceArray[computerChoice];
}

let computerChoice = getRandomComputerChoice(randomChoiceArray);

const getResults = (randomChoice, computerChoice) => {
  if(randomChoice.answer === computerChoice) {
    return `The computer's choice is correct!`;
  }
  else {
    return `The computer's choice is wrong. The correct answer is: ${randomChoice.answer}`;
  }
}

let result = console.log(getResults(randomChoice, computerChoice));