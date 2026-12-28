import { pressLetter, releaseLetter } from '../support/letter.js';
import { app, SCENE } from '../support/scenes.js';

const { greeting, paragraphs, finale, nextCta } = app.letter;

describe('Letter', () => {
  it('stays closed when she lets go too early', () => {
    cy.clock();
    cy.visitScene(SCENE.letter);
    cy.getByRole('button', { name: app.letter.hold }).should('exist');
    cy.tick(100); // first frame: the scene fades in

    pressLetter();
    cy.tick(1_000);
    releaseLetter();
    cy.tick(3_000);
    cy.contains(greeting).should('not.exist');
  });

  it('opens after holding and reveals the whole letter', () => {
    cy.visitScene(SCENE.letter);
    pressLetter();
    cy.contains(greeting).should('be.visible');

    paragraphs.forEach((text) => cy.contains(text).scrollIntoView().should('be.visible'));
    cy.contains(app.signature).scrollIntoView().should('be.visible');
    cy.contains(finale).scrollIntoView().should('be.visible');
    cy.getByRole('button', { name: nextCta }).click();
    cy.contains(app.finale.lines[0]).should('be.visible');
  });
});
