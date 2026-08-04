import { loginPage } from '../support/pages/LoginPage';

describe('Autenticacion en Herokuapp', () => {
    beforeEach(() => {
        loginPage.visit();
    })

    it('Login con credenciales correctas', () => {
        loginPage.login('tomsmith', 'SuperSecretPassword!')
        cy.get('.flash.success').should('contain', 'You logged into a secure area!')
    })
    it('Login con credenciales incorrectas', () => {
        loginPage.login('usuario_incorrecto', 'contraseña_incorrecta')
        cy.get('.flash.error').should('contain', 'Your username is invalid!')
    })
    it('Login con campos vacíos', () => {
        loginPage.login('', '')
        cy.get('.flash.error').should('contain', 'Your username is invalid!')
    })  

})