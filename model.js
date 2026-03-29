class CalculatorModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.operand1 = null;
        this.operator = null;
        this.displayValue = '0';
        this.shouldResetDisplay = false;
    }

    setDigit(digit) {
        if (this.displayValue === '0' || this.shouldResetDisplay) {
            this.displayValue = digit;
            this.shouldResetDisplay = false;
        } else {
            this.displayValue += digit;
        }
    }

    setOperator(nextOperator) {
        const value = parseFloat(this.displayValue);

        if (this.operand1 === null) {
            this.operand1 = value;
        } else if (this.operator) {
            const result = this.calculate(this.operand1, value, this.operator);
            this.displayValue = String(result);
            this.operand1 = result;
        }

        this.shouldResetDisplay = true;
        this.operator = nextOperator;
    }

    calculate(op1, op2, operator) {
        switch (operator) {
            case '+': return op1 + op2;
            case '-': return op1 - op2;
            case '*': return op1 * op2;
            case '/': return op2 === 0 ? "Eroare" : op1 / op2;
            default: return op2;
        }
    }

    compute() {
        if (this.operator === null || this.shouldResetDisplay) return;
        const value = parseFloat(this.displayValue);
        this.displayValue = String(this.calculate(this.operand1, value, this.operator));
        this.operand1 = null;
        this.operator = null;
        this.shouldResetDisplay = true;
    }
}