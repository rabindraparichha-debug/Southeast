import { describe, expect, it } from 'vitest';
import {
  formatIstDateTime, campaignCode, campaignSource, googleReviewUrl, hiTiffinText, kitchenSharePath, ownCampaign, posterLinkPath, posterTarget,
  qrRuns, whatsappLink,
} from '../src';

describe('campaign codes (G2)', () => {
  it('turns what the team types into a code the lead bot reads back', () => {
    expect(campaignCode('KIIT Hostel 3')).toBe('kiit-hostel-3');
    expect(campaignCode('  Apollo_help desk ')).toBe('apollo-help-desk');
    expect(campaignCode('ig-Dec offer!')).toBe('ig-dec-offer');
    expect(campaignCode('Café--Lane--')).toBe('cafe-lane');
    expect(campaignCode('-patia-')).toBe('patia');
    expect(campaignCode('a'.repeat(60))).toBe('a'.repeat(40));
    // Cut at 40 characters, never ending on a dash.
    expect(campaignCode(`${'b'.repeat(39)}-xyz`)).toBe('b'.repeat(39));
  });

  it('refuses codes the bot would read differently', () => {
    expect(campaignCode('x')).toBeNull(); // the bot needs 2+ characters
    expect(campaignCode('!!')).toBeNull();
    expect(campaignCode('Near')).toBeNull(); // "Hi tiffin near …" is a sentence
    expect(campaignCode('please')).toBeNull();
    expect(campaignCode('vendor-fair')).toBeNull(); // "Hi TIFFIN vendor-…" starts a kitchen sign-up
    expect(campaignCode('kiit-vendor')).toBeNull();
    expect(campaignCode('vendors')).toBe('vendors'); // only the whole word
    expect(campaignCode('nearby')).toBe('nearby');
  });

  it('reads the lead source from the first part, like the bot', () => {
    expect(campaignSource('ig-dec')).toBe('instagram');
    expect(campaignSource('fb-dec')).toBe('instagram');
    expect(campaignSource('gads-patia')).toBe('google_ads');
    expect(campaignSource('web-seo-city')).toBe('website');
    expect(campaignSource('ref-ravi')).toBe('referral');
    expect(campaignSource('jd-x')).toBe('other'); // Justdial leads arrive through lead-intake, not the form
    expect(campaignSource('kiit-hostel-3')).toBe('other');
    expect(hiTiffinText('kiit-hostel-3')).toBe('Hi TIFFIN kiit-hostel-3');
  });
});

describe('where a poster sends people', () => {
  it('prefers WhatsApp, then the website form, else nowhere yet', () => {
    expect(posterTarget('kiit-hostel-3', { whatsapp: true, marketplace: true, number: '+91 90000 00000' }))
      .toEqual({ kind: 'whatsapp', url: 'https://wa.me/919000000000?text=Hi%20TIFFIN%20kiit-hostel-3' });
    expect(posterTarget('kiit-hostel-3', { whatsapp: false, marketplace: true, number: '919000000000' }))
      .toEqual({ kind: 'form', path: '/find?src=other&c=kiit-hostel-3' });
    expect(posterTarget('ig-dec', { whatsapp: false, marketplace: true })).toEqual({ kind: 'form', path: '/find?src=instagram&c=ig-dec' });
    // Customer messages on but no platform number configured: the form.
    expect(posterTarget('patia', { whatsapp: true, marketplace: true, number: '' })).toEqual({ kind: 'form', path: '/find?src=other&c=patia' });
    expect(posterTarget('patia', { whatsapp: true, marketplace: false, number: null })).toEqual({ kind: 'none' });
    expect(posterTarget('patia', { whatsapp: false, marketplace: false, number: '919000000000' })).toEqual({ kind: 'none' });
    expect(posterLinkPath('patia')).toBe('/p/patia');
  });

  it('builds wa.me links only with a full number', () => {
    expect(whatsappLink('919000000000', 'Hi & bye')).toBe('https://wa.me/919000000000?text=Hi%20%26%20bye');
    expect(whatsappLink('12345', 'x')).toBeNull();
    expect(whatsappLink(undefined, 'x')).toBeNull();
  });
});

describe("a kitchen's own link", () => {
  it('tags the lead so D-190 can be applied later', () => {
    expect(kitchenSharePath('maa-tarini-tiffin')).toBe('/k/maa-tarini-tiffin?via=own');
    expect(ownCampaign('maa-tarini-tiffin')).toBe('own-maa-tarini-tiffin');
    expect(ownCampaign('k'.repeat(60))).toHaveLength(60); // leads.campaign holds 60
  });
});

describe('Google review links', () => {
  it('accepts the links Google gives a business', () => {
    for (const url of [
      'https://g.page/r/CbX1abc_DEF-123/review',
      'https://maps.app.goo.gl/AbCdEf123',
      'https://search.google.com/local/writereview?placeid=ChIJ1234',
      'https://www.google.com/maps/place/Maa+Tarini',
      'https://google.co.in/maps?cid=123',
      'https://maps.google.com/?cid=123',
    ]) expect(googleReviewUrl(url)).toBe(url);
    expect(googleReviewUrl('  https://g.page/r/abc/review  ')).toBe('https://g.page/r/abc/review');
    expect(googleReviewUrl(`https://g.page/${'a'.repeat(305)}`)).toHaveLength(320);
  });

  it('refuses anything else', () => {
    for (const url of [
      'http://g.page/r/abc/review', // not https
      'https://g.page.evil.in/r/abc', // not Google
      'https://evil.in/?u=https://g.page/r/abc',
      'https://www.google.com', // no path
      'https://www.google.com/maps place', // spaces
      'https://www.google.com/"><script>',
      `https://g.page/${'a'.repeat(306)}`, // 321 characters
      '',
      null,
    ]) expect(googleReviewUrl(url)).toBeNull();
  });
});

describe('QR code rows', () => {
  it('groups dark modules into runs per row', () => {
    const m = [
      [1, 1, 0, 1],
      [0, 0, 0, 0],
      [1, 0, 1, 1],
      [1, 1, 1, 1],
    ];
    expect(qrRuns(4, (r, c) => m[r]![c] === 1)).toEqual([[[0, 2], [3, 1]], [], [[0, 1], [2, 2]], [[0, 4]]]);
  });
});

describe('IST date and time', () => {
  it('shows day, month and time in India', () => {
    // 09:35 UTC = 15:05 IST.
    expect(formatIstDateTime('2026-12-24T09:35:00Z')).toMatch(/^24 Dec,? 3:05\s?pm$/i);
    // 20:00 UTC on the 31st is already 1 January in India.
    expect(formatIstDateTime('2026-12-31T20:00:00Z')).toMatch(/^1 Jan/);
  });
});
