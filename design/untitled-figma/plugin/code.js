// Everzone Design System Builder — run in Figma Desktop on Untitled file
// Plugins → Development → Import plugin from manifest → select manifest.json

const RUN_ID = 'everzone-ds-v1';
const PAGE_NAME = '📐 Design System';

const COLORS = [
  ['color/primary', { r: 0.145, g: 0.388, b: 0.922, a: 1 }, '#2563EB'],
  ['color/primary-dark', { r: 0.141, g: 0.235, b: 0.424, a: 1 }, '#243C6C'],
  ['color/primary-subtle', { r: 0.933, g: 0.965, b: 1, a: 1 }, '#EEF6FF'],
  ['color/text-primary', { r: 0.067, g: 0.067, b: 0.067, a: 1 }, '#111111'],
  ['color/text-body', { r: 0.114, g: 0.141, b: 0.2, a: 1 }, '#1D2433'],
  ['color/text-secondary', { r: 0.4, g: 0.4, b: 0.4, a: 1 }, '#666666'],
  ['color/text-tertiary', { r: 0.6, g: 0.6, b: 0.6, a: 1 }, '#999999'],
  ['color/text-disabled', { r: 0.8, g: 0.8, b: 0.8, a: 1 }, '#CCCCCC'],
  ['color/surface', { r: 1, g: 1, b: 1, a: 1 }, '#FFFFFF'],
  ['color/surface-subtle', { r: 0.965, g: 0.965, b: 0.965, a: 1 }, '#F6F6F6'],
  ['color/border', { r: 0.851, g: 0.851, b: 0.851, a: 1 }, '#D9D9D9'],
  ['color/surface-dark', { r: 0.09, g: 0.122, b: 0.18, a: 1 }, '#171F2E'],
  ['color/warning', { r: 0.961, g: 0.62, b: 0.043, a: 1 }, '#F59E0B'],
  ['color/system-red', { r: 1, g: 0.373, b: 0.341, a: 1 }, '#FF5F57'],
  ['color/system-yellow', { r: 1, g: 0.741, b: 0.18, a: 1 }, '#FFBD2E'],
  ['color/system-green', { r: 0.157, g: 0.784, b: 0.251, a: 1 }, '#28C840'],
];

const SPACING = [
  ['spacing/1', 4],
  ['spacing/2', 8],
  ['spacing/3', 12],
  ['spacing/4', 16],
  ['spacing/6', 24],
  ['spacing/7', 28],
  ['spacing/10', 40],
];

const RADII = [
  ['radius/sm', 4],
  ['radius/md', 8],
  ['radius/lg', 12],
  ['radius/full', 999],
];

const TYPO = [
  ['text/h1', 24, 600, 28, 'Name your NAS'],
  ['text/body', 16, 400, 20, 'Device name'],
  ['text/body-medium', 16, 500, 20, 'everzonestudio-123'],
  ['text/label', 14, 400, 18, 'I have read and agree to User Agreement'],
  ['text/caption', 12, 400, 18, '(Optional. Device diagnostics can be turned off later.)'],
];

function findPage(name) {
  return figma.root.children.find((p) => p.name === name);
}

function removeExistingPage(name) {
  const page = findPage(name);
  if (page) page.remove();
}

async function loadFonts() {
  const loads = [
    figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }),
  ];
  await Promise.all(loads);
}

function createVariables() {
  const existing = figma.variables.getLocalVariableCollections();
  for (const c of existing) {
    if (c.getSharedPluginData('everzone', 'run_id') === RUN_ID) return;
  }

  const colorColl = figma.variables.createVariableCollection('Everzone / Color');
  colorColl.renameMode(colorColl.modes[0].modeId, 'Light');
  const colorMode = colorColl.modes[0].modeId;
  colorColl.setSharedPluginData('everzone', 'run_id', RUN_ID);

  for (const [name, rgba] of COLORS) {
    const v = figma.variables.createVariable(name, colorColl, 'COLOR');
    v.scopes = ['ALL_FILLS', 'STROKE_COLOR', 'TEXT_FILL'];
    v.setValueForMode(colorMode, rgba);
    v.setVariableCodeSyntax('WEB', `'${name.split('/').pop()}'`);
  }

  const spaceColl = figma.variables.createVariableCollection('Everzone / Spacing');
  spaceColl.renameMode(spaceColl.modes[0].modeId, 'Value');
  const spaceMode = spaceColl.modes[0].modeId;
  spaceColl.setSharedPluginData('everzone', 'run_id', RUN_ID);
  for (const [name, val] of SPACING) {
    const v = figma.variables.createVariable(name, spaceColl, 'FLOAT');
    v.scopes = ['GAP', 'WIDTH_HEIGHT', 'CORNER_RADIUS'];
    v.setValueForMode(spaceMode, val);
  }

  const radiusColl = figma.variables.createVariableCollection('Everzone / Radius');
  radiusColl.renameMode(radiusColl.modes[0].modeId, 'Value');
  const radiusMode = radiusColl.modes[0].modeId;
  radiusColl.setSharedPluginData('everzone', 'run_id', RUN_ID);
  for (const [name, val] of RADII) {
    const v = figma.variables.createVariable(name, radiusColl, 'FLOAT');
    v.scopes = ['CORNER_RADIUS'];
    v.setValueForMode(radiusMode, val);
  }
}

