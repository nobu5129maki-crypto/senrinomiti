import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { resolveSpotImageUrl } from '../js/spot-image.js';
import { wikiTitleMatchesSpot } from '../js/wiki-images.js';
import { findExactSpotByName } from '../js/spots.js';
import { searchLocalPlaces } from '../js/geocode.js';

describe('destination images', () => {
  it('resolves 金閣寺 to its own photo', () => {
    const url = resolveSpotImageUrl('kinkakuji', '金閣寺');
    assert.ok(url && url.startsWith('http'), '金閣寺の画像URLが必要');
  });

  it('resolves 凱旋門 without using the Eiffel Tower photo', () => {
    const url = resolveSpotImageUrl('arc-de-triomphe', '凱旋門');
    assert.ok(url && /Arc_de_Triomphe/i.test(url), `凱旋門の専用画像が必要: ${url}`);
    assert.equal(/Eiffel/i.test(url), false);
  });

  it('resolves 姫路城 and 吉備津神社 to different photos', () => {
    const himeji = resolveSpotImageUrl('himeji-castle', '姫路城');
    const kibitsu = resolveSpotImageUrl('kibitsu-jinja', '吉備津神社');
    assert.match(himeji, /Himeji_castle_in_may_2015/);
    assert.match(himeji, /\/c\/c1\//);
    assert.match(kibitsu, /Kibitsu_Jinja/);
    assert.notEqual(himeji, kibitsu);
  });

  it('resolves 岡山県の後楽園 to the garden photo, not Tokyo Dome', () => {
    const spot = findExactSpotByName('岡山県　後楽園');
    assert.equal(spot?.id, 'korakuen');
    const url = resolveSpotImageUrl(spot.id, '後楽園');
    assert.match(url, /Okayama_Korakuen_Garden01/);
    assert.equal(/Tokyo_Dome/i.test(url), false);

    const hits = searchLocalPlaces('岡山県　後楽園', 'japan');
    assert.equal(hits[0]?.spotId, 'korakuen');
  });

  it('does not treat a mismatched Wikipedia title as the same spot', () => {
    assert.equal(wikiTitleMatchesSpot('姫路城', '吉備津神社'), false);
    assert.equal(wikiTitleMatchesSpot('吉備津神社', '吉備津神社'), true);
    assert.equal(wikiTitleMatchesSpot('姫路城', '姫路城'), true);
  });

  it('keeps Wikimedia hash paths consistent with the file names', () => {
    const text = fs.readFileSync(new URL('../js/image-urls.js', import.meta.url), 'utf8');
    const entries = [...text.matchAll(/^\s+(\w+):\s*'(https:\/\/upload\.wikimedia\.org[^']+)'/gm)];
    assert.ok(entries.length > 300, '画像URLが読み取れること');

    const bad = [];
    for (const [, key, url] of entries) {
      const decoded = decodeURIComponent(url.split('?')[0]);
      const thumb = decoded.match(/\/(?:commons|ja)\/thumb\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+)\//);
      const direct = decoded.match(/\/(?:commons|ja)\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+)$/);
      const parts = thumb || direct;
      if (!parts) {
        bad.push(`${key}: パスを解釈できない`);
        continue;
      }
      const md5 = crypto.createHash('md5').update(parts[3]).digest('hex');
      if (md5[0] !== parts[1] || md5.slice(0, 2) !== parts[2]) {
        bad.push(`${key}: ${parts[1]}/${parts[2]} ではなく ${md5[0]}/${md5.slice(0, 2)}`);
      }
    }
    assert.deepEqual(bad, []);
  });
});
