//store history
let history = [];

function addToHistory(num1, num2, operator, result) {
    history.push({
        num1: num1,
        num2: num2,
        operator: operator,
        result: result
    });
}

function add(num1, num2) {
    let result = num1 + num2;
    addToHistory(num1, num2, "+", result);
    return result;
}

function subtract(num1, num2) {
    let result = num1-num2;
    addToHistory(num1, num2, "-", result);
    return result;
}

function multiply(num1, num2) {
    let result = num1*num2;
    addToHistory(num1, num2, "*", result);
    return result;
}

function divide(num1, num2) {
    let result = num1/num2;
    addToHistory(num1, num2, "/", result);
    return result;
}

function displayHistory() {
    if (history.length === 0) {
        console.log("calculation not found.");
        return;
    }
    console.log("=== calculation history ===");
    history.forEach((entry, index) => {
        console.log(
            '${index + 1}: ${entry.num1} ${entry.operator} ${entry.num2} = ${entry.result}'
        );                
    });
}

console.log(add(5, 3));
console.log(subtract(7, 4));
console.log(multiply(3, 4));
console.log(divide(10, 5));