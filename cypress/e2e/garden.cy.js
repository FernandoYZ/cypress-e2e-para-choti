import { app, nextButton, plantFlowers, SCENE } from '../support/scenes.js';

describe('Garden', () => {
  it('counts the days together', () => {
    const [year, month, day] = app.togetherSince.split('-').map(Number);
    cy.clock(new Date(year, month - 1, day + 100, 12), ['Date']);
    cy.visitScene(SCENE.garden);
    cy.contains(app.garden.after100Days).should('be.visible');
  });

  it('shows a love note on each tap and continues after enough flowers', () => {
    cy.visitScene(SCENE.garden);
    cy.getByRole('heading', { name: app.garden.title }).should('be.visible');

    plantFlowers(1);
    cy.get('.float-text').invoke('text').should('be.oneOf', app.garden.messages);

    plantFlowers(app.garden.flowersToContinue - 2);
    nextButton().should('not.exist');
    plantFlowers(1);
    nextButton().click();
    cy.getByRole('heading', { name: app.memories.title }).should('be.visible');
  });
});
