import {describe,it, expect, vi} from 'vitest'
import { startLoop } from './game'

describe('startLoop', () => {
  it('augmente la faim chaque seconde', () => {
    vi.useFakeTimers();

    const pet = {
      hunger: 0
    };

    startLoop(pet);

    vi.advanceTimersByTime(1000);

    expect(pet.hunger).toBe(1);

    vi.useRealTimers();
  });
});