/// <reference types="cypress"/>

describe('Testar Página Home', ()=>{

     before(() => {
    cy.garanteUsuarioExiste()
  })

it('Deve acessar a tela home após login', () => {
        cy.visit('https://front.serverest.dev/login')

        
        cy.get('input[data-testid="email"]').type('marcio.roberto@gmail.com')

        cy.get('input[data-testid="senha"]').type('12345@')

        cy.get('button[data-testid="entrar"]').click()

        cy.url().should('include', '/admin/home')

        cy.get('h1')
        .should('contain.text', `Bem Vindo`)

         const secoesEsperadas = [
      'Cadastrar Usuários',
      'Listar Usuários',
      'Cadastrar Produtos',
      'Listar Produtos',
      'Relatórios'
    ]

    secoesEsperadas.forEach((texto) => {
      cy.contains('h5', texto).should('be.visible')
    })
    
    })

})