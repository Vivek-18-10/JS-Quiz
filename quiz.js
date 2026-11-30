const quizQuestions = [
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    answer: "let"
  },
  {
    question: "Which array method adds an item to the end of an array?",
    answer: "push"
  },
  {
    question: "What does JSON stand for?",
    answer: "javascript object notation"
  },
  {
    question: "Which operator checks both value and type in JavaScript?",
    answer: "==="
  },
  {
    question: "Which string method removes extra spaces from both ends?",
    answer: "trim()"
  },
  {
    question: "What is the capital of India?",
    answer: "new delhi"
  }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const item = quizQuestions[i];
    const userInput = prompt((i + 1) + ". " + item.question);
    const cleanedInput = (userInput || "").toLowerCase().trim();
    const cleanedAnswer = item.answer.toLowerCase().trim();

    if (cleanedInput === cleanedAnswer) {
      score++;
      alert("Correct! Score: " + score + "/" + (i + 1));
    } else {
      alert("Wrong! Correct answer: " + item.answer);
    }
  }

  let message = "";
  if (score === quizQuestions.length) {
    message = "Awesome! ";
  } else if (score >= quizQuestions.length / 2) {
    message = "Good job! ";
  } else {
    message = "Nice try! ";
  }

  alert(message + "Your final score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();