const form = document.getElementById("calcForm");
const leftInput = document.getElementById("leftInput");
const rightInput = document.getElementById("rightInput");
const operatorSelect = document.getElementById("operator");

setInterval(function () {
    alert("Please, use me...");
}, 30000);

function isPositiveInteger(str) {
    return /^\d+$/.test(str.trim());
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const leftStr = leftInput.value;
    const rightStr = rightInput.value;
    const op = operatorSelect.value;

    if (!isPositiveInteger(leftStr) || !isPositiveInteger(rightStr)) {
        alert("Error :(");
        return;
    }

    const left = parseInt(leftStr.trim(), 10);
    const right = parseInt(rightStr.trim(), 10);

    if ((op === "/" || op === "%") && right === 0) {
        console.log("It's over 9000!");
        alert("It's over 9000!");
        return;
    }

    let result;
    if (op === "+") result = left + right;
    else if (op === "-") result = left - right;
    else if (op === "*") result = left * right;
    else if (op === "/") result = left / right;
    else if (op === "%") result = left % right;

    console.log(result);
    alert(result);
});
