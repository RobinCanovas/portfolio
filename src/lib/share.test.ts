import { describe, expect, it } from 'vitest';
import { buildVCard } from './share';

describe('buildVCard', () => {
  const base = { name: 'Robin Canovas', title: 'Student', email: 'a@b.c', linkedin: 'https://www.linkedin.com/in/x' };

  it('lists the GitHub profile as a second URL when given', () => {
    const card = buildVCard({ ...base, github: 'https://github.com/x' });
    expect(card.split('\r\n')).toEqual(expect.arrayContaining(['URL:https://www.linkedin.com/in/x', 'URL:https://github.com/x']));
  });

  it('leaves no empty line without a GitHub profile', () => {
    const card = buildVCard(base);
    expect(card).not.toContain('github');
    expect(card.split('\r\n')).not.toContain('');
  });
});
