class CalculatorView {
    constructor() {
        this.display = document.getElementById('display');
        this.buttonsContainer = document.querySelector('.buttons');
    }

    updateDisplay(value) {
        this.display.innerText = value;
    }

    bindButtonClick(handler) {
        this.buttonsContainer.addEventListener('click', event => {
            const { target } = event;
            if (!target.matches('button')) return;
            // Trimitem datele către controller: valoarea text și tipul (digit/operator/etc)
            handler(target.innerText, target.dataset.type);
        });
    }
}