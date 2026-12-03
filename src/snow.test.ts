import { isChristmasSeason } from './snow';

describe('isChristmasSeason', () => {
  it('runs from 1 December to 31 December, local time', () => {
    expect(isChristmasSeason(new Date(2026, 10, 30, 23, 59))).toBe(false); // 30 Nov
    expect(isChristmasSeason(new Date(2026, 11, 1, 0, 0))).toBe(true); //  1 Dec
    expect(isChristmasSeason(new Date(2026, 11, 31, 23, 59))).toBe(true); // 31 Dec
    expect(isChristmasSeason(new Date(2027, 0, 1, 0, 0))).toBe(false); //   1 Jan
  });
});
