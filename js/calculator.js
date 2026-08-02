/* Calculator module */
const calculator = {
  // Calculator state
  currentValue: 0,
  previousValue: null,
  operation: null,
  waitingForOperand: false,

  // Perform calculation
  performCalculation: function () {
    if (this.previousValue === null || this.operation === null) return;

    let result;
    switch (this.operation) {
      case "+":
        result = this.previousValue + this.currentValue;
        break;
      case "-":
        result = this.previousValue - this.currentValue;
        break;
      case "*":
        result = this.previousValue * this.currentValue;
        break;
      case "/":
        result = this.previousValue / this.currentValue;
        break;
      default:
        return;
    }

    // Update state
    this.currentValue = result;
    this.previousValue = null;
    this.operation = null;
    this.waitingForOperand = true;
  },

  // Add number to current value
  addNumber: function (number) {
    if (this.waitingForOperand) {
      this.currentValue = number;
      this.waitingForOperand = false;
    } else {
      this.currentValue = parseFloat(
        this.currentValue.toString() + number.toString(),
      );
    }
  },

  // Set operation
  setOperation: function (op) {
    if (this.previousValue === null) {
      this.previousValue = this.currentValue;
    } else if (this.operation) {
      this.performCalculation();
      this.previousValue = this.currentValue;
    }
    this.operation = op;
    this.waitingForOperand = true;
  },

  // Clear calculator
  clear: function () {
    this.currentValue = 0;
    this.previousValue = null;
    this.operation = null;
    this.waitingForOperand = false;
  },

  // Toggle sign
  toggleSign: function () {
    this.currentValue = -this.currentValue;
  },

  // Calculate percentage
  calculatePercentage: function () {
    this.currentValue = this.currentValue / 100;
  },

  // Add decimal point
  addDecimal: function () {
    if (this.waitingForOperand) {
      this.currentValue = "0.";
      this.waitingForOperand = false;
    } else if (this.currentValue.toString().indexOf(".") === -1) {
      this.currentValue = this.currentValue.toString() + ".";
    }
  },
};
