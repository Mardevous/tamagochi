import { describe, it, expect } from 'vitest'
import { checkStatus } from './mort'

describe('checkStatus', () => {
  it('meurt si la faim atteint 100', () => {
    const pet = {
      hunger: 100,
      alive: true
    }

    checkStatus(pet)

    expect(pet.alive).toBe(false)
  });
});