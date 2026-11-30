import { faker } from '@faker-js/faker'

describe('Fluxo End-to-End - Hub de Leitura', () => {
  it('Deve realizar cadastro e login de um novo usuário com sucesso', () => {
    // Gera dados dinâmicos e únicos a cada execução
    const nome = faker.person.fullName()
    const email = faker.internet.email().toLowerCase()
    const senha = faker.internet.password({ length: 8 })

    // 1. Acessar a página de cadastro
    cy.visit('/')
    cy.contains('Criar Conta Grátis').click()

    // 2. Preencher e enviar o formulário de cadastro
    cy.cadastrarUsuario(nome, email, senha)

    // 3. Validar o sucesso do cadastro
    cy.contains('Cadastro realizado com sucesso').should('be.visible') // ajuste para a mensagem real da tela

    // 4. Acessar a página de login
   cy.contains('ENTRAR').click()

    // 5. Preencher e enviar o formulário de login com os mesmos dados
    cy.fazerLogin(email, senha)

    // 6. Validar o sucesso do login
    cy.contains(nome).should('be.visible') // ou cy.contains('Sair').should('be.visible')
  })
})
