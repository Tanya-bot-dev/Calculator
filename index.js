const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-screen');
const equalsKey = keys.querySelector('.equal-sign');
const clearKey = keys.querySelector('.all-clear'); // Get the AC key
const operators = ['+', '-', '*', '/'];

let shouldResetDisplay = false; // State to manage display after a result

// --- EVENT LISTENERS ---

keys.addEventListener('click', event => {
  if (!event.target.closest('button')) return;

  const key = event.target.closest('button');
  const keyValue = key.value;

  // 1. & 5. Guard clauses for non-input buttons (AC and =)
  if (key.classList.contains('all-clear') || key.classList.contains('equal-sign')) {
    return;
  }

  // --- Operator Logic ---
  if (key.classList.contains('operator')) {
    if (operators.includes(keyValue)) {
      display.value += ` ${keyValue} `;
      shouldResetDisplay = false; // Ready for the next number
    }
  } 
  
  // --- Decimal Logic ---
  else if (key.classList.contains('decimal')) {
    // Prevent multiple decimals in the current number
    const lastNum = display.value.split(' ').pop();
    if (!lastNum.includes('.')) {
      display.value += keyValue;
      shouldResetDisplay = false;
    }
  } 
  
  // --- Number Logic ---
  else {
    // 3. Reset display if a result was just shown
    if (shouldResetDisplay) {
      display.value = keyValue;
      shouldResetDisplay = false;
    } else {
      display.value += keyValue;
    }
  }
});

// --- EQUALS Button Handler ---
equalsKey.addEventListener('click', () => {
  try {
    // Using eval() is functional but not recommended for production code
    // The expression is cleaned up a bit to remove leading/trailing spaces before calculation
    const result = eval(display.value.trim());
    
    // Set display to the result
    display.value = result;
    
    // 3. Set flag to reset display on next number input
    shouldResetDisplay = true; 
  } catch (e) {
    display.value = 'Error';
    shouldResetDisplay = true;
  }
});

// --- AC Button Handler (Clear Logic) ---
clearKey.addEventListener('click', () => {
  display.value = ''; // Clear the display
  shouldResetDisplay = false; // Reset state
});