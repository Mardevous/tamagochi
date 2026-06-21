import { describe, it, expect, vi } from 'vitest'
import { savePet } from './save'

describe('savePet', () => {
  it('retourne les données sauvegardées', async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            success: true
          })
      })
    );

    const result = await savePet()

    expect(result.success).toBe(true)
  });
});