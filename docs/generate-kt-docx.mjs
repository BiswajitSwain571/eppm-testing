import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow,
  TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
  PageBreak, TableOfContents, StyleLevel, ImageRun, HorizontalPositionAlign,
  convertInchesToTwip, PageOrientation, Header, Footer, PageNumber,
  NumberFormat, UnderlineType, LineRuleType, ExternalHyperlink,
} from 'docx';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const screenshotsDir = join(__dirname, 'screenshots');

// ── Colour palette ─────────────────────────────────────────────────────────
const C = {
  indigo:    '4338CA',
  indigoDark:'312E81',
  indigoLight:'E0E7FF',
  violet:    '7C3AED',
  violetLight:'EDE9FE',
  emerald:   '059669',
  emeraldLight:'D1FAE5',
  amber:     'D97706',
  amberLight:'FEF3C7',
  red:       'DC2626',
  redLight:  'FEE2E2',
  slate900:  '0F172A',
  slate700:  '334155',
  slate500:  '64748B',
  slate200:  'E2E8F0',
  slate100:  'F1F5F9',
  white:     'FFFFFF',
};

// ── Helper builders ─────────────────────────────────────────────────────────

function h(text, level = HeadingLevel.HEADING_1, color = C.indigoDark) {
  const sizes = { [HeadingLevel.HEADING_1]: 36, [HeadingLevel.HEADING_2]: 28,
    [HeadingLevel.HEADING_3]: 24, [HeadingLevel.HEADING_4]: 22 };
  return new Paragraph({
    heading: level,
    spacing: { before: level === HeadingLevel.HEADING_1 ? 400 : 240, after: 120 },
    children: [new TextRun({ text, bold: true, color, size: sizes[level] ?? 22 })],
  });
}

function p(text, { color = C.slate700, size = 20, bold = false, italic = false,
  before = 0, after = 120, indent = 0 } = {}) {
  return new Paragraph({
    spacing: { before, after },
    indent: indent ? { left: convertInchesToTwip(indent) } : undefined,
    children: [new TextRun({ text, color, size, bold, italics: italic })],
  });
}

function bullet(text, level = 0, color = C.slate700) {
  return new Paragraph({
    bullet: { level },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, color, size: 20 })],
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { color: C.slate200, size: 6, style: BorderStyle.SINGLE } },
    children: [],
  });
}

function sectionLabel(text, bgColor = C.indigoDark, fgColor = C.white) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    shading: { type: ShadingType.SOLID, color: bgColor },
    children: [new TextRun({ text: `  ${text}  `, bold: true, color: fgColor, size: 18, allCaps: true })],
  });
}

function infoBox(label, text, bgColor = C.amberLight, borderColor = C.amber) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    margins: { top: 80, bottom: 80 },
    rows: [
      new TableRow({ children: [
        new TableCell({
          width: { size: 100, type: WidthType.PERCENTAGE },
          shading: { type: ShadingType.SOLID, color: bgColor },
          borders: {
            top: { color: borderColor, size: 12, style: BorderStyle.SINGLE },
            bottom: { color: borderColor, size: 6, style: BorderStyle.SINGLE },
            left: { color: borderColor, size: 24, style: BorderStyle.SINGLE },
            right: { color: borderColor, size: 6, style: BorderStyle.SINGLE },
          },
          children: [
            new Paragraph({ spacing: { before: 60, after: 20 }, children: [new TextRun({ text: label, bold: true, color: borderColor, size: 18 })] }),
            new Paragraph({ spacing: { before: 0, after: 60 }, children: [new TextRun({ text, color: C.slate700, size: 18, italics: true })] }),
          ],
        }),
      ]}),
    ],
  });
}

function makeTable(headers, rows, headerBg = C.indigoDark, headerFg = C.white) {
  const colCount = headers.length;
  const pct = Math.floor(100 / colCount);
  const colPcts = headers.map((_, i) => i === colCount - 1 ? 100 - pct * (colCount - 1) : pct);

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) =>
      new TableCell({
        width: { size: colPcts[i], type: WidthType.PERCENTAGE },
        shading: { type: ShadingType.SOLID, color: headerBg },
        children: [new Paragraph({
          alignment: AlignmentType.LEFT,
          children: [new TextRun({ text: h, bold: true, color: headerFg, size: 18 })],
        })],
      })
    ),
  });

  const dataRows = rows.map((row, ri) =>
    new TableRow({
      children: row.map((cell, ci) =>
        new TableCell({
          width: { size: colPcts[ci], type: WidthType.PERCENTAGE },
          shading: ri % 2 === 1 ? { type: ShadingType.SOLID, color: C.slate100 } : undefined,
          children: [new Paragraph({
            spacing: { before: 40, after: 40 },
            children: [new TextRun({ text: String(cell ?? ''), color: C.slate700, size: 18 })],
          })],
        })
      ),
    })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
  });
}

function statCards(items) {
  // Render as a 1-row table of stat boxes
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: items.map(({ value, label, bg = C.indigoLight }) =>
          new TableCell({
            width: { size: Math.floor(100 / items.length), type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.SOLID, color: bg },
            borders: {
              top: { color: C.indigo, size: 8, style: BorderStyle.SINGLE },
              bottom: { color: C.indigo, size: 8, style: BorderStyle.SINGLE },
              left: { color: C.indigo, size: 8, style: BorderStyle.SINGLE },
              right: { color: C.indigo, size: 8, style: BorderStyle.SINGLE },
            },
            children: [
              new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80, after: 20 },
                children: [new TextRun({ text: String(value), bold: true, size: 40, color: C.indigoDark })] }),
              new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
                children: [new TextRun({ text: label, size: 16, color: C.indigo })] }),
            ],
          })
        ),
      }),
    ],
  });
}

