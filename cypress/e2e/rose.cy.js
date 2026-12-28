import { app, nextButton, SCENE } from '../support/scenes.js';

const BLOOM_TIMEOUT = 40_000; // blooms in 4.5 s at full speed, slower when WebGL runs on the CPU

// Both fallback screens look the same: the progress dots tell which scene is on.
const atScene = (scene) => cy.get('.progress .is-done').should('have.length', scene + 1);

describe('Rose', () => {
  it('blooms, shows the note and continues to the cake', () => {
    cy.visitScene(SCENE.rose);
    cy.getByRole('heading', { name: app.rose.title }).should('be.visible');
    cy.contains(app.rose.text).should('be.visible');
    cy.get('canvas').should('be.visible');
    nextButton().should('not.exist');

    cy.contains(app.rose.note, { timeout: BLOOM_TIMEOUT }).should('be.visible');
    nextButton().click();
    cy.getByRole('heading', { name: app.cake.title }).should('be.visible');
  });

  it('still lets her continue when WebGL is unavailable', () => {
    cy.visitScene(SCENE.rose, (win) => {
      const original = win.HTMLCanvasElement.prototype.getContext;
      win.HTMLCanvasElement.prototype.getContext = function getContext(type, ...args) {
        return type.startsWith('webgl') ? null : original.call(this, type, ...args);
      };
    });
    atScene(SCENE.rose);
    nextButton().click();
    // The cake needs WebGL too, so it also falls back and must not trap her.
    atScene(SCENE.cake);
    nextButton().click();
    cy.getByRole('button', { name: app.letter.hold }).should('be.visible');
  });
});
