import { app, flipCoupon, SCENE } from '../support/scenes.js';

const { closing, coupons, couponsTitle, lines, redeem, replay } = app.finale;

describe('Finale', () => {
  it('tells the story, reveals the coupons and starts over', () => {
    cy.visitScene(SCENE.finale);
    lines.forEach((line) => cy.contains(line).should('be.visible'));
    cy.getByRole('heading', { name: couponsTitle, timeout: 20_000 }).should('be.visible');

    coupons.forEach((coupon, index) => {
      cy.contains(redeem).should('not.be.visible');
      flipCoupon(index);
      cy.get(`[data-i="${index}"]`).should('have.class', 'is-flipped');
      cy.contains(coupon.title).should('be.visible');
      cy.contains(coupon.text).should('be.visible');
    });

    cy.contains(redeem).should('be.visible');
    cy.contains(closing).should('be.visible');
    cy.getByRole('button', { name: replay }).click();
    cy.getByRole('heading', { name: app.garden.title }).should('be.visible');
  });
});
