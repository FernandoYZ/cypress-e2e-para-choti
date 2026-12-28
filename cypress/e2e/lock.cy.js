import { app, SCENE, typePin } from '../support/scenes.js';

const wrongPin = [...app.pin].map((digit) => (Number(digit) + 1) % 10).join('');
const filledDots = (count) => cy.get('[role="status"] .is-on').should('have.length', count);

describe('Lock', () => {
  beforeEach(() => {
    cy.visitScene(SCENE.lock);
    cy.getByRole('heading', { name: app.lock.title }).should('be.visible');
  });

  it('opens the garden with the right PIN', () => {
    cy.contains(app.pinHint).should('be.visible');
    typePin(app.pin);
    cy.getByRole('heading', { name: app.garden.title }).should('be.visible');
  });

  it('clears a wrong PIN and lets her try again', () => {
    typePin(wrongPin);
    cy.get('[role="status"]').should('have.class', 'is-wrong');
    filledDots(0);
    cy.getByRole('heading', { name: app.lock.title }).should('be.visible');

    typePin(app.pin);
    cy.getByRole('heading', { name: app.garden.title }).should('be.visible');
  });

  it('deletes the last digit', () => {
    typePin(app.pin.slice(0, 2));
    filledDots(2);
    cy.get('[data-key="⌫"]').click();
    filledDots(1);

    typePin(app.pin.slice(1));
    cy.getByRole('heading', { name: app.garden.title }).should('be.visible');
  });

  it('starts the music on the first tap and lets her mute it', () => {
    cy.get('#music').should('not.be.visible');
    typePin(app.pin[0]);
    cy.getByRole('button', { name: app.ui.musicOn }).click();
    cy.getByRole('button', { name: app.ui.musicOff }).click();
    cy.getByRole('button', { name: app.ui.musicOn }).should('be.visible');
  });
});
