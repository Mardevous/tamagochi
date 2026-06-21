import { describe, it, expect } from 'vitest'
import { sleep } from './sleep'

describe('sleep', () => {
  it('augmente l énergie', () => {
    const pet = { energy: 50 }

    sleep(pet)

    expect(pet.energy).toBe(70)
  });
});