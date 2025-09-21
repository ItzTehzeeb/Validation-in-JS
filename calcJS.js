//To clear the display
function clearScreen() {
    document.getElementById("result").value = "";
}

//Appends the clicked button's value on the display
function setScreenValue(value) {
    document.getElementById("result").value += value;
}

//Calculates and displays results
function calculateResult() {
    const resultElement = document.getElementById("result");
    const expression = resultElement.value.trim();

    //Check for empty input
    if (expression === '') {
        resultElement.value("Enter an expression.");
        return;
    }

    try {
        resultElement.value = eval(expression);
    }
    catch (e) {
        resultElement.value = "Invalid expression."
    }
}