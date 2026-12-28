/** Replaces the microphone with a generated tone. Call `install` from a visitScene setup. */
export function fakeMicrophone() {
  let gain;
  let stream;
  return {
    install(win) {
      cy.stub(win.navigator.mediaDevices, 'getUserMedia')
        .as('getUserMedia')
        .callsFake(async () => {
          const ctx = new win.AudioContext();
          await ctx.resume();
          const tone = ctx.createOscillator();
          gain = ctx.createGain();
          gain.gain.value = 0;
          const output = ctx.createMediaStreamDestination();
          tone.connect(gain).connect(output);
          tone.start();
          stream = output.stream;
          return stream;
        });
    },
    blow: () => cy.then(() => { gain.gain.value = 0.8; }),
    shouldBeReleased: () =>
      cy.wrap(null).should(() => {
        expect(stream.getTracks().map((track) => track.readyState)).to.deep.equal(['ended']);
      }),
  };
}

export const denyMicrophone = (win) => {
  cy.stub(win.navigator.mediaDevices, 'getUserMedia').rejects(
    new win.DOMException('Permission denied', 'NotAllowedError'),
  );
};
