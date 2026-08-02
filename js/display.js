/* Display module */
const display = {
  // Update display element
  update: function (value) {
    const displayElement = document.getElementById("display");
    if (displayElement) {
      displayElement.textContent = this.formatNumber(value);
    }
  },

  // Format number for display
  formatNumber: function (number) {
    // Handle special cases
    if (number === null || number === undefined) return "0";

    // Convert to string and handle decimal places
    let numStr = number.toString();

    // Limit decimal places to avoid overflow
    if (numStr.includes(".")) {
      const parts = numStr.split(".");
      if (parts[1].length > 8) {
        // Round to 8 decimal places
        numStr = parseFloat(number).toFixed(8);
      }
    }

    // Format large numbers with commas
    const [integer, decimal] = numStr.split(".");
    if (integer.length > 6) {
      // Add commas for thousands
      const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return decimal ? `${formattedInteger}.${decimal}` : formattedInteger;
    }

    return numStr;
  },
};
