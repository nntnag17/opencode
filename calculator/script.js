const symbols = { "+": "+", "-": "\u2212", "*": "\u00d7", "/": "\u00f7" };
const ops = { "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b, "/": (a, b) => a / b };

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;
let isError = false;

let resultEl;
let expressionEl;

document.addEventListener("DOMContentLoaded", () => {
  resultEl = document.querySelector(".display .result");
  expressionEl = document.querySelector(".display .expression");

  const buttons = document.querySelector(".buttons");
  buttons.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;

    const type = button.dataset.type;
    const value = button.dataset.value;

    if (type === "digit") {
      appendDigit(value);
    } else if (type === "operator") {
      chooseOperator(value);
    } else if (type === "action") {
      switch (value) {
        case "clear":
          clear();
          break;
        case "sign":
          toggleSign();
          break;
        case "percent":
          percentage();
          break;
        case "equals":
          calculate();
          break;
        case ".":
          appendDecimal();
          break;
      }
    }
  });
});

function appendDigit(digit) {
  if (isError) clear();
  if (shouldResetDisplay) {
    currentInput = "";
    shouldResetDisplay = false;
  }
  if (currentInput === "0") {
    if (digit === "0") return;
    currentInput = digit;
  } else {
    currentInput += digit;
  }
  updateDisplay();
}

function appendDecimal() {
  if (isError) clear();
  if (shouldResetDisplay) {
    currentInput = "0";
    shouldResetDisplay = false;
  }
  if (currentInput.includes(".")) return;
  currentInput += ".";
  updateDisplay();
}

function chooseOperator(op) {
  if (isError) return;
  if (operator !== null && shouldResetDisplay === false) {
    calculate();
    if (isError) return;
  }
  previousInput = currentInput;
  operator = op;
  shouldResetDisplay = true;
  expressionEl.textContent = previousInput + " " + getOperatorSymbol(op);
}

function calculate() {
  if (operator === null || previousInput === "") return;
  if (isError) return;

  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);

  if (operator === "/" && curr === 0) {
    isError = true;
    resultEl.textContent = "Cannot divide by zero";
    adjustFontSize(resultEl);
    expressionEl.textContent = "";
    return;
  }

  const result = ops[operator](prev, curr);
  const formatted = formatResult(result);

  if (formatted === "Error") {
    isError = true;
    resultEl.textContent = "Error";
    expressionEl.textContent = "";
    operator = null;
    previousInput = "";
    return;
  }

  expressionEl.textContent =
    previousInput + " " + getOperatorSymbol(operator) + " " + currentInput + " =";
  currentInput = formatted;
  resultEl.textContent = currentInput;
  operator = null;
  previousInput = "";
  shouldResetDisplay = true;
}

function clear() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  shouldResetDisplay = false;
  isError = false;
  resultEl.textContent = "0";
  resultEl.style.fontSize = "";
  expressionEl.textContent = "";
}

function toggleSign() {
  if (isError || currentInput === "0") return;
  if (shouldResetDisplay && operator !== null) return;
  if (currentInput.startsWith("-")) {
    currentInput = currentInput.slice(1);
  } else {
    currentInput = "-" + currentInput;
  }
  updateDisplay();
}

function percentage() {
  if (isError) return;
  if (shouldResetDisplay && operator !== null) return;
  currentInput = formatResult(parseFloat(currentInput) / 100);
  updateDisplay();
}

function formatResult(num) {
  if (!Number.isFinite(num)) return "Error";
  let str = parseFloat(num.toPrecision(10)).toString();
  if (str.length > 12) return num.toExponential(6);
  return str;
}

function updateDisplay() {
  resultEl.textContent = currentInput;
  adjustFontSize(resultEl);
}

function adjustFontSize(el) {
  const len = el.textContent.length;
  if (len > 15) {
    el.style.fontSize = "1.25rem";
  } else if (len > 10) {
    el.style.fontSize = "1.75rem";
  } else {
    el.style.fontSize = "";
  }
}

function getOperatorSymbol(op) {
  return symbols[op] || op;
}
