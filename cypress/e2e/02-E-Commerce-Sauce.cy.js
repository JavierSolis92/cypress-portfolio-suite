import { sauceLoginPage } from '../support/pages/SauceLoginPage';
import { sauceInventoryPage } from '../support/pages/SauceInventoryPage';
import { sauceCartPage } from '../support/pages/SauceCartPage';
import { sauceCheckoutPage } from '../support/pages/SauceCheckoutPage';

describe('E-Commerce Sauce', () => {
    beforeEach(() => {
        sauceLoginPage.visit();
    });

    it('Completar flujo de compra de un producto', () => {
        sauceLoginPage.login('standard_user', 'secret_sauce');

        sauceInventoryPage.addProductToCart('sauce-labs-backpack');
        sauceInventoryPage.goToCart();

        sauceCartPage.goToCheckout();

        sauceCheckoutPage.fillInformation('Javier', 'Solis', '12345');
        sauceCheckoutPage.finishPurchase();

        sauceCheckoutPage.elements.completeHeader().should('have.text', 'Thank you for your order!');

    })
})