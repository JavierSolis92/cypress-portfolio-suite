class SauceCkeckoutPage {
    elements = {
        firstNameInput: () => cy.get('[data-test="firstName"]'),
        lastNameInput: () => cy.get('[data-test="lastName"]'),
        postalCodeInput: () => cy.get('[data-test="postalCode"]'),

        continueButton: () => cy.get('[data-test="continue"]'),
        finishButton: () => cy.get('[data-test="finish"]'),
        completeHeader: () => cy.get('[data-test="complete-header"]')
    }

    fillInformation(firstName, lastName, postalCode) {
        if(firstName) 
            this.elements.firstNameInput().type(firstName);
        if(lastName) 
            this.elements.lastNameInput().type(lastName);
        if(postalCode) 
            this.elements.postalCodeInput().type(postalCode);
        this.elements.continueButton().click();
    }

    finishPurchase() {
        this.elements.finishButton().click();
    }

}

export const sauceCheckoutPage = new SauceCkeckoutPage();