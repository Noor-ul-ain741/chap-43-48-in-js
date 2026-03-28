//chapter events:
//question 3
//miss question 3 samjh nhi aya k kesay krna h ,chatgpt bhi bht ajeeb sa code de rha h.
//question 5
let count = 0;

function updateDisplay() {
    document.getElementById("counter").innerText = count;
}

function increase() {
    count++;
    updateDisplay();
}

function decrease() {
    count--;
    updateDisplay();
}