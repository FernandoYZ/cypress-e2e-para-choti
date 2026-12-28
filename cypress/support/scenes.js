export const app = Cypress.expose('app');

export const SCENE = { lock: 0, garden: 1, memories: 2, rose: 3, cake: 4, letter: 5, finale: 6 };

export const nextButton = (options) => cy.getByRole('button', { name: app.ui.next, ...options });

export const typePin = (pin) => [...pin].forEach((digit) => cy.get(`[data-key="${digit}"]`).click());

export const plantFlowers = (count) => {
  for (let i = 0; i < count; i++) cy.get('canvas').click(80 + i * 50, 500);
};

// Hearts float forever, so Cypress must not wait for them to stand still.
export const openMemory = (index) => cy.get(`[data-index="${index}"]`).click({ waitForAnimations: false });

export const closeMemory = (memory) => cy.contains('figure', memory.title).click();

export const flipCoupon = (index) => cy.get(`[data-i="${index}"]`).click();
