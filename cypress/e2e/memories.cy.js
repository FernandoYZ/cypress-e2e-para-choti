import { app, closeMemory, nextButton, openMemory, SCENE } from '../support/scenes.js';

const { items, title } = app.memories;

describe('Memories', () => {
  it('shows every photo with its note and then continues', () => {
    cy.visitScene(SCENE.memories);
    cy.contains(`0/${items.length}`).should('be.visible');

    items.forEach((memory, index) => {
      nextButton().should('not.exist');
      openMemory(index);
      cy.contains('figure', memory.title).within(() => {
        cy.contains(memory.date).should('be.visible');
        cy.contains(memory.text).should('be.visible');
        cy.get('img')
          .should('have.attr', 'src', memory.photo)
          .and(($img) => expect($img[0].naturalWidth, 'photo width').to.be.greaterThan(0));
      });
      closeMemory(memory);
      cy.get('figure').should('not.exist');
      cy.contains(`${index + 1}/${items.length}`).should('be.visible');
    });

    nextButton().click();
    cy.getByRole('heading', { name: app.rose.title }).should('be.visible');
  });

  it('does not count the same memory twice', () => {
    cy.visitScene(SCENE.memories);
    for (let i = 0; i < 2; i++) {
      openMemory(0);
      closeMemory(items[0]);
    }
    cy.contains(`1/${items.length}`).should('be.visible');
  });

  it('shows a placeholder when a photo is missing', () => {
    cy.intercept(`**/${items[0].photo}`, { statusCode: 404 });
    cy.visitScene(SCENE.memories);
    cy.getByRole('heading', { name: title }).should('be.visible');
    openMemory(0);
    cy.contains('figure', items[0].title).should('contain', '📷').find('img').should('not.exist');
  });
});
