function display(value) {
    document.getElementById("result").value += value;
}

function calculate() {
    let result = document.getElementById("result");
    try {
        result.value = eval(result.value);
    } catch {
        result.value = "Error";
    }
}

function clearScreen() {
    document.getElementById("result").value = "";
}
