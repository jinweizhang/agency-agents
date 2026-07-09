// Headless validator for the Everzone Design System Builder plugin.
//
// The Figma plugin API is only available inside Figma Desktop, so this script
// provides a minimal mock of the subset of `figma.*` used by `code.js`. It
// lets us run the plugin logic end-to-end in Node to catch runtime errors and
// confirm the design system (variables + documentation sections) is produced.
//
// Usage: node design/untitled-figma/plugin/validate.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let nodeSeq = 0;
const created = { pages: [], sections: [], frames: [], texts: [], components: [], variables: [], collections: [] };

class BaseNode {
  constructor(type) {
    this.id = `${type}:${++nodeSeq}`;
    this.type = type;
    this.name = '';
    this.children = [];
    this.width = 100;
    this.height = 100;
    this.x = 0;
    this.y = 0;
    this._plugin = {};
  }
  appendChild(child) {
    this.children.push(child);
    // Grow parent width so layout math in the plugin has a real number.
    this.width = Math.max(this.width, (child.width || 0) + 160);
    return child;
  }
  resize(w, h) { this.width = w; this.height = h; }
  setSharedPluginData(ns, key, val) { this._plugin[`${ns}:${key}`] = val; }
  getSharedPluginData(ns, key) { return this._plugin[`${ns}:${key}`] || ''; }
}

class TextNode extends BaseNode {
  constructor() { super('TEXT'); this.characters = ''; }
}

function makeCollection(name) {
  const modeId = `mode:${++nodeSeq}`;
  const coll = {
    id: `collection:${++nodeSeq}`,
    name,
    modes: [{ modeId, name: 'Mode 1' }],
    _plugin: {},
    renameMode(id, newName) {
      const m = this.modes.find((mm) => mm.modeId === id);
      if (m) m.name = newName;
    },
    setSharedPluginData(ns, key, val) { this._plugin[`${ns}:${key}`] = val; },
    getSharedPluginData(ns, key) { return this._plugin[`${ns}:${key}`] || ''; },
  };
  created.collections.push(coll);
  return coll;
}

function makeVariable(name, collection, resolvedType) {
  const v = {
    id: `variable:${++nodeSeq}`,
    name,
    collection,
    resolvedType,
    scopes: [],
    _values: {},
    setValueForMode(modeId, value) { this._values[modeId] = value; },
    setVariableCodeSyntax(platform, expr) { this[`code_${platform}`] = expr; },
  };
  created.variables.push(v);
  return v;
}

const figma = {
  root: { children: [] },
  viewport: { scrollAndZoomIntoView() {} },
  currentPage: null,
  async loadFontAsync() {},
  async setCurrentPageAsync(page) { this.currentPage = page; },
  createPage() {
    const p = new BaseNode('PAGE');
    created.pages.push(p);
    this.root.children.push(p);
    return p;
  },
  createFrame() { const f = new BaseNode('FRAME'); created.frames.push(f); return f; },
  createText() { const t = new TextNode(); created.texts.push(t); return t; },
  createSection() { const s = new BaseNode('SECTION'); created.sections.push(s); return s; },
  createComponentFromNode(node) {
    node.type = 'COMPONENT';
    created.components.push(node);
    return node;
  },
  closePlugin(msg) { figma._closeMessage = msg; },
  variables: {
    _collections: [],
    getLocalVariableCollections() { return this._collections; },
    createVariableCollection(name) {
      const c = makeCollection(name);
      this._collections.push(c);
      return c;
    },
    createVariable(name, collection, type) { return makeVariable(name, collection, type); },
  },
};

globalThis.figma = figma;

const code = fs.readFileSync(path.join(__dirname, 'code.js'), 'utf8');

// The plugin ends with a top-level `main()` call; execute it in this scope.
const runner = new Function('figma', `${code}\n;return figma._closeMessage;`);

try {
  runner(figma);
  // main() is async; wait a tick for the promise chain to settle.
  await new Promise((r) => setTimeout(r, 50));

  const errors = [];
  const page = created.pages.find((p) => p.name === '📐 Design System');
  if (!page) errors.push('Design System page was not created');
  if (created.sections.length < 5) errors.push(`expected >=5 sections, got ${created.sections.length}`);
  if (created.collections.length !== 3) errors.push(`expected 3 variable collections, got ${created.collections.length}`);
  const colorVars = created.variables.filter((v) => v.resolvedType === 'COLOR');
  if (colorVars.length !== 16) errors.push(`expected 16 color variables, got ${colorVars.length}`);
  if (created.components.length < 3) errors.push(`expected >=3 components, got ${created.components.length}`);

  console.log('=== Everzone plugin validation ===');
  console.log('Pages created        :', created.pages.map((p) => p.name).join(', '));
  console.log('Sections created     :', created.sections.map((s) => s.name).join(' | '));
  console.log('Variable collections :', created.collections.map((c) => `${c.name} [mode: ${c.modes[0].name}]`).join(' | '));
  console.log('Color variables      :', colorVars.length);
  console.log('Float variables      :', created.variables.filter((v) => v.resolvedType === 'FLOAT').length);
  console.log('Components created   :', created.components.map((c) => c.name).join(', '));
  console.log('Text nodes created   :', created.texts.length);
  console.log('closePlugin message  :', figma._closeMessage);

  if (errors.length) {
    console.error('\nFAILED:\n - ' + errors.join('\n - '));
    process.exit(1);
  }
  console.log('\nPASSED: design system built without runtime errors.');
} catch (err) {
  console.error('FAILED: plugin threw during execution');
  console.error(err);
  process.exit(1);
}
