import { describe, it, expect } from 'vitest'
import { increaseHunger } from './jauge'

describe('increaseHunger', () => {
  it('augmente la faim après attente', async () => {
    const pet = { hunger: 0 };

    await increaseHunger(pet);

    expect(pet.hunger).toBe(10);
  });
});