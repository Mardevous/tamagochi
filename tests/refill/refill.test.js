import { describe, it, expect } from 'vitest'
import { reduceHunger } from './refill'

describe('reduceHunger', () => {
  it('ne descend jamais sous zéro', () => {
    expect(reduceHunger(10)).toBe(0)
  });
});