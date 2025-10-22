
let display = document.getElementById("input");

function calculateNumber(value) {
    const lastChar = display.value.slice(-1);

    if (isOperator(lastChar) && isOperator(value)) {
        display.value = display.value.slice(0, -1) + value;
    } else {
        display.value += value;
    }
}
function isOperator(char) {
    return ["+", "-", "/", "*"].includes(char);

}
function clearDisplay() {
    display.value = "";
}
function del() {
    display.value = display.value.slice(0, -1);
}

function toggleSign() {
    if (display.value === "") return;
    if (display.value.startsWith("-")) {
        display.value = display.value.slice(1);
    } else {
        display.value = "-" + display.value;
    }
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error"
    }
}

