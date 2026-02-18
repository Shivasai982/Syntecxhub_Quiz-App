const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HyperText Markdown Language", "HyperLoop Machine Language", "HighText Machine Language"],
    answer: "HyperText Markup Language"
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const resultContainer = document.getElementById("result-container");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;

  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(button, currentQuestion.answer));
    optionsEl.appendChild(button);
  });

  // Fade effect
  const container = document.getElementById("question-container");
  container.classList.remove("show");
  setTimeout(() => {
    container.classList.add("show");
  }, 50);

  nextBtn.style.display = currentQuestionIndex < questions.length - 1 ? "inline-block" : "none";
  submitBtn.style.display = currentQuestionIndex === questions.length - 1 ? "inline-block" : "none";
}

function resetState() {
  optionsEl.innerHTML = "";
}

function selectAnswer(button, correctAnswer) {
  const selected = button.textContent;
  if (selected === correctAnswer) {
    score++;
  }
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  showQuestion();
});

submitBtn.addEventListener("click", () => {
  quizEnd();
});

function quizEnd() {
  document.getElementById("quiz").classList.add("hidden");
  resultContainer.classList.remove("hidden");

  resultContainer.classList.remove("show");
  setTimeout(() => {
    resultContainer.classList.add("show");
  }, 50);

  scoreEl.textContent = `${score} / ${questions.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
});

showQuestion();