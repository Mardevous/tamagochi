import { describe, it, expect } from 'vitest'
import { play } from './play'

describe('play', () => {
  it('consomme de l énergie', () => {
    const pet = { energy: 100 }

    play(pet)

    expect(pet.energy).toBe(85)
  });
});