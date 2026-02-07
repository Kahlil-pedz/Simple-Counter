// Get HTML elements
const counterDiv = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');

// Initialize counter at 0
let counter = 0;

// Function to update the displayed counter
function updateCounter() {
  counterDiv.textContent = counter;
}

// Increment function
function increment() {
  // Increase counter by 1  
  let target = counter + 1;
  while (counter < target) {
    counter++;
  }
  updateCounter(); // Update the display
}

// Decrement function
function decrement() {
  // Decrease counter by 1
  let target = counter - 1;
  while (counter > target) {
    counter--;
  }
  updateCounter(); // Update the display
}

// Add click events
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);

// Show initial counter
updateCounter();
