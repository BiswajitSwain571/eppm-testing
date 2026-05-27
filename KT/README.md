# Bipros EPPM — KT (Knowledge Transfer) Master File

> **How this works:**
> - Every time you ask _"create KT for [Page/Section]"_, Claude navigates the live app, captures data, and creates a new `.md` file inside the matching module folder below, then adds a row to the Page Registry table.
> - Every time you say _"add integration for [Page]"_ or provide extra details about a page, Claude finds the existing `.md` file and appends the new content to the **Integration Points** or relevant section — without rewriting the whole document.
> - The **Standard Template** section below is the exact structure Claude follows for every new KT page.

---

## Page Registry

| Module | Page | KT File | DOCX | Status | Last Updated |
|--------|------|---------|------|--------|--------------|
| Resources | Resource Types | [Resources/resource-section.md](Resources/resource-section.md#page-1--resource-types) | [Resource-Section-KT.docx](Resources/Resource-Section-KT.docx) | ✅ Done | 2026-05-14 |
| Resources | Resource Roles | [Resources/resource-section.md](Resources/resource-section.md#page-2--resource-roles) | [Resource-Section-KT.docx](Resources/Resource-Section-KT.docx) | ✅ Done | 2026-05-14 |
| Resources | Resources (Pool) | [Resources/resource-section.md](Resources/resource-section.md#page-3--resources) | [Resource-Section-KT.docx](Resources/Resource-Section-KT.docx) | ✅ Done | 2026-05-14 |
| Admin | Users | — | — | ⬜ Pending | — |
| Admin | Profiles | — | — | ⬜ Pending | — |
| Admin | Organisations | — | — | ⬜ Pending | — |
| Admin | User Access | — | — | ⬜ Pending | — |
| Admin | Risk Scoring Matrix | — | — | ⬜ Pending | — |
| Admin | WBS Templates | — | — | ⬜ Pending | — |
| Admin | Unit Rate Master | — | — | ⬜ Pending | — |
| Admin | Cost Accounts | — | — | ⬜ Pending | — |
| Admin | Integrations | — | — | ⬜ Pending | — |
| Admin | User Defined Fields | — | — | ⬜ Pending | — |
| Admin | Settings | — | — | ⬜ Pending | — |
| Admin | Resource Types | [Resources/resource-section.md](Resources/resource-section.md#page-1--resource-types) | [Resource-Section-KT.docx](Resources/Resource-Section-KT.docx) | ✅ Done | 2026-05-14 |
| Admin | Resource Roles | [Resources/resource-section.md](Resources/resource-section.md#page-2--resource-roles) | [Resource-Section-KT.docx](Resources/Resource-Section-KT.docx) | ✅ Done | 2026-05-14 |
| Plan | Dashboard | — | — | ⬜ Pending | — |
| Plan | Portfolios | — | — | ⬜ Pending | — |
| Plan | Projects | — | — | ⬜ Pending | — |
| Plan | EPS | — | — | ⬜ Pending | — |
| Plan | OBS | — | — | ⬜ Pending | — |
| Plan | Dashboards | — | — | ⬜ Pending | — |
| Plan | Project → Overview | — | — | ⬜ Pending | — |
| Plan | Project → WBS | — | — | ⬜ Pending | — |
| Plan | Project → Activities | — | — | ⬜ Pending | — |
| Plan | Project → Gantt | — | — | ⬜ Pending | — |
| Plan | Project → Resources | — | — | ⬜ Pending | — |
| Plan | Project → Costs | — | — | ⬜ Pending | — |
| Plan | Project → EVM | — | — | ⬜ Pending | — |
| Plan | Project → Risks | — | — | ⬜ Pending | — |
| Plan | Project → Baselines | — | — | ⬜ Pending | — |
| Plan | Project → DPR | — | — | ⬜ Pending | — |
| Plan | Project → Contracts | — | — | ⬜ Pending | — |
| Control | Reports | — | — | ⬜ Pending | — |
| Control | Analytics | — | — | ⬜ Pending | — |
| Execute | Calendars | — | — | ⬜ Pending | — |
| MasterData | Employment Types | — | — | ⬜ Pending | — |
| MasterData | Skills | — | — | ⬜ Pending | — |
| MasterData | Skill Levels | — | — | ⬜ Pending | — |
| MasterData | Work Activities | — | — | ⬜ Pending | — |
| MasterData | Productivity Norms | — | — | ⬜ Pending | — |
| MasterData | Formulas | — | — | ⬜ Pending | — |
| MasterData | Project Categories | — | — | ⬜ Pending | — |
| HSE | Permits | — | — | ⬜ Pending | — |
| HSE | Workflow Reference | — | — | ⬜ Pending | — |

---

## Module → Folder Mapping

| Sidebar Section | KT Subfolder | URL Pattern |
|----------------|--------------|-------------|
| Plan | `KT/Plan/` | `/`, `/portfolios`, `/projects`, `/eps`, `/obs`, `/dashboards` |
| Execute | `KT/Execute/` | `/admin/calendars` |
| Control | `KT/Control/` | `/reports`, `/analytics` |
| HSE & Permits | `KT/HSE/` | `/permits`, `/permits/workflow` |
| Resources | `KT/Resources/` | `/admin/resource-types`, `/admin/resource-roles`, `/resources` |
| Master Data | `KT/MasterData/` | `/admin/employment-types`, `/admin/skills`, … |
| Admin | `KT/Admin/` | `/admin/users`, `/admin/profiles`, … |

---

## Standard KT Page Template

> Claude uses this exact structure for every new KT page. Sections are added top-to-bottom; the Integration Points section is always present so it can be appended to later.

```markdown
# [Module] — [Page Name] KT

> **Module:** [module]  |  **URL:** `[url-path]`  |  **Last Updated:** [date]

---

## 1. Overview
[2–3 sentence description of what this page does and why it exists in the system]

### Stats
| Metric | Value |
|--------|-------|
| URL | `/path` |
| Breadcrumb | Home › … › Page |
| Total Records | N |
| Access Level | Admin / All users |

---

## 2. Page Identity
| Field | Value |
|-------|-------|
| Page Heading | |
| Page Subtitle | |
| URL Path | |
| Breadcrumb | |
| Tip (from app) | |

---

## 3. Available Actions
- **[Button/Action Name]** — description
- …

---

## 4. Field Definitions
| Column / Field | Description | Type | Required |
|----------------|-------------|------|----------|
| | | | |

---

## 5. Live Data (Sample)
| Col1 | Col2 | … |
|------|------|---|
| | | |

> _Captured from live app on [date]_

---

## 6. Functional Workflow
[Step-by-step numbered list of how to use this page]

1. …
2. …

---

## 7. Page Relationships
| Depends On | How |
|-----------|-----|
| [Page] | [reason] |

| Feeds Into | How |
|-----------|-----|
| [Page] | [reason] |

---

## 8. Integration Points
<!-- This section is appended whenever new integration details are provided -->

_No integrations documented yet._

---

## 9. Automation Notes
### Page Object File
`Pages/[Module]/[page].page.ts` → `[ClassName]`

### Fixture File
`Fixtures/[Module]/[page].fixture.ts` → `[fixtureName]`

### Key Locators
| Element | Locator |
|---------|---------|
| | |

### Test Data Considerations
- …

---

## 10. Sample Test Data
```json
{
  "[pageName]": {
    "local": { }
  }
}
```

---

## Changelog
| Date | Author | Change |
|------|--------|--------|
| [date] | Claude | Initial KT created |
```

---

## Rules Claude Follows

1. **New KT page** → create `KT/[Module]/[kebab-page-name].md` using the template above. Update the Page Registry table in this README.
2. **Add integration** → find the existing `.md` file → locate the `## 8. Integration Points` section → append a new `### Integration: [Name]` subsection with the provided details. Never rewrite existing content.
3. **Update existing page** → find the relevant section in the `.md` file and update only that section. Add a row to the Changelog.
4. **Section groups** → if a KT covers multiple related pages in the same section (e.g. all Resources pages), store them in one file with `## Page 1`, `## Page 2` headings and link anchors.
5. **Screenshots** → save to `KT/[Module]/screenshots/[page-name].png` and reference with relative paths.
6. **DOCX / HTML** → generate alongside the `.md` file in the same folder when requested.
7. **Date format** → always use `YYYY-MM-DD`.
