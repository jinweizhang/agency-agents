// Run via Figma MCP use_figma when OAuth is connected
// fileKey: Da53RRWqbZpD0lSCdsdDq1
// skillNames: figma-use,figma-generate-library

await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });

const RUN_ID = 'everzone-ds-v1';
const PAGE_NAME = '📐 Design System';

const existing = figma.root.children.find((p) => p.name === PAGE_NAME);
if (existing) existing.remove();

const page = figma.createPage();
page.name = PAGE_NAME;
await figma.setCurrentPageAsync(page);

const colorColl = figma.variables.createVariableCollection('Everzone / Color');
colorColl.renameMode(colorColl.modes[0].modeId, 'Light');
const colorMode = colorColl.modes[0].modeId;

const colors = [
  ['color/primary', { r: 0.145, g: 0.388, b: 0.922, a: 1 }],
  ['color/text-primary', { r: 0.067, g: 0.067, b: 0.067, a: 1 }],
  ['color/surface-subtle', { r: 0.965, g: 0.965, b: 0.965, a: 1 }],
  ['color/border', { r: 0.851, g: 0.851, b: 0.851, a: 1 }],
];

const createdVarIds = [];
for (const [name, rgba] of colors) {
  const v = figma.variables.createVariable(name, colorColl, 'COLOR');
  v.scopes = ['ALL_FILLS', 'STROKE_COLOR', 'TEXT_FILL'];
  v.setValueForMode(colorMode, rgba);
  createdVarIds.push(v.id);
}

const section = figma.createSection();
section.name = '01 — Colors (MCP)';
section.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
page.appendChild(section);
section.x = 0;
section.y = 0;

const title = figma.createText();
title.fontName = { family: 'Inter', style: 'Semi Bold' };
title.characters = 'Everzone Color Tokens';
title.fontSize = 24;
section.appendChild(title);
title.x = 80;
title.y = 80;

return {
  createdNodeIds: [page.id, section.id, title.id, colorColl.id, ...createdVarIds],
  pageName: PAGE_NAME,
  runId: RUN_ID,
};
