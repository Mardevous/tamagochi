import { describe, it, expect, vi } from 'vitest'
import { alertHunger } from './faim'

describe('alertHunger', () => {
  it('appelle la notification', () => {
    const notify = vi.fn()

    alertHunger(notify)

    expect(notify).toHaveBeenCalledOnce()
    expect(notify).toHaveBeenCalledWith(
      'Votre animal a faim'
    );
  });
});