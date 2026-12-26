describe('Home', () => {
  it('renders the main landmark', () => {
    cy.visit('/');
    cy.get('main#main').should('exist');
  });
});
