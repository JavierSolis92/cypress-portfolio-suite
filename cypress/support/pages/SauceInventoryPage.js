class SauceInventoryPage {  
    elements = {
        cartLink: () => cy.get('[data-test="shopping-cart-link"]'),
        addToCartButton: (productName) => cy.get(`[data-test="add-to-cart-${productName}"]`)
    }

    addProductToCart(productName) {
        this.elements.addToCartButton(productName).click();
    }
    goToCart() {
        this.elements.cartLink().click();
    }
    
}

export const sauceInventoryPage = new SauceInventoryPage();