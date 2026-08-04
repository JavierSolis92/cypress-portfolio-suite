class SauceCartPage {
    elements = {
        checkoutButton: () => cy.get('[data-test="checkout"]')
    }

    goToCheckout() {
        this.elements.checkoutButton().click();
    }

}

export const sauceCartPage = new SauceCartPage();