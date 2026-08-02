/* Main application controller */
// Initialize the calculator when the page loads
document.addEventListener('DOMContentLoaded', function() {
  // Initialize components
  input.init();
  
  // Set initial display
  display.update(calculator.currentValue);
});