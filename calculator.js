
const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";  // just empty the display
}

function calculate() {
    try {
        display.value = eval(display.value);  // evaluates "5+3" → 8
    } catch (e) {
        display.value = "Error";  // if something invalid is typed
    }
}
