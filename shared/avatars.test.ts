import { describe, expect, it } from 'vitest';
import { CHARACTERS, COLORS, HATS, cleanAvatar, randomAvatar } from './avatars';

describe('avatars', () => {
  it('accepts valid specs and rejects tampered input', () => {
    expect(cleanAvatar({ e: 0, h: 0, c: 0 })).toEqual({ e: 0, h: 0, c: 0 });
    expect(cleanAvatar({ e: CHARACTERS.length, h: 0, c: 0 })).toBeUndefined();
    expect(cleanAvatar({ e: 1, h: -1, c: 0 })).toBeUndefined();
    expect(cleanAvatar({ e: 1.5, h: 0, c: 0 })).toBeUndefined();
    expect(cleanAvatar({ e: '<img>', h: 0, c: 0 })).toBeUndefined();
    expect(cleanAvatar(null)).toBeUndefined();
    // extra fields are dropped
    expect(cleanAvatar({ e: 2, h: 3, c: 4, evil: 'x' })).toEqual({ e: 2, h: 3, c: 4 });
  });

  it('random avatars are always valid', () => {
    for (let i = 0; i < 500; i++) expect(cleanAvatar(randomAvatar())).toBeDefined();
    expect(HATS[0]).toBe('');
    expect(new Set(CHARACTERS).size).toBe(CHARACTERS.length);
    expect(COLORS.length).toBeGreaterThan(5);
  });
});
