function append(number) { //We store it in a variable called display.
    document.getElementById("result").value += number;//Now we can control what appears in the calculator screen.
}

function white1() {
    document.getElementById("result").value = "";
}

function backspace() {
    let output = document.getElementById("result");
    output.value = output.value.slice(0, -1);
}

function calculate() {
    let output = document.getElementById("result");
    try {
        output.value = eval(output.value);
    } catch {
        output.value = "Error";
    }
}
  