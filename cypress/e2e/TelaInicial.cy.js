/// <reference types="cypress"/>

describe('encontra tela Inicial', ()=>{
   it('Acessar Site', ()=>{

    cy.visit('https://front.serverest.dev/')

    cy.contains('Login').should('be.visible')

    cy.get('[data-testid="cadastrar"]') .click()

    cy.get('input[data-testid="nome"]')
       .should('have.attr', 'placeholder', 'Digite seu nome').type('Marcio Roberto')

    const email = `marcio${Date.now()}@gmail.com`   // 👈 Gera um e-mail único
    cy.get('input[data-testid="email"]').type(email)

    cy.get('input[data-testid="password"]')
     .should('have.attr', 'placeholder', 'Digite sua senha')
     .type('12345@')

     cy.get('input[data-testid="checkbox"]').click()

     cy.get('button[data-testid="cadastrar"]').click()
 
  

   })

})
