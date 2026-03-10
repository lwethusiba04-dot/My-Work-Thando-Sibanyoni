// Question object
function Question(text, choices, correctAnswer) {
  this.text = text;
  this.choices = choices;
  this.correctAnswer = correctAnswer;
}

Question.prototype.isCorrect = function (choice) {
  return this.correctAnswer === choice;
};

// Quiz object
function Quiz(questions) {
  this.questions = questions;
  this.currentIndex = 0;
  this.score = 0;
}

Quiz.prototype.getCurrentQuestion = function () {
  return this.questions[this.currentIndex];
};

Quiz.prototype.guess = function (answer) {
  if (this.getCurrentQuestion().isCorrect(answer)) {
    this.score++;
  }
  this.currentIndex++;
};

Quiz.prototype.hasEnded = function () {
  return this.currentIndex >= this.questions.length;
};

// UI Handler
function QuizUI(quiz) {
  this.quiz = quiz;
  this.questionElement = document.getElementById("question");
  this.answerButtons = document.getElementById("answer-buttons");
  this.nextButton = document.getElementById("next-btn");
  this.resultContainer = document.getElementById("result");
  this.scoreElement = document.getElementById("score");
  this.restartButton = document.getElementById("restart-btn");
  this.timerElement = document.getElementById("time");
  this.progressElement = document.getElementById("progress"); // NEW
  this.timerInterval = null;
  this.timeLeft = 10;
}

QuizUI.prototype.start = function () {
  this.showQuestion();
};

QuizUI.prototype.showQuestion = function () {
  this.resetState();

  const currentQuestion = this.quiz.getCurrentQuestion();
  this.questionElement.textContent = currentQuestion.text;

  // Show choices
  currentQuestion.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.classList.add("btn");
    button.addEventListener("click", () => this.handleAnswer(choice));
    this.answerButtons.appendChild(button);
  });

  this.showProgress(); // NEW
  this.startTimer();
};

QuizUI.prototype.resetState = function () {
  this.nextButton.style.display = "none";
  this.answerButtons.innerHTML = "";
  clearInterval(this.timerInterval);
};

QuizUI.prototype.handleAnswer = function (choice) {
  clearInterval(this.timerInterval);

  const correct = this.quiz.getCurrentQuestion().isCorrect(choice);
  if (correct) {
    this.quiz.score++;
  }

  Array.from(this.answerButtons.children).forEach((button) => {
    if (button.textContent === this.quiz.getCurrentQuestion().correctAnswer) {
      button.classList.add("correct");
    } else {
      button.classList.add("wrong");
    }
    button.disabled = true;
  });

  this.nextButton.style.display = "block";
};

QuizUI.prototype.startTimer = function () {
  this.timeLeft = 10;
  this.timerElement.textContent = this.timeLeft;

  this.timerInterval = setInterval(() => {
    this.timeLeft--;
    this.timerElement.textContent = this.timeLeft;

    if (this.timeLeft <= 0) {
      clearInterval(this.timerInterval);
      this.handleTimeout();
    }
  }, 1000);
};

QuizUI.prototype.handleTimeout = function () {
  Array.from(this.answerButtons.children).forEach((button) => {
    if (button.textContent === this.quiz.getCurrentQuestion().correctAnswer) {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  this.nextButton.style.display = "block";
};

QuizUI.prototype.showProgress = function () {
  this.progressElement.textContent = `Question ${
    this.quiz.currentIndex + 1
  } of ${this.quiz.questions.length}`;
};

QuizUI.prototype.showResult = function () {
  document.getElementById("quiz").classList.add("hidden");
  this.resultContainer.classList.remove("hidden");
  this.scoreElement.textContent = `${this.quiz.score} / ${this.quiz.questions.length}`;
};

const questions = [
  new Question(
    "What does HTML stand for?",
    [
      "HyperText Markup Language",
      "HighText Machine Learning",
      "HyperTool Multi Language",
      "Hyper Transfer Markup Language",
    ],
    "HyperText Markup Language"
  ),
  new Question(
    "Which language is used for styling web pages?",
    ["HTML", "JQuery", "CSS", "XML"],
    "CSS"
  ),
  new Question(
    "Inside which HTML element do we put JavaScript?",
    ["<script>", "<js>", "<javascript>", "<code>"],
    "<script>"
  ),
];

const quiz = new Quiz(questions);
const quizUI = new QuizUI(quiz);

// Next button
quizUI.nextButton.addEventListener("click", () => {
  quiz.currentIndex++;
  if (quiz.hasEnded()) {
    quizUI.showResult();
  } else {
    quizUI.showQuestion();
  }
});

// Restart button
quizUI.restartButton.addEventListener("click", () => {
  quiz.currentIndex = 0;
  quiz.score = 0;
  quizUI.resultContainer.classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  quizUI.showQuestion();
});

// Start quiz
quizUI.start();
