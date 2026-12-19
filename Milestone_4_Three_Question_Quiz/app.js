const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 },
];

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const progressEl = document.getElementById('progress');
const quizArea = document.getElementById('quiz-area');
const scoreArea = document.getElementById('score-area');
const scoreEl = document.getElementById('score');
const summaryEl = document.getElementById('summary');

let index = 0;
let score = 0;
let answered = false;

function setFeedback(text, state = '') {
  feedbackEl.textContent = text;
  feedbackEl.className = 'feedback';
  if (state) {
    feedbackEl.classList.add(`is-${state}`);
  }
}

function handleChoice(choiceIndex, clickedButton) {
  if (answered) {
    return;
  }

  answered = true;
  const current = questions[index];
  const buttons = answersEl.querySelectorAll('button');

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === current.answer) {
      btn.classList.add('is-correct');
    }
  });

  if (choiceIndex === current.answer) {
    score += 1;
    setFeedback('Correct!', 'correct');
  } else {
    clickedButton.classList.add('is-incorrect');
    setFeedback(`Incorrect. The correct answer is "${current.choices[current.answer]}".`, 'incorrect');
  }
}

function render() {
  const current = questions[index];
  progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
  questionEl.textContent = current.text;
  answersEl.replaceChildren();
  setFeedback('');
  answered = false;

  nextBtn.textContent = index === questions.length - 1 ? 'Show Score' : 'Next';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.textContent = choice;
    button.onclick = () => handleChoice(choiceIndex, button);
    answersEl.append(button);
  });
}

function showFinalScore() {
  quizArea.hidden = true;
  scoreArea.hidden = false;
  progressEl.textContent = 'Completed';
  scoreEl.textContent = `Final Score: ${score} / ${questions.length}`;

  if (score === questions.length) {
    summaryEl.textContent = 'All three questions answered correctly.';
  } else if (score > 0) {
    summaryEl.textContent = `You answered ${score} out of ${questions.length} questions correctly.`;
  } else {
    summaryEl.textContent = 'No correct answers this time. Review the topics and try again.';
  }
}

nextBtn.onclick = () => {
  if (!answered) {
    setFeedback('Please choose an answer before continuing.', 'warning');
    return;
  }

  index += 1;
  if (index < questions.length) {
    render();
  } else {
    showFinalScore();
  }
};

render();
