/// <reference types="cypress" />

describe('Testes da aplicação Agenda de Contatos', () => {

    beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um novo contato', () => {
    cy.get('input[type="text"]').type('Lucas Marques')
    cy.get('input[type="email"]').type('lucasmarques@example.com')
    cy.get('input[type="tel"]').type('84999999999')
    cy.get('button[type="submit"]').click()
    
    cy.contains('Lucas Marques').should('be.visible')
    })

    it('Deve alterar um contato existente', () => {
    cy.get('.edit').last().click() 
    
    cy.get('input[type="text"]').clear().type('Lucas Batman')
    cy.get('input[type="email"]').clear().type('batman@example.com')
    cy.get('input[type="tel"]').clear().type('093618484848418')
    
    cy.get('button[type="submit"]').click() 
    
    cy.contains('Lucas Batman').should('be.visible')
    cy.contains('batman@example.com').should('be.visible')
    cy.contains('093618484848418').should('be.visible')
    })

    it('Deve remover um contato', () => {
    cy.get('.delete').last().click()
    cy.contains('Lucas Batman').should('not.exist')
    })
})