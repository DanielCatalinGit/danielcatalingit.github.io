describe('Home', () => {
  it('renders the main landmark', () => {
    cy.visit('/');
    cy.get('main#main').should('exist');
  });

  it('serves the English version under /en/', () => {
    cy.visit('/en/');
    cy.get('html').should('have.attr', 'lang', 'en');
  });
});
