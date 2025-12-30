const previousOperandTextElement = document.getElementById("previous-operand");
const currentOperandTextElement = document.getElementById("current-operand");

let currentOperand = "0";
let previousOperand = "";
let operation = undefined;

function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    
    if (operation != null) {
        previousOperandTextElement.innerText = `${previousOperand} ${operation}`;
    } else {
        previousOperandTextElement.innerText = previousOperand; 
    }
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === "0" && number !== ".") {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === "") return;
    if (previousOperand !== "") {
        calculate();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = "";
    updateDisplay();
}

function calculate() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            computation = prev / current;
            break;
        default:
            return;
    }
    previousOperandTextElement.innerText = `${previousOperand} ${operation} ${currentOperand} =`;
    previousOperand = ""; 
    operation = undefined;
    
    currentOperand = computation;
    currentOperandTextElement.innerText = currentOperand;
}

function clearDisplay() {
    currentOperand = "0";
    previousOperand = "";
    operation = undefined;
    updateDisplay();
}

function deleteLast() {
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === "") currentOperand = "0";
    updateDisplay();
}

document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (!isNaN(key) || key === ".") {
        appendNumber(key);
    }
    if (["+", "-", "*", "/"].includes(key)) {
        chooseOperation(key);
    }
    if (key === "Enter" || key === "=") {
        calculate();
    }
    if (key === "Backspace") {
        deleteLast();
    }
    if (key === "Escape") {
        clearDisplay();
    }
});