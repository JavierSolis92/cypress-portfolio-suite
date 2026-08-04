class SauceLoginPage {
    elements = {
        usernameInput: () => cy.get('#user-name'),
        passwordInput: () => cy.get('#password'),
        loginButton: () => cy.get('#login-button')
    }

    visit() {
        cy.visit('https://www.saucedemo.com/')
    }

    login(username, password) {
        if(username) 
            this.elements.usernameInput().type(username);
        if(password) 
            this.elements.passwordInput().type(password);
        this.elements.loginButton().click();
    }
}

export const sauceLoginPage = new SauceLoginPage();