function textNode(chars, size, weight, color) {
  const t = figma.createText();
  const style = weight >= 600 ? 'Semi Bold' : weight >= 500 ? 'Medium' : 'Regular';
  t.fontName = { family: 'Inter', style };
  t.characters = chars;
  t.fontSize = size;
  t.lineHeight = { unit: 'PIXELS', value: size + 4 };
  t.fills = [{ type: 'SOLID', color: { r: color.r, g: color.g, b: color.b } }];
  return t;
}

function sectionFrame(title) {
  const section = figma.createSection();
  section.name = title;
  section.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  return section;
}

function autoColumn(name, gap) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = 'VERTICAL';
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.itemSpacing = gap;
  f.fills = [];
  f.strokes = [];
  return f;
}

function colorSwatch(token, hex, rgba) {
  const row = figma.createFrame();
  row.name = token;
  row.layoutMode = 'HORIZONTAL';
  row.primaryAxisSizingMode = 'AUTO';
  row.counterAxisSizingMode = 'AUTO';
  row.itemSpacing = 16;
  row.counterAxisAlignItems = 'CENTER';
  row.fills = [];
  row.strokes = [];

  const swatch = figma.createFrame();
  swatch.resize(64, 64);
  swatch.cornerRadius = 8;
  swatch.fills = [{ type: 'SOLID', color: { r: rgba.r, g: rgba.g, b: rgba.b } }];
  swatch.strokes = [{ type: 'SOLID', color: { r: 0.85, g: 0.85, b: 0.85 } }];
  swatch.strokeWeight = 1;

  const meta = autoColumn('meta', 4);
  meta.appendChild(textNode(token, 14, 600, { r: 0.07, g: 0.07, b: 0.07 }));
  meta.appendChild(textNode(hex, 12, 400, { r: 0.4, g: 0.4, b: 0.4 }));

  row.appendChild(swatch);
  row.appendChild(meta);
  return row;
}

function buildColorsSection() {
  const section = sectionFrame('01 — Colors');
  const grid = autoColumn('Color Tokens', 12);
  grid.appendChild(textNode('Color Tokens', 24, 600, { r: 0.07, g: 0.07, b: 0.07 }));
  for (const [token, rgba, hex] of COLORS) {
    grid.appendChild(colorSwatch(token, hex, rgba));
  }
  section.appendChild(grid);
  grid.x = 80;
  grid.y = 80;
  return section;
}

function buildTypographySection() {
  const section = sectionFrame('02 — Typography');
  const col = autoColumn('Typography', 20);
  col.appendChild(textNode('Typography Scale', 24, 600, { r: 0.07, g: 0.07, b: 0.07 }));
  for (const [token, size, weight, lh, sample] of TYPO) {
    const row = autoColumn(token, 4);
    row.appendChild(textNode(`${token} · ${size}px / ${weight}`, 12, 400, { r: 0.4, g: 0.4, b: 0.4 }));
    row.appendChild(textNode(sample, size, weight, { r: 0.07, g: 0.07, b: 0.07 }));
    col.appendChild(row);
  }
  section.appendChild(col);
  col.x = 80;
  col.y = 80;
  return section;
}

function buildSpacingSection() {
  const section = sectionFrame('03 — Spacing & Radius');
  const col = autoColumn('Spacing', 16);
  col.appendChild(textNode('Spacing & Radius', 24, 600, { r: 0.07, g: 0.07, b: 0.07 }));
  for (const [token, val] of SPACING) {
    const row = figma.createFrame();
    row.layoutMode = 'HORIZONTAL';
    row.primaryAxisSizingMode = 'AUTO';
    row.counterAxisSizingMode = 'AUTO';
    row.itemSpacing = 12;
    row.counterAxisAlignItems = 'CENTER';
    row.fills = [];
    const bar = figma.createFrame();
    bar.resize(Math.max(val * 4, 16), 16);
    bar.cornerRadius = 4;
    bar.fills = [{ type: 'SOLID', color: { r: 0.145, g: 0.388, b: 0.922 } }];
    row.appendChild(bar);
    row.appendChild(textNode(`${token} = ${val}px`, 14, 400, { r: 0.07, g: 0.07, b: 0.07 }));
    col.appendChild(row);
  }
  for (const [token, val] of RADII) {
    const chip = figma.createFrame();
    chip.resize(80, 40);
    chip.cornerRadius = Math.min(val, 24);
    chip.fills = [{ type: 'SOLID', color: { r: 0.965, g: 0.965, b: 0.965 } }];
    chip.strokes = [{ type: 'SOLID', color: { r: 0.145, g: 0.388, b: 0.922 } }];
    chip.strokeWeight = 1;
    const wrap = autoColumn(token, 8);
    wrap.appendChild(chip);
    wrap.appendChild(textNode(`${token} = ${val}px`, 14, 400, { r: 0.07, g: 0.07, b: 0.07 }));
    col.appendChild(wrap);
  }
  section.appendChild(col);
  col.x = 80;
  col.y = 80;
  return section;
}

