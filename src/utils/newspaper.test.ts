import test from 'node:test';
import assert from 'node:assert/strict';
import { EDITIONS, resolveActiveLang } from '../data/editions/index';
import {
  NANO_BANANA_PROMPTS,
  isSafeImageSource,
  loadSharedMedia,
  normalizeEmbedVideoUrl,
  saveSharedImage,
  saveSharedVideo,
} from '../data/sharedMedia';
import { LANGUAGES, type RubricId } from '../data/types';
import { buildStandaloneEditionHtml } from './htmlExporter';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

const REQUIRED_RUBRIC_ORDER: RubricId[] = [
  'ueberregional',
  'bangkok',
  'pattaya',
  'koh-samui',
  'koh-chang',
  'phuket',
  'chiang-mai',
  'isaan',
];

test('all 7 language editions exist with strict 8-rubric structure and 5 articles per rubric', () => {
  assert.equal(LANGUAGES.length, 7);
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    assert.ok(edition, `Missing edition for ${lang.code}`);
    assert.deepEqual(
      edition.rubrics.map((r) => r.id),
      REQUIRED_RUBRIC_ORDER,
      `Rubric order mismatch in ${lang.code}`
    );
    for (const rubric of edition.rubrics) {
      assert.equal(rubric.articles.length, 5, `${lang.code}/${rubric.id} should have 5 articles`);
      assert.equal(rubric.weather.days.length, 3, `${lang.code}/${rubric.id} should have 3-day weather`);
    }
    assert.equal(edition.rubrics[0].includeVideoPlaceholder, true);
    assert.match(
      edition.ui.impressumAiNotice,
      /Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft\./
    );
  }
});

test('German master edition has substantial articles (~8-12 sentences each) and all Nano Banana prompts', () => {
  const de = EDITIONS.de;
  for (const rubric of de.rubrics) {
    for (const article of rubric.articles) {
      const fullText = article.paragraphs.join(' ');
      const sentences = fullText.split(/[.!?]+/).filter((s) => s.trim().length > 12);
      assert.ok(
        sentences.length >= 8,
        `German article ${article.id} has only ${sentences.length} sentences`
      );
      if (article.photoSlotId) {
        assert.ok(
          NANO_BANANA_PROMPTS[article.photoSlotId].length > 40,
          `Missing English Nano Banana prompt for ${article.photoSlotId}`
        );
      }
    }
  }
});

test('resolveActiveLang resolves HTML page paths, query overrides, and doc attributes accurately', () => {
  assert.equal(resolveActiveLang({ pathname: '/en.html', search: '', docLangAttr: 'de', override: null }), 'en');
  assert.equal(resolveActiveLang({ pathname: '/th.html', search: '', docLangAttr: 'de', override: null }), 'th');
  assert.equal(resolveActiveLang({ pathname: '/', search: '?lang=ru', docLangAttr: 'de', override: null }), 'ru');
  assert.equal(resolveActiveLang({ pathname: '/', search: '', docLangAttr: 'fr', override: null }), 'fr');
  assert.equal(resolveActiveLang({ pathname: '/en.html', search: '', docLangAttr: 'en', override: 'es' }), 'es');
});

test('shared media persistence saves, syncs across editions, and clears cleanly', () => {
  const storage = createMemoryStorage();
  saveSharedImage('photo_nat_cremation', 'https://example.com/cremation.jpg', storage);
  const loaded = loadSharedMedia(storage);
  assert.equal(loaded.images.photo_nat_cremation, 'https://example.com/cremation.jpg');

  saveSharedImage('photo_nat_cremation', null, storage);
  assert.equal(loadSharedMedia(storage).images.photo_nat_cremation, undefined);

  saveSharedVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ', storage);
  assert.equal(loadSharedMedia(storage).videoUrl, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
});

test('URL sanitizers accept safe media URLs and reject javascript: injection', () => {
  assert.equal(isSafeImageSource('https://example.com/a.jpg'), true);
  assert.equal(isSafeImageSource('/src/assets/images/test.jpg'), true);
  assert.equal(isSafeImageSource('data:image/jpeg;base64,abc123'), true);
  assert.equal(isSafeImageSource('javascript:alert(1)'), false);

  const yt = normalizeEmbedVideoUrl('https://www.youtube.com/watch?v=abc123');
  assert.deepEqual(yt, { kind: 'iframe', src: 'https://www.youtube-nocookie.com/embed/abc123' });
  const mp4 = normalizeEmbedVideoUrl('https://cdn.example.com/clip.mp4');
  assert.deepEqual(mp4, { kind: 'video', src: 'https://cdn.example.com/clip.mp4' });
  assert.equal(normalizeEmbedVideoUrl('javascript:alert(1)'), null);
});

test('standalone HTML exporter outputs valid linked broadsheet HTML and hides prompt when image is present', () => {
  const htmlWithoutPhoto = buildStandaloneEditionHtml(EDITIONS.de, {}, '');
  assert.match(htmlWithoutPhoto, /THAILAND AKTUELL/);
  assert.match(htmlWithoutPhoto, /Stephan Schmidt, Liebigstraße 29, 30163 Hannover, stephan@trindo\.de/);
  assert.match(htmlWithoutPhoto, /thailand-aktuell-th\.html/);
  assert.match(htmlWithoutPhoto, /data-active-lang="de"/);

  const htmlWithPhoto = buildStandaloneEditionHtml(
    EDITIONS.en,
    { photo_nat_cremation: '/images/custom.jpg' },
    'https://www.youtube.com/watch?v=test123'
  );
  assert.match(htmlWithPhoto, /data-active-lang="en"/);
  assert.match(htmlWithPhoto, /src="\/images\/custom\.jpg"/);
  assert.match(htmlWithPhoto, /class="photo-placeholder" style="display:none"/);
});
