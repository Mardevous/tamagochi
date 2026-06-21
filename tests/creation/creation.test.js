import { describe, expect, it } from 'vitest'
import { createPet } from './creation'

describe('createPet', () => {
  it('crée un animal avec les bonnes valeurs', () => {
    const pet = createPet()

    expect(pet.name).toBe('Tama');
    expect(pet.hunger).toBe(0);
    expect(pet.energy).toBe(100);
    expect(pet.alive).toBe(true);
  });
});