import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function extractKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...extractKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys;
}

// Parse TS object files lightly via regex/esbuild-free evaluation using Vite/esbuild or simple TS-strip
// Since we have TypeScript installed, let's compile or strip `import type` / `export const x: Type =` safely!
import ts from 'typescript';

function loadTsModule(relPath) {
  const abs = path.join(root, relPath);
  const src = fs.readFileSync(abs, 'utf8');
  const compiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', compiled.outputText);
  const localRequire = (spec) => {
    if (spec.startsWith('.')) {
      const target = path.resolve(path.dirname(abs), spec);
      const candidates = [target, `${target}.ts`, path.join(target, 'index.ts')];
      for (const c of candidates) {
        if (fs.existsSync(c) && fs.statSync(c).isFile()) {
          return loadTsModule(path.relative(root, c));
        }
      }
    }
    return {};
  };
  fn(mod.exports, localRequire, mod);
  return mod.exports;
}

const { CARD_LANGUAGES } = loadTsModule('src/data/languages.ts');
const { ALLERGEN_IDS, TREE_NUT_IDS, KITCHEN_RULE_IDS, SEVERITY_LEVELS } = loadTsModule('src/data/allergen-meta.ts');
const { UI_DICTIONARIES } = loadTsModule('src/data/ui-locales/index.ts');

let errors = 0;

function fail(msg) {
  console.error(`ERROR: ${msg}`);
  errors++;
}

const scriptRegexes = {
  ja: /[\u3040-\u30ff\u4e00-\u9faf]/,
  zh: /[\u4e00-\u9fff]/,
  'zh-TW': /[\u4e00-\u9fff]/,
  ko: /[\uac00-\ud7af]/,
  th: /[\u0e00-\u0e7f]/,
  hi: /[\u0900-\u097f]/,
  ar: /[\u0600-\u06ff]/,
  he: /[\u0590-\u05ff]/,
  el: /[\u0370-\u03ff]/,
  bg: /[\u0400-\u04ff]/,
};

console.log(`Verifying ${CARD_LANGUAGES.length} card locales...`);

for (const lang of CARD_LANGUAGES) {
  const fileRel = `src/data/card-locales/${lang.code}.ts`;
  if (!fs.existsSync(path.join(root, fileRel))) {
    fail(`Missing card locale file: ${fileRel}`);
    continue;
  }
  const mod = loadTsModule(fileRel);
  const exportName = lang.code === 'zh-TW' ? 'zhTW' : lang.code;
  const locale = mod[exportName];
  if (!locale) {
    fail(`Missing export '${exportName}' in ${fileRel}`);
    continue;
  }

  // Phrases check
  const p = locale.phrases;
  if (!p) {
    fail(`${lang.code}: missing phrases`);
    continue;
  }
  for (const sev of SEVERITY_LEVELS) {
    if (!p.alertBanner?.[sev]?.trim()) fail(`${lang.code}: missing alertBanner.${sev}`);
    if (!p.statementPrefix?.[sev]?.trim()) fail(`${lang.code}: missing statementPrefix.${sev}`);
    if (!p.severityWarning?.[sev]?.trim()) fail(`${lang.code}: missing severityWarning.${sev}`);
  }
  for (const key of [
    'cannotEat',
    'avoidHeading',
    'kitchenRulesHeading',
    'emergencyHeading',
    'personalNoteHeading',
    'thankYou',
    'chefConfirm',
    'scanQrLabel',
    'frontLabel',
    'backLabel',
    'bilingualRefLabel',
  ]) {
    if (!p[key]?.trim()) fail(`${lang.code}: missing phrase '${key}'`);
  }

  // Allergens check
  for (const id of ALLERGEN_IDS) {
    const entry = locale.allergens?.[id];
    if (!entry) {
      fail(`${lang.code}: missing allergen '${id}'`);
      continue;
    }
    if (!entry.name?.trim()) fail(`${lang.code}: empty name for allergen '${id}'`);
    if (!Array.isArray(entry.tags) || entry.tags.length < 4) {
      fail(`${lang.code}: allergen '${id}' must have at least 4 tags`);
    } else if (entry.tags.some((t) => !t?.trim())) {
      fail(`${lang.code}: empty tag in allergen '${id}'`);
    }
    if (scriptRegexes[lang.code] && !scriptRegexes[lang.code].test(entry.name)) {
      fail(`${lang.code}: allergen '${id}' name '${entry.name}' does not contain expected script characters`);
    }
  }

  // Tree nuts check
  for (const nutId of TREE_NUT_IDS) {
    if (!locale.treeNuts?.[nutId]?.trim()) {
      fail(`${lang.code}: missing treeNut '${nutId}'`);
    }
  }
  if (!locale.allTreeNutsLabel?.trim()) {
    fail(`${lang.code}: missing allTreeNutsLabel`);
  }

  // Kitchen rules check
  for (const ruleId of KITCHEN_RULE_IDS) {
    if (!locale.kitchenRules?.[ruleId]?.trim()) {
      fail(`${lang.code}: missing kitchenRule '${ruleId}'`);
    }
  }

  // Regression checks for previous bugs
  const raw = JSON.stringify(locale);
  if (lang.code === 'ja' && raw.includes('软体动物')) {
    fail('ja: contains Simplified Chinese 软体动物 instead of Japanese 軟体動物');
  }
  if (lang.code === 'bg' && raw.includes('PREDNJA STRANA')) {
    fail('bg: contains Croatian string PREDNJA STRANA');
  }
  if (lang.code === 'pt' && raw.includes('PROHIBIDOS')) {
    fail('pt: contains Spanish spelling PROHIBIDOS');
  }
  if (lang.code === 'th' && raw.includes('ถั่วลิงสง')) {
    fail('th: contains typo ถั่วลิงสง');
  }
}

console.log('Verifying 6 UI locales...');
const baseKeys = extractKeys(UI_DICTIONARIES.en).sort();
for (const [code, dict] of Object.entries(UI_DICTIONARIES)) {
  const keys = extractKeys(dict).sort();
  for (const k of baseKeys) {
    if (!keys.includes(k)) {
      fail(`UI locale '${code}' missing key '${k}'`);
    }
  }
  for (const k of keys) {
    const val = k.split('.').reduce((acc, part) => acc?.[part], dict);
    if (typeof val === 'string' && !val.trim()) {
      fail(`UI locale '${code}' has empty string at '${k}'`);
    }
  }
}

if (errors > 0) {
  console.error(`\nVerification FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log('All 28 card locales and 6 UI locales verified successfully!');
