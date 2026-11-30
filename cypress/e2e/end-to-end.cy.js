import { faker } from '@faker-js/faker'

describe('Fluxo End-to-End - Hub de Leitura', () => {
  it('Deve realizar cadastro e login de um novo usuário com sucesso', () => {
    const nome = faker.person.fullName()
    const email = faker.internet.email().toLowerCase()
    const senha = faker.internet.password({ length: 8 })

    // 1. Acessar a página de cadastro
    cy.visit('/register.html')

    // 2. Preencher e enviar o formulário de cadastro
    cy.cadastrarUsuario(nome, email, senha)

    // 3. Validar o sucesso do cadastro
    cy.contains(/sucesso|criada|cadastro|bem-vindo/i).should('be.visible')

    // 4. Acessar a página de login
    cy.visit('/login.html')

    // 5. Preencher e enviar o formulário de login com os mesmos dados
    cy.fazerLogin(email, senha)

    // 6. Validar o sucesso do login
    cy.contains(/sair|logout|bem-vindo|catálogo|livros/i).should('be.visible')
  })
})