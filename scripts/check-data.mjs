// Data integrity check: every technique is complete, linked correctly and has a demo.
// Run with `npm run check:data`. Exits with 1 when anything is wrong.
import { withModules } from './load.mjs';

const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

const REQUIRED = ['id', 'name', 'category', 'summary', 'explanation', 'howItWorks', 'whenToUse', 'prompt', 'added'];
const LISTS = ['variations', 'related', 'aliases', 'keywords'];
const OPTIONAL = ['demoNote', 'limitation'];

// The content standard (DESIGN_STANDARDS.md, "Technique content"): text lengths in characters,
// list sizes, sentence form, and demo talk kept out of the fields that describe the technique.
const TEXT_LIMITS = {
  summary: [40, 100],
  explanation: [80, 320],
  howItWorks: [100, 360],
  whenToUse: [50, 320],
  demoNote: [20, 200],
  limitation: [40, 200],
};
const LIST_LIMITS = { variations: [3, 6], aliases: [0, 5], keywords: [2, 4], related: [2, 6] };
const ABOUT_TECHNIQUE = ['summary', 'explanation', 'howItWorks', 'whenToUse'];
const DEMO_TALK = /\b(plate|demo|here)\b|\b(watch|compare) the\b|\bmove your (mouse|pointer)\b|\btry (it|hovering)\b/i;

function checkStructure(t, where) {
  for (const [f, [min, max]] of Object.entries(TEXT_LIMITS)) {
    const v = t[f];
    if (typeof v !== 'string' || !v.trim()) continue;
    if (v.length < min || v.length > max) fail(where, `${f} is ${v.length} characters, expected ${min}–${max}`);
    if (!/^[A-Z0-9"“]/.test(v)) fail(where, `${f} should start with a capital letter`);
    if (!/[.!?]["”]?$/.test(v)) fail(where, `${f} should end with a full stop`);
    if (v !== v.trim() || /\s{2}/.test(v)) fail(where, `${f} has stray spaces`);
  }
  if (typeof t.summary === 'string' && /[.!?]\s+[A-Z]/.test(t.summary)) fail(where, 'summary should be one sentence');
  for (const f of ABOUT_TECHNIQUE) {
    const m = typeof t[f] === 'string' && t[f].match(DEMO_TALK);
    if (m) fail(where, `${f} talks about the demo ("${m[0]}"); move that to demoNote`);
  }
  for (const [f, [min, max]] of Object.entries(LIST_LIMITS)) {
    const n = t[f]?.length ?? 0;
    if (Array.isArray(t[f]) || min > 0) if (n < min || n > max) fail(where, `${f} has ${n} entries, expected ${min}–${max}`);
  }
  for (const v of t.variations ?? []) {
    if (typeof v === 'string' && (!/^[A-Z0-9]/.test(v) || /[.!?]$/.test(v))) fail(where, `variation "${v}" should be a capitalised phrase without a full stop`);
  }
}

await withModules(async (load) => {
  const { techniques, categories, sections } = await load('/src/data/index.ts');
  const { demos } = await load('/src/demos/registry.ts');

  const ids = new Set();
  const names = new Map();
  const categoryById = new Map(categories.map((c) => [c.id, c]));

  for (const c of categories) {
    if (!sections[c.section]) fail(`category ${c.id}`, `unknown section "${c.section}"`);
  }
  if (categoryById.size !== categories.length) fail('categories', 'duplicate category ids');

  for (const t of techniques) {
    const where = t.id ? `technique ${t.id}` : 'technique without id';

    if (ids.has(t.id)) fail(where, 'duplicate id');
    ids.add(t.id);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id)) fail(where, 'id is not lowercase kebab-case');

    const name = t.name?.toLowerCase();
    if (names.has(name)) fail(where, `same name as ${names.get(name)}`);
    names.set(name, t.id);

    for (const f of REQUIRED) if (typeof t[f] !== 'string' || !t[f].trim()) fail(where, `missing ${f}`);
    for (const f of LISTS) {
      const list = t[f];
      if (list === undefined && (f === 'aliases' || f === 'keywords')) continue;
      if (!Array.isArray(list)) {
        fail(where, `${f} is not a list`);
        continue;
      }
      if (list.some((x) => typeof x !== 'string' || !x.trim())) fail(where, `${f} has an empty entry`);
      const lower = list.map((x) => String(x).toLowerCase());
      if (new Set(lower).size !== lower.length) fail(where, `${f} has duplicates`);
    }
    if (!t.variations?.length) fail(where, 'no variations');
    for (const f of OPTIONAL) {
      if (t[f] !== undefined && (typeof t[f] !== 'string' || !t[f].trim())) fail(where, `empty ${f}`);
    }
    checkStructure(t, where);

    const cat = categoryById.get(t.category);
    if (!cat) fail(where, `unknown category "${t.category}"`);
    else if (cat.section !== t.section) fail(where, `category "${t.category}" belongs to ${cat.section}, not ${t.section}`);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(t.added ?? '') || Number.isNaN(Date.parse(t.added))) fail(where, `added "${t.added}" is not an ISO date`);

    if (!demos[t.id]) fail(where, 'no demo in src/demos/registry.ts');
  }

  // Links are checked once every id is known.
  for (const t of techniques) {
    for (const r of t.related ?? []) {
      if (r === t.id) fail(`technique ${t.id}`, 'related links to itself');
      else if (!ids.has(r)) fail(`technique ${t.id}`, `related "${r}" does not exist`);
    }
  }

  for (const id of Object.keys(demos)) {
    if (!ids.has(id)) fail(`demo ${id}`, 'registered for a technique that does not exist');
    if (typeof demos[id] !== 'function') fail(`demo ${id}`, 'is not a component');
  }

  for (const c of categories) {
    if (!techniques.some((t) => t.category === c.id)) fail(`category ${c.id}`, 'has no techniques');
  }

  if (problems.length) {
    console.error(`Data check failed with ${problems.length} problem(s):`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exitCode = 1;
  } else {
    console.log(`Data check passed: ${techniques.length} techniques, ${categories.length} categories, ${Object.keys(demos).length} demos.`);
  }
});
