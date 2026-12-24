import { describe, expect, it } from 'vitest';
import { findBySlug, formatIstMonth, jsonLdText, mealsLabel, monthlyEstimatePaise, placeSlug, priceRangeLabel } from '../src';

describe('SEO page helpers (G1)', () => {
  it('turns area names into URL slugs', () => {
    expect(placeSlug('Patia')).toBe('patia');
    expect(placeSlug('KIIT Square')).toBe('kiit-square');
    expect(placeSlug('Unit 4')).toBe('unit-4');
    expect(placeSlug('  Nandankanan Road ')).toBe('nandankanan-road');
    expect(placeSlug('Bhubaneswar & Cuttack')).toBe('bhubaneswar-and-cuttack');
    expect(placeSlug('Café Lane')).toBe('cafe-lane');
    expect(placeSlug('---')).toBe('');
  });

  it('finds an area by its slug, whatever the case', () => {
    const areas = [{ name: 'Patia' }, { name: 'KIIT Square' }, { name: 'Unit 4' }];
    expect(findBySlug(areas, 'kiit-square')).toEqual({ name: 'KIIT Square' });
    expect(findBySlug(areas, 'KIIT-Square')).toEqual({ name: 'KIIT Square' });
    expect(findBySlug(areas, 'unit-4')).toEqual({ name: 'Unit 4' });
    expect(findBySlug(areas, 'nowhere')).toBeUndefined();
    expect(findBySlug(areas, '')).toBeUndefined();
  });

  it('estimates a month from the price per meal and meals a week', () => {
    // ₹65 a meal, lunch Mon–Sat: 65 × 6 × 52/12 = ₹1,690.
    expect(monthlyEstimatePaise(6500, 6)).toBe(169000);
    // ₹60 a meal, lunch + dinner every day: 60 × 14 × 52/12 = ₹3,640.
    expect(monthlyEstimatePaise(6000, 14)).toBe(364000);
    // Rounded to the rupee: 70.50 × 5 × 52/12 = 1,527.5 → ₹1,528.
    expect(monthlyEstimatePaise(7050, 5)).toBe(152800);
    expect(monthlyEstimatePaise(0, 6)).toBe(0);
    expect(monthlyEstimatePaise(6500, 0)).toBe(0);
  });

  it('labels meals and price ranges', () => {
    expect(mealsLabel('lunch')).toBe('Lunch');
    expect(mealsLabel('lunch+dinner')).toBe('Lunch + dinner');
    expect(mealsLabel('brunch')).toBe('brunch');
    expect(priceRangeLabel(6000, 8000)).toBe('₹60 – ₹80');
    expect(priceRangeLabel(7000, 7000)).toBe('₹70');
  });

  it('names the month in IST', () => {
    // 31 Dec 20:00 UTC is already 1 Jan in India.
    expect(formatIstMonth('2026-12-31T20:00:00Z')).toBe('January 2027');
    expect(formatIstMonth('2026-12-24T10:00:00+05:30')).toBe('December 2026');
  });

  it('keeps JSON-LD from closing its script tag', () => {
    const text = jsonLdText({ name: '</script><script>alert(1)</script>' });
    expect(text).not.toContain('<');
    expect(JSON.parse(text)).toEqual({ name: '</script><script>alert(1)</script>' });
  });
});
