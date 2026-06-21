import { describe, it, expect } from 'vitest'
import { feed } from './feed'

describe('feed', () => {
  it('réduit la faim', () => {
    const pet = { hunger: 50 }

    feed(pet);

    expect(pet.hunger).toBe(40);
  });
});