
// ----- GARANTE QUE O USUÁRIO EXISTE -----
Cypress.Commands.add('garanteUsuarioExiste', () => {
  const usuario = {
    nome: "Marcio Roberto",
    email: "marcio.roberto@gmail.com",
    password: "12345@",
    administrador: "true"
  }

  cy.request({
    method: "GET",
    url: "https://serverest.dev/usuarios",
    failOnStatusCode: false
  }).then((resp) => {

    // Filtra manualmente os usuários
    const existe = resp.body.usuarios.some(u => u.email === usuario.email)

    if (!existe) {
      cy.log("Usuário não existe → criando...")
      cy.request("POST", "https://serverest.dev/usuarios", usuario)
    } else {
      cy.log("Usuário já existe")
    }

    

  })
})

// ----- LOGIN -----
Cypress.Commands.add('login', () => {
  cy.visit('https://front.serverest.dev/login')

  cy.get('input[data-testid="email"]').type('marcio.roberto@gmail.com')
  cy.get('input[data-testid="senha"]').type('12345@')

  cy.get('button[data-testid="entrar"]').click()

  cy.url().should('include', '/admin/home')
})