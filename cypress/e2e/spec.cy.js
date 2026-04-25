describe('Uphaar Mitra Application E2E', () => {
  it('successfully loads and renders the main chat interface', () => {
    cy.visit('/')
    cy.contains('Namaste! 🙏')
    cy.get('input').should('exist')
  })
})
