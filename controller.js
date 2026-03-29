class CalculatorController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Îi spunem View-ului să ne anunțe când se apasă un buton
        this.view.bindButtonClick(this.handleInput.bind(this));
    }

    handleInput(value, type) {
        if (type === 'digit') {
            this.model.setDigit(value);
        } else if (type === 'operator') {
            this.model.setOperator(value);
        } else if (type === 'equals') {
            this.model.compute();
        } else if (type === 'clear') {
            this.model.reset();
        }
        
        // După orice acțiune, actualizăm ce vede utilizatorul
        this.view.updateDisplay(this.model.displayValue);
    }
}

// ACEST COD PORNEȘTE APLICAȚIA AUTOMAT
window.onload = () => {
    const app = new CalculatorController(new CalculatorModel(), new CalculatorView());
};