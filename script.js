    const display = document.getElementById('display');
    let currentInput = '0';

    function updateDisplay() {
      display.textContent = currentInput;
    }

    function appendNumber(number) {
      if (currentInput === '0') currentInput = number;
      else currentInput += number;
      updateDisplay();
    }

    function appendOperator(operator) {
      const lastChar = currentInput.slice(-1);
      if ("+-*/%".includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
      } else {
        currentInput += operator;
      }
      updateDisplay();
    }

    function appendDot() {
      const lastNumber = currentInput.split(/[\+\-\*\/\%]/).pop();
      if (!lastNumber.includes('.')) {
        currentInput += '.';
        updateDisplay();
      }
    }

    function clearDisplay() {
      currentInput = '0';
      updateDisplay();
    }

    function deleteLast() {
      currentInput = currentInput.slice(0, -1) || '0';
      updateDisplay();
    }

    function calculateResult() {
      try {
        currentInput = eval(currentInput.replace(/÷/g, '/')).toString();
      } catch {
        currentInput = 'Error';
      }
      updateDisplay();
    }