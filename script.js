const display = document.querySelector('#display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value;
        let jsExpression = expression
            .replaceAll('sqrt(', 'Math.sqrt(')
            .replaceAll('sin(', 'Math.sin(')
            .replaceAll('cos(', 'Math.cos(')
            .replaceAll('tan(', 'Math.tan(')
            .replaceAll('log(', 'Math.log10(')
            .replaceAll('pi', 'Math.PI')
            .replaceAll('e', 'Math.E')
            .replaceAll('^', '**');
        const result = eval(jsExpression);
        display.value = result;
        saveToHistory(expression, result);
    } catch (error) {
        display.value = 'Error';
    }
}

function saveToHistory(expression, result) {
    const historyList = document.querySelector('#history-list');
    const historyItem = document.createElement('li');
    historyItem.textContent = `${expression} = ${result}`;
    historyList.appendChild(historyItem);
}

function toggleHistory() {
    const historyList = document.querySelector('#history-list');
    historyList.style.display = historyList.style.display === 'none' ? 'block' : 'none';
}

window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === '(' || key === ')') {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === 'Backspace') {
        backspace();
    }
});
function clearHistory() {
    const historyList = document.querySelector('#history-list');
    historyList.innerHTML = '';
}
function switchTheme(theme) {
    // 1. Find the wrapper container by its permanent structural class name
    const wrapper = document.querySelector('.theme-wrapper');
    if (wrapper) {
        // 2. Remove any active theme classes safely
        wrapper.classList.remove('matte-theme', 'cyberpunk-theme', 'glassmorphism-theme');
        // 3. Inject the new theme class passed from the clicked button
        wrapper.classList.add(theme);
    } else {
        console.error("Theme wrapper element not found! Make sure it has class='theme-wrapper'");
    }
    }