import { app } from './scenes.js';

const pointer = { eventConstructor: 'PointerEvent', pointerId: 1, isPrimary: true, button: 0 };
const button = () => cy.getByRole('button', { name: app.letter.hold });

export const pressLetter = () => button().trigger('pointerdown', { ...pointer, buttons: 1 });
export const releaseLetter = () => button().trigger('pointerup', { ...pointer, buttons: 0 });
