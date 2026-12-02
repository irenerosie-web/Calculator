
const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function inputNumber(number) {

    if (currentInput === "Error" || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    }

    else if (currentInput === "0") {
        currentInput = number;
    }

    else {
        currentInput += number;
    }

    updateDisplay();
}


function inputDecimal() {

    if (currentInput === "Error" || shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    }
    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}


function chooseOperator(selectedOperator) {

    if (currentInput === "Error") {
        return;
    }

    if (operator !== "" && !shouldResetDisplay) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;

    shouldResetDisplay = true;
}


function calculate() {

    if (operator === "" || previousInput === "") {
        return;
    }

    let firstNumber = parseFloat(previousInput);
    let secondNumber = parseFloat(currentInput);
    let result;

    if (operator === "+") {
        result = firstNumber + secondNumber;
    }

    else if (operator === "-") {
        result = firstNumber - secondNumber;
    }

    else if (operator === "*") {
        result = firstNumber * secondNumber;
    }

    else if (operator === "/") {

        if (secondNumber === 0) {
            currentInput = "Error";

            previousInput = "";
            operator = "";

            shouldResetDisplay = true;

            updateDisplay();
            return;
        }

        result = firstNumber / secondNumber;
    }

    if (!Number.isFinite(result)) {
        currentInput = "Error";
    }

    else {
        currentInput = String(Number(result.toPrecision(12)));
    }

    previousInput = "";
    operator = "";

    shouldResetDisplay = true;

    updateDisplay();
}


function clearCalculator() {

    currentInput = "0";
    previousInput = "";
    operator = "";

    shouldResetDisplay = false;

    updateDisplay();
}

function backspace() {

    if (currentInput === "Error") {
        clearCalculator();
        return;
    }

    if (shouldResetDisplay) {
        return;
    }
    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}


buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.textContent.trim();

        if (value >= "0" && value <= "9" && value.length === 1) {
            inputNumber(value);
        }

        else if (value === "+") {
            chooseOperator("+");
        }
        else if (value === "−") {
            chooseOperator("-");
        }
        else if (value === "×") {
            chooseOperator("*");
        }
        else if (value === "÷") {
            chooseOperator("/");
        }
        else if (value === ".") {
            inputDecimal();
        }
        else if (value === "=") {
            calculate();
        }
        else if (value === "C") {
            clearCalculator();
        }

    });

});

// Additional feature: Keyboard support
document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {
        inputNumber(event.key);
    }
    else if (event.key === ".") {
        inputDecimal();
    }
    else if (event.key === "+") {
        chooseOperator("+");
    }
    else if (event.key === "-") {
        chooseOperator("-");
    }
    else if (event.key === "*") {
        chooseOperator("*");
    }
    else if (event.key === "/") {
        chooseOperator("/");
    }
    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }
    else if (event.key === "Escape") {
        clearCalculator();
    }
    else if (event.key === "Backspace") {
        backspace();
    }

});
