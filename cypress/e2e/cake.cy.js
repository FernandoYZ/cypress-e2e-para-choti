import { denyMicrophone, fakeMicrophone } from '../support/microphone.js';
import { app, nextButton, SCENE } from '../support/scenes.js';

const MODEL = '**/models/cake.glb';
const micButton = () => cy.contains('button', app.cake.micButton);
// Taps the canvas container: the loading text sits on top of the canvas, but a tap on it counts too.
const tapCake = (times = 1) => {
  for (let i = 0; i < times; i++) cy.get('canvas').parent().click();
};
const modelIsLoaded = () => cy.contains(app.ui.loading).should('not.exist');

describe('Cake', () => {
  it('blows out the candles with the microphone and releases it', () => {
    const mic = fakeMicrophone();
    cy.visitScene(SCENE.cake, mic.install);
    cy.getByRole('heading', { name: app.cake.title }).should('be.visible');
    modelIsLoaded();

    micButton().click();
    cy.contains(app.cake.listening).should('be.visible');
    cy.contains(app.cake.happy).should('not.exist');

    mic.blow();
    cy.contains(app.cake.happy, { timeout: 30_000 }).should('be.visible');
    mic.shouldBeReleased();
    nextButton().click();
    cy.getByRole('button', { name: app.letter.hold }).should('be.visible');
  });

  it('offers tapping when the microphone hears nothing', () => {
    cy.visitScene(SCENE.cake, fakeMicrophone().install);
    micButton().click();
    cy.contains(app.cake.listening).should('be.visible');
    cy.contains(app.cake.tapFallback).should('not.be.visible');
    cy.contains(app.cake.tapFallback, { timeout: 15_000 }).should('be.visible');
  });

  it('puts out one candle per tap when the microphone is denied', () => {
    cy.visitScene(SCENE.cake, denyMicrophone);
    modelIsLoaded();
    micButton().click();
    cy.contains(app.cake.tapFallback).should('be.visible');

    tapCake(app.age - 1);
    cy.contains(app.cake.happy).should('not.exist');
    tapCake();
    cy.contains(app.cake.happy).should('be.visible');
  });

  it('does not trap her when the cake model fails to load', () => {
    cy.intercept(MODEL, { statusCode: 500 });
    cy.visitScene(SCENE.cake, denyMicrophone);
    cy.contains('🎂').should('be.visible');
    micButton().click();
    tapCake();
    cy.contains(app.cake.happy).should('be.visible');
  });

  describe('while the cake model is still loading', () => {
    const slowModel = () => cy.intercept(MODEL, (req) => req.on('response', (res) => res.setDelay(6_000)));

    it('ignores taps, then lets her put out the candles', () => {
      slowModel();
      cy.visitScene(SCENE.cake, denyMicrophone);
      micButton().click();
      cy.contains(app.cake.tapFallback).should('be.visible');
      cy.contains(app.ui.loading).should('be.visible');
      tapCake();
      cy.contains(app.cake.happy).should('not.exist');

      modelIsLoaded();
      tapCake(app.age);
      cy.contains(app.cake.happy).should('be.visible');
    });

    it('ignores blowing until the candles are on screen', () => {
      const mic = fakeMicrophone();
      slowModel();
      cy.visitScene(SCENE.cake, mic.install);
      micButton().click();
      cy.contains(app.cake.listening).should('be.visible');
      mic.blow();
      // `then` does not retry: the cake must already be there when the celebration appears.
      cy.contains(app.cake.happy, { timeout: 30_000 }).then(($happy) => {
        expect($happy[0].ownerDocument.querySelectorAll('.loading'), 'loading text').to.have.length(0);
      });
    });
  });
});
