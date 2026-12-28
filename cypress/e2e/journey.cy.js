import { pressLetter } from '../support/letter.js';
import { fakeMicrophone } from '../support/microphone.js';
import {
  app, closeMemory, flipCoupon, nextButton, openMemory, plantFlowers, SCENE, typePin,
} from '../support/scenes.js';

// Smoke test: proves the scenes connect. Details belong to each scene's own spec.
describe('Journey', () => {
  it('goes from the PIN to the last coupon', () => {
    const mic = fakeMicrophone();
    cy.visitScene(SCENE.lock, mic.install);
    typePin(app.pin);

    cy.getByRole('heading', { name: app.garden.title }).should('be.visible');
    plantFlowers(app.garden.flowersToContinue);
    nextButton().click();

    app.memories.items.forEach((memory, index) => {
      openMemory(index);
      closeMemory(memory);
    });
    nextButton().click();

    cy.contains(app.rose.note, { timeout: 40_000 }).should('be.visible');
    nextButton().click();

    cy.getByRole('heading', { name: app.cake.title }).should('be.visible');
    cy.contains(app.ui.loading).should('not.exist');
    cy.contains('button', app.cake.micButton).click();
    cy.contains(app.cake.listening).should('be.visible');
    mic.blow();
    cy.contains(app.cake.happy, { timeout: 30_000 }).should('be.visible');
    nextButton().click();

    pressLetter();
    cy.getByRole('button', { name: app.letter.nextCta, timeout: 25_000 }).click();

    cy.getByRole('heading', { name: app.finale.couponsTitle, timeout: 20_000 }).should('be.visible');
    app.finale.coupons.forEach((_, index) => flipCoupon(index));
    cy.contains(app.finale.closing).should('be.visible');
  });
});
