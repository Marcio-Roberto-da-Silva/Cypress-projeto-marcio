/// <reference types="cypress"/>

describe('Cadastrar Usuários',()=>{

      before(() => {
       cy.garanteUsuarioExiste()
       cy.login()

  })
    it('Deve acessar tela após home', ()=> {

        cy.visit('https://front.serverest.dev/admin/home')

        cy.get('[data-testid="cadastrarUsuarios"]').click()

        cy.url().should('include', '/admin/cadastrarusuarios')

        cy.get('input[placeholder="Digite seu nome"]')       // verifica se existe
          .should('be.visible')                              // aparece na tela
         // .and('have.attr', 'required')                      // é obrigatório (se tiver required)
          .type('Marcio Roberto')                            // digita o nome

          cy.get('input[placeholder="Digite seu email"]')
           .should('be.visible')
           .type(`marcio${Date.now()}@gmail.com`)            // email único

          cy.get('input[placeholder="Digite sua senha"]')
            .should('be.visible')
            .type('12345@')

            cy.get('input[type="checkbox"]').check()

            cy.contains('button', 'Cadastrar').click()





    } )

})