function primaryButton() {
  const btn = figma.createFrame();
  btn.name = 'Button/Primary';
  btn.resize(480, 48);
  btn.cornerRadius = 12;
  btn.layoutMode = 'HORIZONTAL';
  btn.primaryAxisAlignItems = 'CENTER';
  btn.counterAxisAlignItems = 'CENTER';
  btn.fills = [{ type: 'SOLID', color: { r: 0.145, g: 0.388, b: 0.922 } }];
  const label = textNode('Next', 16, 500, { r: 1, g: 1, b: 1 });
  btn.appendChild(label);
  return figma.createComponentFromNode(btn);
}

function textInput() {
  const field = autoColumn('Input/Text', 8);
  field.appendChild(textNode('Device name', 14, 400, { r: 0.4, g: 0.4, b: 0.4 }));
  const input = figma.createFrame();
  input.name = 'Input/Field';
  input.resize(480, 48);
  input.cornerRadius = 12;
  input.layoutMode = 'HORIZONTAL';
  input.counterAxisAlignItems = 'CENTER';
  input.paddingLeft = 12;
  input.fills = [{ type: 'SOLID', color: { r: 0.965, g: 0.965, b: 0.965 } }];
  input.appendChild(textNode('everzonestudio-123', 16, 500, { r: 0.114, g: 0.141, b: 0.2 }));
  field.appendChild(input);
  return figma.createComponentFromNode(field);
}

function checkboxRow() {
  const row = figma.createFrame();
  row.name = 'Checkbox/Row';
  row.layoutMode = 'HORIZONTAL';
  row.primaryAxisSizingMode = 'AUTO';
  row.counterAxisSizingMode = 'AUTO';
  row.itemSpacing = 8;
  row.counterAxisAlignItems = 'CENTER';
  row.fills = [];
  const box = figma.createFrame();
  box.resize(16, 16);
  box.cornerRadius = 4;
  box.fills = [{ type: 'SOLID', color: { r: 0.145, g: 0.388, b: 0.922 } }];
  row.appendChild(box);
  row.appendChild(textNode('I have read and agree to User Agreement', 14, 400, { r: 0.07, g: 0.07, b: 0.07 }));
  return figma.createComponentFromNode(row);
}

function buildComponentsSection() {
  const section = sectionFrame('04 — Components');
  const col = autoColumn('Components', 32);
  col.appendChild(textNode('UI Components', 24, 600, { r: 0.07, g: 0.07, b: 0.07 }));
  col.appendChild(primaryButton());
  col.appendChild(textInput());
  col.appendChild(checkboxRow());
  section.appendChild(col);
  col.x = 80;
  col.y = 80;
  return section;
}

function buildGuidelinesSection() {
  const section = sectionFrame('05 — UI Guidelines');
  const col = autoColumn('Guidelines', 12);
  col.appendChild(textNode('UI Guidelines', 24, 600, { r: 0.07, g: 0.07, b: 0.07 }));
  const rules = [
    'Layout: Onboarding uses dual-column 1920×1080 — left device preview + step indicator, right form (480px).',
    'Buttons: Primary height 48px, radius 12px, fill color/primary (#2563EB).',
    'Inputs: Height 48px, radius 12px, fill color/surface-subtle (#F6F6F6), padding 12px.',
    'Typography: SF Pro for macOS UI; Inter fallback; Noto Sans SC for Chinese.',
    'Spacing: Use 8px grid — common gaps 8, 12, 16, 40.',
    'States: Inactive steps use 40% opacity; errors use dedicated screens.',
    'Icons: 24×24 Remix Icon style (eye-line, close-line, edit-line, add-line).',
  ];
  for (const rule of rules) {
    col.appendChild(textNode('• ' + rule, 14, 400, { r: 0.2, g: 0.2, b: 0.2 }));
  }
  section.appendChild(col);
  col.x = 80;
  col.y = 80;
  return section;
}

async function main() {
  await loadFonts();
  createVariables();

  removeExistingPage(PAGE_NAME);
  const page = figma.createPage();
  page.name = PAGE_NAME;
  await figma.setCurrentPageAsync(page);

  const sections = [
    buildColorsSection(),
    buildTypographySection(),
    buildSpacingSection(),
    buildComponentsSection(),
    buildGuidelinesSection(),
  ];

  let x = 0;
  for (const s of sections) {
    page.appendChild(s);
    s.x = x;
    s.y = 0;
    x += s.width + 120;
  }

  figma.viewport.scrollAndZoomIntoView(page.children);
  figma.closePlugin('Everzone Design System created on page "' + PAGE_NAME + '"');
}

main();
