import { linkRel } from '../link-rel';

describe('linkRel', () => {
  it('adds noopener to a link that opens another tab, whatever the case of the target', () => {
    expect(linkRel('_blank', null)).toBe('noopener');
    expect(linkRel('_BLANK', 'external')).toBe('external noopener');
    expect(linkRel(' _Blank ', 'noopener')).toBe('noopener');
  });

  it('keeps the rel as passed for other targets, and nothing when there is none', () => {
    expect(linkRel('_self', 'external')).toBe('external');
    expect(linkRel(null, null)).toBeUndefined();
    expect(linkRel('_self', '')).toBeUndefined();
  });
});
