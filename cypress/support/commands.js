// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Comando para cadastrar usuário
Cypress.Commands.add('cadastrarUsuario', (nome, email, senha) => {
  cy.get('#name').type(nome)       // ajuste o seletor se no HTML for diferente
  cy.get('#email').type(email)     // ex: input[name="email"]
  cy.get('#password').type(senha)  // ex: input[name="password"]
  cy.get('button[type="submit"]').click()
})

// Comando para fazer login
Cypress.Commands.add('fazerLogin', (email, senha) => {
  cy.get('#email').type(email)
  cy.get('#password').type(senha)
  cy.get('button[type="submit"]').click()
})