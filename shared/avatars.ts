/** A player's look: indexes into the catalogs below (small, easy to validate, cheap to send). */
export interface AvatarSpec {
  /** character */
  e: number;
  /** hat (0 = none) */
  h: number;
  /** background colour */
  c: number;
}

export const CHARACTERS = [
  '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐸', '🐙', '🦄', '🐧', '🦉', '🐢',
  '🦔', '🐝', '🦖', '🐳', '🐱', '🐶', '🐰', '🐷', '🐵', '🦩', '🦥', '🦦',
  '🤖', '👽', '👻', '🧙', '🥷', '🤠', '🧛', '🧜', '🎅', '🤡', '💀', '🎃',
  '🥨', '🥐', '🍕', '🌮', '🧀', '🍄', '🌵', '🍩',
];

/** headwear; index 0 = bare-headed */
export const HATS = ['', '🎩', '👑', '🎓', '🧢', '👒', '⛑️', '🪖', '🎀', '🌸', '🍀', '🎃', '🍄', '🦴', '🪶', '🌈', '⚡', '🔥'];

/** gradient base hues */
export const COLORS = [0, 22, 42, 75, 130, 165, 190, 212, 240, 270, 300, 330];

export function randomAvatar(rng: () => number = Math.random): AvatarSpec {
  const pick = (n: number) => Math.floor(rng() * n);
  // half of the random avatars wear a hat
  return { e: pick(CHARACTERS.length), h: rng() < 0.5 ? 0 : 1 + pick(HATS.length - 1), c: pick(COLORS.length) };
}

const inRange = (v: unknown, n: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) < n;

/** validate untrusted input; returns undefined when invalid */
export function cleanAvatar(a: unknown): AvatarSpec | undefined {
  if (!a || typeof a !== 'object') return undefined;
  const { e, h, c } = a as AvatarSpec;
  if (!inRange(e, CHARACTERS.length) || !inRange(h, HATS.length) || !inRange(c, COLORS.length)) return undefined;
  return { e, h, c };
}
