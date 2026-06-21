let currentInput = '';

const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', function() {
    const value = button.textContent;

    if (value === 'C') {
      currentInput = '';
      display.textContent = '0';
    } else if (value === '=') {
      let expression = currentInput
        .replace('×', '*')
        .replace('÷', '/');
      display.textContent = eval(expression);
      currentInput = String(eval(expression));
    } else {
      currentInput += value;
      display.textContent = currentInput;
    }
  });
});

