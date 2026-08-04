// cypress/support/pages/LoginPage.js
class LoginPage {
    elements = {
        usernameInput: () => cy.get('#username'),
        passwordInput: () => cy.get('#password'),
        loginButton: () => cy.get('button[type="submit"]'),
        errorMessage: () => cy.get('.error-message')
    };

    visit() {
        cy.visit('https://the-internet.herokuapp.com/login');
    }

    login(username, password) {
        if (username) this.elements.usernameInput().type(username);
        if (password) this.elements.passwordInput().type(password);
        this.elements.loginButton().click();
    }
}

export const loginPage = new LoginPage();