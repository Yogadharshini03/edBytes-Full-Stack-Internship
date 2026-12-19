function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

const inputA = document.getElementById('a');
const inputB = document.getElementById('b');
const resultEl = document.getElementById('result');
const resultBox = resultEl.closest('.result-box');

function showResult(text, state = '') {
  resultEl.textContent = text;
  resultBox.className = 'result-box';
  if (state === 'success') {
    resultBox.classList.add('is-success');
  } else if (state === 'error') {
    resultBox.classList.add('is-error');
  }
}

function parseInput(inputEl, label) {
  if (inputEl.validity && inputEl.validity.badInput) {
    return { error: `${label} must be a valid number.` };
  }

  const raw = inputEl.value.trim();
  if (raw === '') {
    return { error: `Please enter the ${label.toLowerCase()}. Blank inputs are not allowed.` };
  }

  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return { error: `${label} must be a valid finite number.` };
  }

  return { value: num };
}

document.getElementById('operations').onclick = (e) => {
  const button = e.target.closest('button[data-op]');
  if (!button) {
    return;
  }

  const op = button.dataset.op;
  const parsedA = parseInput(inputA, 'First number');
  if (parsedA.error) {
    showResult(parsedA.error, 'error');
    inputA.focus();
    return;
  }

  const parsedB = parseInput(inputB, 'Second number');
  if (parsedB.error) {
    showResult(parsedB.error, 'error');
    inputB.focus();
    return;
  }

  const a = parsedA.value;
  const b = parsedB.value;
  let answer;
  let symbol = op;

  switch (op) {
    case '+':
      answer = add(a, b);
      break;
    case '-':
      answer = subtract(a, b);
      symbol = '−';
      break;
    case '*':
      answer = multiply(a, b);
      symbol = '×';
      break;
    case '/':
      if (b === 0) {
        showResult('Cannot divide by zero. Please enter a non-zero second number.', 'error');
        inputB.focus();
        return;
      }
      answer = divide(a, b);
      symbol = '÷';
      break;
    default:
      showResult('Unsupported operation selected.', 'error');
      return;
  }

  if (!Number.isFinite(answer)) {
    showResult('Result is not a finite number. Please use smaller values.', 'error');
    return;
  }

  showResult(`${a} ${symbol} ${b} = ${answer}`, 'success');
};