function screenshot(filename, label) {
  const imgPath = join(screenshotsDir, filename);
  if (!existsSync(imgPath)) {
    return p(`[Screenshot: ${label}]`, { color: C.slate500, italic: true });
  }
  const imgData = readFileSync(imgPath);
  return new Paragraph({
    spacing: { before: 120, after: 80 },
    children: [
      new ImageRun({
        data: imgData,
        transformation: { width: 620, height: 320 },
        type: 'png',
      }),
    ],
  });
}

function sp(n = 1) {
  return Array.from({ length: n }, () => new Paragraph({ children: [], spacing: { before: 0, after: 60 } }));
}

function keyValueTable(pairs) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: pairs.map(([key, val], i) =>
      new TableRow({
        children: [
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.SOLID, color: C.slate100 },
            children: [new Paragraph({ spacing: { before: 40, after: 40 },
              children: [new TextRun({ text: key, bold: true, color: C.slate700, size: 18 })] })],
          }),
          new TableCell({
            width: { size: 70, type: WidthType.PERCENTAGE },
            shading: i % 2 === 1 ? { type: ShadingType.SOLID, color: C.slate100 } : undefined,
            children: [new Paragraph({ spacing: { before: 40, after: 40 },
              children: [new TextRun({ text: String(val), color: C.slate700, size: 18 })] })],
          }),
        ],
      })
    ),
  });
}

// ── Document sections ───────────────────────────────────────────────────────

