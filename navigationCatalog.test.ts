import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_MODULES,
  CATEGORIES,
  OVERVIEW_SCENE,
  getCategoryById,
  getCategoryForTab,
  getModuleForTab,
  resolveCanonicalTab
} from './navigationCatalog';

test('all 20 segments are organized across exactly 5 categories with no duplicates', () => {
  assert.equal(CATEGORIES.length, 5);
  assert.equal(ALL_MODULES.length, 20);

  const ids = new Set(ALL_MODULES.map((m) => m.id));
  assert.equal(ids.size, 20);

  for (let i = 1; i <= 20; i++) {
    const key = `segment${String(i).padStart(2, '0')}`;
    assert.ok(ids.has(key as any), `Missing ${key} in CATEGORIES`);
  }
});

test('every module has a unique 3D sceneId and non-empty plain-English metadata', () => {
  const scenes = new Set<string>([OVERVIEW_SCENE.sceneId]);
  for (const mod of ALL_MODULES) {
    assert.ok(mod.title.trim().length > 0);
    assert.ok(mod.shortLabel.trim().length > 0);
    assert.ok(mod.summary.trim().length > 0);
    assert.ok(!scenes.has(mod.sceneId), `Duplicate sceneId: ${mod.sceneId}`);
    scenes.add(mod.sceneId);
  }
  assert.equal(scenes.size, 21);
});

test('alias tabs resolve to canonical segments and matching categories', () => {
  assert.equal(resolveCanonicalTab('sources'), 'segment01');
  assert.equal(resolveCanonicalTab('datasets'), 'segment01');
  assert.equal(resolveCanonicalTab('ingestion'), 'segment01');
  assert.equal(resolveCanonicalTab('geography'), 'segment02');
  assert.equal(resolveCanonicalTab('quality'), 'segment03');

  assert.equal(getModuleForTab('sources').sceneId, 'data-hub');
  assert.equal(getModuleForTab('segment05').sceneId, 'water');
  assert.equal(getModuleForTab('segment10').sceneId, 'forest');
  assert.equal(getModuleForTab('overview').sceneId, 'ocean-studio');

  assert.equal(getCategoryForTab('segment05')?.id, 'planet');
  assert.equal(getCategoryForTab('segment10')?.id, 'planet');
  assert.equal(getCategoryForTab('segment07')?.id, 'systems');
  assert.equal(getCategoryForTab('overview'), null);
  assert.equal(getCategoryById('data').defaultTab, 'segment01');
});
