// The song is not under test: keep it silent while the suite runs.
const muteSong = (win) => {
  win.HTMLMediaElement.prototype.play = () => Promise.resolve();
};

/** Opens the app at a scene (see SCENE in scenes.js). `setup(win)` runs before any app code. */
Cypress.Commands.add('visitScene', (scene, setup = () => {}) => {
  cy.visit(`/?scene=${scene}`, {
    onBeforeLoad(win) {
      muteSong(win);
      setup(win);
    },
  });
});