const children = [

  // ── COVER PAGE ──────────────────────────────────────────────────────────
  new Paragraph({
    spacing: { before: 1200, after: 200 },
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: 'BIPROS EPPM', bold: true, size: 52, color: C.indigoDark, allCaps: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: 'Knowledge Transfer Document', size: 32, color: C.indigo })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 600 },
    children: [new TextRun({ text: '─────────────────────────────────', size: 24, color: C.slate200 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 120 },
    children: [new TextRun({ text: 'RESOURCES SECTION', bold: true, size: 48, color: C.indigoDark, allCaps: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 800 },
    children: [new TextRun({ text: 'Complete Reference Guide — All 3 Pages', size: 24, color: C.slate500, italics: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: 'Prepared: 14 May 2026', size: 20, color: C.slate500 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: 'Application Version: v0.1.0 · Production', size: 20, color: C.slate500 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: 'Environment: https://demo.unitysphere.site:4001/', size: 20, color: C.indigo })],
  }),
  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 1: OVERVIEW ─────────────────────────────────────────────────
  h('1. Overview', HeadingLevel.HEADING_1),
  p('The Resources section is a dedicated module in Bipros EPPM that manages the global pool of people, equipment, and materials that can be assigned to projects. It sits in the sidebar as a distinct group with 3 pages operating in a strict parent → child → instance hierarchy.'),
  ...sp(),

  statCards([
    { value: '3',  label: 'Pages in Section',   bg: C.indigoLight },
    { value: '3',  label: 'Resource Types',      bg: C.violetLight },
    { value: '39', label: 'Resource Roles',      bg: C.emeraldLight },
    { value: '4',  label: 'Live Resources',      bg: C.amberLight },
  ]),
  ...sp(),

  h('Navigation Position', HeadingLevel.HEADING_2),
  p('The Resources section appears in the left sidebar between the Execute section (Calendars) and the Master Data section. It is always visible after login regardless of user role.'),
  ...sp(),
  makeTable(
    ['Position', 'Section', 'Pages'],
    [
      ['Before Resources', 'Execute', 'Calendars'],
      ['► Resources Section', 'Resources', 'Resource Types, Resource Roles, Resources'],
      ['After Resources', 'Master Data', 'Employment Types, Skills, Skill Levels, Grades, …'],
    ]
  ),
  ...sp(2),

  h('Page Summary', HeadingLevel.HEADING_2),
  makeTable(
    ['Page', 'URL', 'Purpose', 'Records'],
    [
      ['Resource Types', '/admin/resource-types', 'Top-level classification — Labor, Equipment, Material. System-seeded and admin-extensible.', '3 (locked)'],
      ['Resource Roles', '/admin/resource-roles', 'Specific roles within each type — e.g. Carpenter, Excavator. Pure metadata catalog.', '39 roles'],
      ['Resources',      '/resources',            'Actual deployable resources — named individuals/assets with rates, availability, and profile tabs.', '4 active'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 2: DATA ARCHITECTURE ────────────────────────────────────────
  h('2. Data Architecture', HeadingLevel.HEADING_1),
  p('The three pages form a strict parent → child → instance hierarchy. A Resource can only be created if its Type and Role already exist.'),
  ...sp(),

  h('Hierarchy Diagram', HeadingLevel.HEADING_2),
  new Paragraph({
    spacing: { before: 80, after: 80 },
    children: [new TextRun({ text: '  RESOURCE TYPES  (Code: LABOR / EQUIPMENT / MATERIAL)', bold: true, size: 20, color: C.indigoDark })],
    shading: { type: ShadingType.SOLID, color: C.indigoLight },
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    indent: { left: convertInchesToTwip(0.5) },
    children: [new TextRun({ text: '│', color: C.slate500, size: 20 })],
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    indent: { left: convertInchesToTwip(0.5) },
    children: [new TextRun({ text: '├── defines type filter for ▼', color: C.slate500, size: 18, italics: true })],
  }),
  new Paragraph({
    spacing: { before: 80, after: 80 },
    indent: { left: convertInchesToTwip(0.5) },
    children: [new TextRun({ text: '  RESOURCE ROLES  (39 roles, each linked to a type)', bold: true, size: 20, color: C.violet })],
    shading: { type: ShadingType.SOLID, color: C.violetLight },
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    indent: { left: convertInchesToTwip(1.0) },
    children: [new TextRun({ text: '│', color: C.slate500, size: 20 })],
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    indent: { left: convertInchesToTwip(1.0) },
    children: [new TextRun({ text: '├── provides role dropdown for ▼', color: C.slate500, size: 18, italics: true })],
  }),
  new Paragraph({
    spacing: { before: 80, after: 80 },
    indent: { left: convertInchesToTwip(1.0) },
    children: [new TextRun({ text: '  RESOURCES  (4 deployable resources, global pool)', bold: true, size: 20, color: C.emerald })],
    shading: { type: ShadingType.SOLID, color: C.emeraldLight },
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    indent: { left: convertInchesToTwip(1.5) },
    children: [new TextRun({ text: '│', color: C.slate500, size: 20 })],
  }),
  new Paragraph({
    spacing: { before: 0, after: 0 },
    indent: { left: convertInchesToTwip(1.5) },
    children: [new TextRun({ text: '├── assigned to ▼', color: C.slate500, size: 18, italics: true })],
  }),
  new Paragraph({
    spacing: { before: 80, after: 80 },
    indent: { left: convertInchesToTwip(1.5) },
    children: [new TextRun({ text: '  PROJECT ACTIVITIES  → Cost Engine → EVM / Budget', bold: true, size: 20, color: C.amber })],
    shading: { type: ShadingType.SOLID, color: C.amberLight },
  }),
  ...sp(),

  h('Entity Relationships', HeadingLevel.HEADING_2),
  makeTable(
    ['Entity', 'Primary Key', 'Foreign Keys', 'Relationship'],
    [
      ['Resource Type', 'code (LABOR)', '—',                          'Parent of Resource Roles and Resources'],
      ['Resource Role', 'code (ROLE-X)', 'typeCode → Resource Type',   '39 roles, each belongs to one type'],
      ['Resource',      'uuid',          'typeCode, roleCode',          'One resource, one type, one role'],
      ['Resource Detail','resourceId',   '→ Resource',                 '4 profile tabs per resource'],
      ['Project Activity','activityId',  '→ Resource (many)',          'One or many resources assigned'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 3: PAGE 1 — RESOURCE TYPES ──────────────────────────────────
  h('3. Page 1 — Resource Types', HeadingLevel.HEADING_1),
  ...sp(),

  screenshot('resource-types.png', 'Resource Types page'),
  ...sp(),

  h('Page Identity', HeadingLevel.HEADING_2),
  keyValueTable([
    ['Page Heading',   'Resource Types'],
    ['Page Subtitle',  'Manage the list of Resource Type categories shown when creating resources'],
    ['URL Path',       '/admin/resource-types'],
    ['Breadcrumb',     'Home › Admin › Resource Types'],
    ['Access Level',   'Admin only'],
    ['Total Records',  '3 (all system-seeded and locked)'],
  ]),
  ...sp(),

  infoBox(
    'TIP (from application)',
    'Three system defaults — Manpower (LABOR), Equipment (EQUIPMENT) and Material (MATERIAL) — are locked; admins can add custom types for additional resource categories.'
  ),
  ...sp(),

  h('Available Actions', HeadingLevel.HEADING_2),
  bullet('+ New Resource Type — create a custom type beyond the 3 system defaults'),
  bullet('Edit — available only on custom (non-system) types'),
  bullet('Column sorting — click any column header to sort ascending / descending'),
  bullet('System rows show "Locked" badge — no Edit or Delete buttons are rendered'),
  ...sp(),

  h('Table Column Definitions', HeadingLevel.HEADING_2),
  makeTable(
    ['Column', 'Description', 'Type', 'Required'],
    [
      ['Code',        'Unique identifier key (e.g. LABOR, EQUIPMENT). Used as FK in Resource Roles and Resources.', 'PK / unique', 'Required'],
      ['Name',        'Human-readable label shown in dropdowns throughout the app when creating a resource.',       'string',      'Required'],
      ['Description', 'Short explanation of what this type covers — shown as card subtitle in the New Resource wizard.', 'string', 'Optional'],
      ['Sort Order',  'Controls display order in lists. Lower = first (10 = Labor, 20 = Equipment, 30 = Material).', 'integer',  'Required'],
      ['Status',      'Active / Inactive. Inactive types are hidden from resource creation dropdowns.',               'enum',      'Required'],
      ['System',      'Flag for system-seeded rows. System rows show "system" badge and cannot be modified or deleted.', 'boolean', 'Auto-set'],
      ['Actions',     'Edit button for custom types only. System rows display "Locked" — no action buttons rendered.', '—',       '—'],
    ]
  ),
  ...sp(),

  h('Live Data — System Resource Types', HeadingLevel.HEADING_2),
  makeTable(
    ['Code', 'Name', 'Description', 'Sort', 'Status', 'System'],
    [
      ['LABOR',     'Labor',     'Human resources – manpower, labour, staff', '10', 'Active', 'Locked'],
      ['EQUIPMENT', 'Equipment', 'Machinery, vehicles and equipment',          '20', 'Active', 'Locked'],
      ['MATERIAL',  'Material',  'Consumable materials and supplies',          '30', 'Active', 'Locked'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 4: PAGE 2 — RESOURCE ROLES ──────────────────────────────────
  h('4. Page 2 — Resource Roles', HeadingLevel.HEADING_1),
  ...sp(),

  screenshot('resource-roles.png', 'Resource Roles page'),
  ...sp(),

  h('Page Identity', HeadingLevel.HEADING_2),
  keyValueTable([
    ['Page Heading', 'Resource Roles'],
    ['Page Subtitle', 'Pure metadata — rates live on the individual Resource'],
    ['URL Path',      '/admin/resource-roles'],
    ['Breadcrumb',    'Home › Admin › Resource Roles'],
    ['Total Records', '39 roles'],
    ['Filter Tabs',   'All | Manpower | Equipment | Material'],
  ]),
  ...sp(),

  infoBox(
    'TIP (from application)',
    'Roles within each Resource Type. Used as the unit of demand on activities (e.g. Carpenter, Excavator-Op, Cement). Rates are NOT stored here — they live on the individual Resource record because they vary by experience, skill, and project.'
  ),
  ...sp(),

  h('Available Actions', HeadingLevel.HEADING_2),
  bullet('Add Role — create a new role (code must be unique)'),
  bullet('Filter tabs (All / Manpower / Equipment / Material) — filters table by Resource Type'),
  bullet('Search — live filter by code or name (input: "Search by code or name…")'),
  bullet('Edit (pencil icon) — edit role name or active status per row'),
  bullet('Delete (trash icon) — blocked if the role is assigned to any resource'),
  ...sp(),

  h('Filter Tab Behaviour', HeadingLevel.HEADING_2),
  p('Each filter tab corresponds directly to one Resource Type. Selecting "Manpower" shows only roles whose typeCode = LABOR. This design means you must first understand the Resource Type setup to correctly navigate roles.'),
  ...sp(),
  makeTable(
    ['Filter Tab', 'Maps To Type', 'Description'],
    [
      ['All',       'All types',  'Shows all 39 roles regardless of type'],
      ['Manpower',  'LABOR',      'Human resource roles — carpenters, electricians, supervisors, etc.'],
      ['Equipment', 'EQUIPMENT',  'Plant & machinery roles — excavators, cranes, vehicles, etc.'],
      ['Material',  'MATERIAL',   'Material/supply roles — cement, steel, aggregate, etc.'],
    ]
  ),
  ...sp(),

  h('Table Column Definitions', HeadingLevel.HEADING_2),
  makeTable(
    ['Column', 'Description', 'Required'],
    [
      ['Code',    'Unique role code (e.g. ROLE-CARPENTER, EQ_001). Codes with prefix ROLE- are convention. Acts as FK when creating a Resource.', 'Required'],
      ['Name',    'Role label shown in the Resource creation "Role" dropdown and in project activity demand views.', 'Required'],
      ['Active',  'Whether this role can be selected during resource creation. Inactive roles are hidden from dropdowns but remain linked to existing resources.', 'Required'],
      ['Actions', 'Edit (pencil) and Delete (trash) buttons per row. Delete blocked if role is in use.', '—'],
    ]
  ),
  ...sp(),

  h('Sample Role Data (selected from 39 total)', HeadingLevel.HEADING_2),
  makeTable(
    ['Code', 'Name', 'Status'],
    [
      ['EQ_001',              'Excavator (Used for construction)', 'Active'],
      ['SUP_001',             'Supervisor',                        'Active'],
      ['ROLE-ACTECHNICIAN',   'Role Actechnician',                 'Active'],
      ['ROLE-CARPENTER',      'Role Carpenter',                    'Active'],
      ['ROLE-CHAINMAN',       'Role Chainman',                     'Active'],
      ['ROLE-CLEANER',        'Role Cleaner',                      'Active'],
      ['ROLE-COOK',           'Role Cook',                         'Active'],
      ['ROLE-ELECTRICIAN',    'Role Electrician',                  'Active'],
      ['ROLE-HELPER',         'Role Helper',                       'Active'],
      ['ROLE-MASON',          'Role Mason',                        'Active'],
      ['ROLE-STEELFIXER',     'Role Steelfixer',                   'Active'],
      ['ROLE-CHARGEHAND',     'Role Chargehand',                   'Active'],
      ['ROLE-CARETAKER',      'Role Caretaker',                    'Active'],
      ['ROLE-BUTCHER',        'Role Butcher',                      'Active'],
      ['ROLE-HDDEXPAT',       'Role Hddexpat',                     'Active'],
      ['…',                   '24 more roles…',                    '—'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 5: PAGE 3 — RESOURCES ────────────────────────────────────────
  h('5. Page 3 — Resources', HeadingLevel.HEADING_1),
  ...sp(),

  screenshot('resources.png', 'Resources page'),
  ...sp(),

  h('Page Identity', HeadingLevel.HEADING_2),
  keyValueTable([
    ['Page Heading', 'Resources'],
    ['Page Subtitle', 'Manpower, equipment and material resources used across projects'],
    ['URL Path',      '/resources'],
    ['Breadcrumb',    'Home › Resources'],
    ['Total Records', '4 (all Manpower type)'],
    ['Filter Tabs',   'All (4) | Manpower (4) | Equipment (0) | Material (0)'],
  ]),
  ...sp(),

  infoBox(
    'TIP (from application)',
    'Define every resource (people, equipment, materials) that can be assigned to projects. Click View on a row to open its detail tabs: Overview, Personal, Employment, and Skills.'
  ),
  ...sp(),

  h('Available Actions', HeadingLevel.HEADING_2),
  bullet('New Resource — opens 2-step wizard at /resources/new'),
  bullet('Filter tabs — All / Manpower / Equipment / Material (badge shows count per type)'),
  bullet('Search — live filter by code or name'),
  bullet('View — opens the resource detail page at /resources/{uuid}'),
  bullet('Delete resource — per-row delete button (trash icon)'),
  bullet('Delete All — bulk delete button (admin only — use with caution)'),
  ...sp(),

  h('Table Column Definitions', HeadingLevel.HEADING_2),
  makeTable(
    ['Column', 'Description', 'Required'],
    [
      ['Code',       'Unique resource code. Convention: [PROJECT]-[TYPE_SHORT]-[ROLE_SHORT] e.g. BNK-MP-STEELFIXER.', 'Required'],
      ['Name',       'Descriptive name of the resource. Shown in project resource assignment dropdowns.',              'Required'],
      ['Type',       'Derived from Resource Types (Labor / Equipment / Material). Set in wizard Step 1 — permanent.', 'Required'],
      ['Role',       'The specific role from Resource Roles (e.g. "Role Carpenter"). Acts as demand-unit label on activities.', 'Required'],
      ['Rate Master','Optional link to a Rate Master record defining a rate schedule. Overrides Default Rate when linked.', 'Optional'],
      ['Unit',       'Unit of measure for the rate (Day, Hour, Cum, Kg, etc.). Applied in cost calculations.', 'Required'],
      ['Rate',       'Default cost rate (e.g. ₹16/Day). Used in project cost when no Rate Master is linked.', 'Required'],
      ['Status',     'Active / Inactive. Inactive resources cannot be assigned to new activities.', 'Required'],
      ['Actions',    'View link (opens resource detail) and Delete button (trash icon).', '—'],
    ]
  ),
  ...sp(),

  h('Live Resource Pool (4 Records)', HeadingLevel.HEADING_2),
  makeTable(
    ['Code', 'Name', 'Type', 'Role', 'Unit', 'Rate (₹)', 'Status'],
    [
      ['BNK-MP-STEELFIXER', 'Steel Fixer', 'Manpower', 'Role Steelfixer', 'Day', '16', 'Active'],
      ['BNK-MP-MASON',      'Mason',       'Manpower', 'Role Mason',       'Cum', '18', 'Active'],
      ['BNK-MP-CARPENTER',  'Carpenter',   'Manpower', 'Role Carpenter',   'Cum', '16', 'Active'],
      ['BNK-MP-HELPER',     'Helper',      'Manpower', 'Role Helper',      'Cum', '8',  'Active'],
    ]
  ),
  ...sp(),

  h('Rate Analysis', HeadingLevel.HEADING_2),
  makeTable(
    ['Resource', 'Rate (₹)', 'Unit', 'Daily Cost Basis'],
    [
      ['Mason',       '18', 'Cum',  'Highest rate — specialised trade'],
      ['Steel Fixer', '16', 'Day',  'Standard skilled trade'],
      ['Carpenter',   '16', 'Cum',  'Standard skilled trade'],
      ['Helper',      '8',  'Cum',  'Lowest rate — unskilled support'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 6: RESOURCE DETAIL VIEW ─────────────────────────────────────
  h('6. Resource Detail View', HeadingLevel.HEADING_1),
  p('Clicking View on any resource row opens the full profile at /resources/{uuid}. This is the most data-rich screen in the Resources module.'),
  ...sp(),

  screenshot('resource-detail.png', 'Resource Detail — Steel Fixer'),
  ...sp(),

  h('Page Header Zone', HeadingLevel.HEADING_2),
  makeTable(
    ['Element', 'Content / Format'],
    [
      ['Resource Name',   'Large H1 heading — e.g. "Steel Fixer"'],
      ['Subtitle',        '{CODE} · {Type} · {Role} · Availability {N}'],
      ['Status Badge',    'Active / Inactive pill (colour-coded)'],
      ['Back button',     'Navigates back to /resources list'],
      ['Breadcrumb',      'Home › Resources › {CODE}'],
    ]
  ),
  ...sp(),

  h('Core Info Card', HeadingLevel.HEADING_2),
  p('Editable via the "Edit" button. Contains the key cost and availability fields.'),
  ...sp(),
  makeTable(
    ['Field', 'Description', 'Example Value'],
    [
      ['Role',         'Linked role from Resource Roles',                  'Role Steelfixer'],
      ['Status',       'ACTIVE or INACTIVE (uppercase in this card)',       'ACTIVE'],
      ['Default Rate', 'Numeric cost value — used in cost calculations',   '16'],
      ['Unit',         'Unit of measure for the rate',                     'Day'],
      ['Rate Master',  'Linked rate schedule or "— not linked —"',         '— not linked —'],
      ['Availability', 'Percentage availability for capacity planning',    '100'],
      ['Description',  'Free-text notes about the resource',               '— (empty)'],
    ]
  ),
  ...sp(),

  h('Activity Insight Banner', HeadingLevel.HEADING_2),
  p('A live insight line appears below Core Info showing recent deployment activity:'),
  ...sp(),
  new Paragraph({
    spacing: { before: 80, after: 80 },
    indent: { left: convertInchesToTwip(0.3) },
    shading: { type: ShadingType.SOLID, color: 'DBEAFE' },
    border: { left: { color: '3B82F6', size: 18, style: BorderStyle.SINGLE } },
    children: [new TextRun({ text: '"Acted as supervisor on 2 DPR rows in the last 30 days (since 2026-04-15)."', italics: true, color: '1E40AF', size: 19 })],
  }),
  p('This shows deployment activity without requiring the user to navigate into individual project screens.', { color: C.slate500 }),
  ...sp(),

  h('Profile Tabs', HeadingLevel.HEADING_2),
  p('Four tabs provide structured HR and capability information per resource.'),
  ...sp(),
  makeTable(
    ['Tab', 'Fields Covered', 'Purpose'],
    [
      ['Overview',    'Employee Code, Full Name, Designation, Department, Employment Type, Category, Joining Date, Skill Level', 'Core HR profile — links to Master Data entities'],
      ['Personal',    'Contact details, address, emergency contact, date of birth, nationality',                                 'Personal information for HR records'],
      ['Employment',  'Contract type, work schedule, termination date, notice period, probation',                               'Employment terms and contract data'],
      ['Skills',      'Linked skills, skill levels, certifications, competency matrix',                                         'Capability profile for resource matching'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 7: NEW RESOURCE WIZARD ──────────────────────────────────────
  h('7. New Resource — 2-Step Creation Wizard', HeadingLevel.HEADING_1),
  p('Creating a resource at /resources/new follows a 2-step wizard that enforces the Type → Role → Resource hierarchy.'),
  ...sp(),

  screenshot('resource-new.png', 'New Resource wizard — Step 1'),
  ...sp(),

  h('Step 1: Identity — Select Resource Type', HeadingLevel.HEADING_2),
  p('The user must select exactly one Resource Type. The Continue button remains disabled until a selection is made. This choice is permanent — a resource\'s Type cannot be changed after creation.'),
  ...sp(),
  makeTable(
    ['Type Card', 'Code', 'Description'],
    [
      ['Labor',     'LABOR',     'People — workers, supervisors, drivers'],
      ['Equipment', 'EQUIPMENT', 'Plant & machinery — owned, hired, sub-let'],
      ['Material',  'MATERIAL',  'Consumed or stocked materials'],
    ]
  ),
  ...sp(),

  h('Step 2: Details — Fill Resource Details', HeadingLevel.HEADING_2),
  p('The Role dropdown in Step 2 is pre-filtered to show only roles matching the Type selected in Step 1.'),
  ...sp(),
  makeTable(
    ['Field', 'Required', 'Notes'],
    [
      ['Code',          'Required', 'Unique. Convention: [PROJECT]-[TYPE]-[ROLE]'],
      ['Name',          'Required', 'Display name used across the app'],
      ['Role',          'Required', 'Dropdown filtered by Type from Step 1'],
      ['Default Rate',  'Required', 'Cost rate — used unless Rate Master is linked'],
      ['Unit',          'Required', 'Day / Hour / Cum / Kg / m2 / etc.'],
      ['Rate Master',   'Optional', 'Links to /admin/rate-master for scheduled rates'],
      ['Availability %','Optional', 'Defaults to 100 if not specified'],
      ['Description',   'Optional', 'Free-text notes'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 8: FUNCTIONAL WORKFLOW ──────────────────────────────────────
  h('8. Functional Workflow', HeadingLevel.HEADING_1),
  p('The correct setup sequence for the Resources module. Each step depends on the previous. Skipping a step causes validation errors or empty dropdowns during resource creation.'),
  ...sp(),

  sectionLabel('Step 1 — Verify Resource Types', C.indigoDark),
  p('Navigate to /admin/resource-types. The 3 system types (LABOR, EQUIPMENT, MATERIAL) are pre-seeded and locked. Add custom types only if the project requires additional categories beyond these three.', { indent: 0.3 }),
  ...sp(0),
  sectionLabel('Step 2 — Create Resource Roles', C.violet),
  p('At /admin/resource-roles, add every role the project needs. Role codes must be unique. The system already has 39 roles — search existing ones before creating duplicates. Roles are pure metadata; do NOT enter rates here.', { indent: 0.3 }),
  ...sp(0),
  sectionLabel('Step 3 — Create Resources (New Resource Wizard)', C.emerald),
  p('At /resources/new, use the 2-step wizard. Step 1 picks Type (permanent). Step 2 fills code, name, role, default rate, and unit. The rate is the global default — project-specific rates can be overridden at the activity level.', { indent: 0.3 }),
  ...sp(0),
  sectionLabel('Step 4 — Complete Resource Profile', '1D4ED8'),
  p('After creation, open the resource via View → fill in Overview, Personal, Employment, and Skills tabs. Optional for cost calculation but required for HR reporting and capacity planning.', { indent: 0.3 }),
  ...sp(0),
  sectionLabel('Step 5 — Assign to Project Activities', C.amber),
  p('Resources are assigned to project activities via Project → Resources or Project → Activities screens. The default rate flows into cost calculations automatically. Rate Master linkage overrides the default rate.', { indent: 0.3 }),
  ...sp(0),
  sectionLabel('Step 6 — Cost & EVM', C.red),
  p('Once assigned, quantity × rate is calculated by the Cost Engine. This feeds into EVM metrics (BCWS, BCWP, ACWP), period performance, and budget reports.', { indent: 0.3 }),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 9: PAGE RELATIONSHIPS ────────────────────────────────────────
  h('9. Page Relationships & Dependencies', HeadingLevel.HEADING_1),
  ...sp(),
  makeTable(
    ['Page', 'Depends On', 'Feeds Into', 'Impact If Missing'],
    [
      ['Resource Types',  'None (system-seeded)',                   'Resource Roles filter; New Resource wizard Step 1',      'Resource creation blocked — no type to select'],
      ['Resource Roles',  'Resource Types (typeCode FK)',           'Resource creation Role dropdown; Project activity labels', 'Role dropdown empty — resource creation incomplete'],
      ['Resources',       'Resource Types + Resource Roles',        'Project Activity assignments; Cost Engine; EVM',          'No resources to assign → no cost basis'],
      ['Resource Detail', 'Resources; Skills; Employment Types',   'Capacity planning; HR reporting; DPR supervisor tracking','Cost works; HR reporting incomplete'],
    ]
  ),
  ...sp(),

  h('Cross-Module Dependencies', HeadingLevel.HEADING_2),
  makeTable(
    ['External Module', 'Relationship', 'How it Connects'],
    [
      ['Master Data → Skills',           'Resource Detail → Skills tab',     'Skill records linked to resources for competency tracking'],
      ['Master Data → Employment Types', 'Resource Detail → Overview tab',   'Employment Type dropdown in resource profile'],
      ['Admin → Rate Master',            'Resource → Rate Master field',      'Optional rate schedule override for cost calculation'],
      ['Plan → Project Activities',      'Resource assigned to activity',     'Resource code + rate flows into activity cost'],
      ['Control → Reports',              'Resource utilisation reports',      'Reports pull from resource-activity assignments'],
    ]
  ),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 10: DATA FLOW ─────────────────────────────────────────────────
  h('10. Data Flow', HeadingLevel.HEADING_1),
  p('How data moves from resource setup through to cost reporting.'),
  ...sp(),

  sectionLabel('A. Setup Flow (Admin)', C.indigoDark),
  bullet('Admin creates Resource Roles (code, name, type link)'),
  bullet('Admin opens New Resource wizard → selects Type → fills Details'),
  bullet('System saves: code, name, typeCode, roleCode, defaultRate, unit, availability'),
  bullet('Admin opens resource detail → populates Overview / Personal / Employment / Skills tabs'),
  ...sp(),

  sectionLabel('B. Assignment Flow (Project Manager)', C.emerald),
  bullet('PM navigates to Project → Activities'),
  bullet('PM selects an activity → adds resource from global pool'),
  bullet('System fetches resource.defaultRate and resource.unit'),
  bullet('PM enters quantity (e.g. 10 days)'),
  bullet('System calculates: cost = quantity × rate (or Rate Master rate if linked)'),
  ...sp(),

  sectionLabel('C. Reporting Flow (Cost Engine)', C.amber),
  bullet('Cost Engine aggregates all activity-resource assignments'),
  bullet('Feeds BCWS (budget), BCWP (earned value), ACWP (actual cost)'),
  bullet('EVM metrics (CPI, SPI, CV, SV) calculated per period'),
  bullet('Available in: Project → Costs, Project → EVM, Control → Reports, Control → Analytics'),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 11: AUTOMATION NOTES ─────────────────────────────────────────
  h('11. Automation Engineering Notes', HeadingLevel.HEADING_1),
  ...sp(),

  h('Page Objects & Fixture Files', HeadingLevel.HEADING_2),
  makeTable(
    ['File', 'Class / Export', 'Notes'],
    [
      ['Pages/Admin/resource-types.page.ts',      'ResourceTypesPage',    'heading, table, newButton, headers'],
      ['Pages/Admin/resource-roles.page.ts',      'ResourceRolesPage',    'filter buttons, search, addRoleButton'],
      ['Pages/Resources/labour-master.page.ts',   'LabourMasterPage',     'Legacy name — maps to /labour-master route'],
      ['Fixtures/Resources/labour-master.fixture.ts', 'labourMasterPage', 'Extends sideNavTest'],
    ]
  ),
  ...sp(),

  h('Key Locators — Resource Types', HeadingLevel.HEADING_2),
  makeTable(
    ['Element', 'Locator'],
    [
      ['Page heading',      'h1  → expect "Resource Types"'],
      ['New button',        'button:has-text("New Resource Type")'],
      ['Table',             'table'],
      ['Column headers',    'table thead th'],
      ['System badge',      'rows containing text "Locked" — no action buttons present'],
    ]
  ),
  ...sp(),

  h('Key Locators — Resource Roles', HeadingLevel.HEADING_2),
  makeTable(
    ['Element', 'Locator'],
    [
      ['Add Role button',   'button:has-text("Add Role")'],
      ['Filter — All',      'button:has-text("All")'],
      ['Filter — Manpower', 'button:has-text("Manpower")'],
      ['Filter — Equipment','button:has-text("Equipment")'],
      ['Filter — Material', 'button:has-text("Material")'],
      ['Search input',      'input[placeholder="Search by code or name…"]'],
      ['Row count',         'table tbody tr → expect 39 on "All" filter'],
    ]
  ),
  ...sp(),

  h('Key Locators — Resources', HeadingLevel.HEADING_2),
  makeTable(
    ['Element', 'Locator'],
    [
      ['New Resource link', 'a[href="/resources/new"]'],
      ['Filter tabs',       'button with count badge (All 4, Manpower 4, Equipment 0, Material 0)'],
      ['View link per row', 'a[href^="/resources/"]'],
      ['Delete per row',    'button[aria-label="Delete resource"]'],
      ['Detail URL pattern','Regex: /\\/resources\\/[a-f0-9-]{36}/'],
    ]
  ),
  ...sp(),

  h('Test Data Considerations', HeadingLevel.HEADING_2),
  bullet('System Resource Types are LOCKED — never attempt to edit/delete LABOR, EQUIPMENT, MATERIAL rows.'),
  bullet('Always verify role count (39) before running filter tests — seeded data may add roles.'),
  bullet('Resource codes follow pattern BNK-MP-{ROLENAME} — pull from Test-data JSON using getEnvData().'),
  bullet('Detail view URL contains a UUID — use page.url() assertion with regex pattern.'),
  bullet('Availability field defaults to 100 — assert this value in new resource creation tests.'),
  bullet('Rate Master column shows "—" when not linked — assert text "—" for unlinked resources.'),
  bullet('The New Resource wizard disables Continue until a Type card is selected (Step 1).'),
  ...sp(2),

  new Paragraph({ children: [new PageBreak()] }),

  // ── SECTION 12: SAMPLE TEST DATA ─────────────────────────────────────────
  h('12. Sample Test Data JSON', HeadingLevel.HEADING_1),
  p('Ready-to-use test data structure compatible with the project\'s getEnvData() pattern. Save as Test-data/Resources/resources.data.json.'),
  ...sp(),

  h('Resources Test Data', HeadingLevel.HEADING_2),
  makeTable(
    ['Key', 'Code', 'Name', 'Type', 'Role', 'Unit', 'Rate', 'Avail'],
    [
      ['steelFixer', 'BNK-MP-STEELFIXER', 'Steel Fixer', 'Manpower', 'Role Steelfixer', 'Day',  '16', '100'],
      ['mason',      'BNK-MP-MASON',      'Mason',       'Manpower', 'Role Mason',       'Cum',  '18', '100'],
      ['carpenter',  'BNK-MP-CARPENTER',  'Carpenter',   'Manpower', 'Role Carpenter',   'Cum',  '16', '100'],
      ['helper',     'BNK-MP-HELPER',     'Helper',      'Manpower', 'Role Helper',      'Cum',  '8',  '100'],
    ]
  ),
  ...sp(),

  h('Resource Types Test Data', HeadingLevel.HEADING_2),
  makeTable(
    ['Field', 'Value'],
    [
      ['tableHeaders',    'Code, Name, Description, Sort Order, Status, System, Actions'],
      ['systemTypes',     'LABOR, EQUIPMENT, MATERIAL'],
      ['lockedBadgeText', 'Locked'],
      ['systemBadgeText', 'system'],
      ['totalCount',      '3'],
    ]
  ),
  ...sp(),

  h('Resource Roles Test Data', HeadingLevel.HEADING_2),
  makeTable(
    ['Field', 'Value'],
    [
      ['totalCount',   '39'],
      ['filterButtons','All, Manpower, Equipment, Material'],
      ['searchPlaceholder', 'Search by code or name…'],
      ['sampleRole1',  'EQ_001 → Excavator'],
      ['sampleRole2',  'ROLE-CARPENTER → Role Carpenter'],
      ['sampleRole3',  'ROLE-MASON → Role Mason'],
      ['sampleRole4',  'ROLE-HELPER → Role Helper'],
    ]
  ),
  ...sp(2),

  // ── FOOTER ─────────────────────────────────────────────────────────────
  divider(),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text: 'Bipros EPPM · Resources Section · KT Document', color: C.slate500, size: 18 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: 'Generated: 14 May 2026  ·  v0.1.0 production  ·  https://demo.unitysphere.site:4001/', color: C.slate500, size: 16 })],
  }),
];

// ── Assemble & write ────────────────────────────────────────────────────────
const doc = new Document({
  title: 'Resources Section — KT Document',
  description: 'Knowledge Transfer document for the Resources section of Bipros EPPM',
  styles: {
    default: {
      document: {
        run: { font: 'Calibri', size: 20, color: C.slate700 },
        paragraph: { spacing: { line: 276, lineRule: LineRuleType.AUTO } },
      },
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1',
        basedOn: 'Normal',
        run: { font: 'Calibri', size: 36, bold: true, color: C.indigoDark },
        paragraph: { spacing: { before: 400, after: 120 } },
      },
      {
        id: 'Heading2', name: 'Heading 2',
        basedOn: 'Normal',
        run: { font: 'Calibri', size: 28, bold: true, color: C.indigo },
        paragraph: { spacing: { before: 240, after: 80 } },
      },
      {
        id: 'Heading3', name: 'Heading 3',
        basedOn: 'Normal',
        run: { font: 'Calibri', size: 24, bold: true, color: C.slate700 },
        paragraph: { spacing: { before: 200, after: 80 } },
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        margin: {
          top: convertInchesToTwip(1),
          right: convertInchesToTwip(1),
          bottom: convertInchesToTwip(1),
          left: convertInchesToTwip(1),
        },
      },
    },
    headers: {
      default: new Header({
        children: [
          new Paragraph({
            border: { bottom: { color: C.slate200, size: 6, style: BorderStyle.SINGLE } },
            children: [
              new TextRun({ text: 'Bipros EPPM  ·  Resources Section KT Document', color: C.slate500, size: 16 }),
              new TextRun({ text: '          ', size: 16 }),
            ],
          }),
        ],
      }),
    },
    footers: {
      default: new Footer({
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            border: { top: { color: C.slate200, size: 6, style: BorderStyle.SINGLE } },
            children: [
              new TextRun({ text: 'Page ', color: C.slate500, size: 16 }),
              new TextRun({ children: [PageNumber.CURRENT], color: C.slate500, size: 16 }),
              new TextRun({ text: ' of ', color: C.slate500, size: 16 }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], color: C.slate500, size: 16 }),
              new TextRun({ text: '  ·  14 May 2026', color: C.slate500, size: 16 }),
            ],
          }),
        ],
      }),
    },
    children,
  }],
});

const buffer = await Packer.toBuffer(doc);
const outPath = join(__dirname, 'Resource-Section-KT.docx');
writeFileSync(outPath, buffer);
console.log(`✓ DOCX written → ${outPath}  (${(buffer.length / 1024).toFixed(0)} KB)`);
