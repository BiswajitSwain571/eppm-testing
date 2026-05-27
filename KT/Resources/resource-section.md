# Resources — Section KT

> **Module:** Resources  |  **Sidebar Group:** Resources  |  **Last Updated:** 2026-05-14
>
> This file covers all **3 pages** in the Resources sidebar section.
> Jump to a page: [Resource Types](#page-1--resource-types) · [Resource Roles](#page-2--resource-roles) · [Resources](#page-3--resources)

---

## Section Overview

The Resources section manages the **global pool of people, equipment, and materials** that can be assigned to projects. It operates in a strict three-level hierarchy — Type → Role → Resource — and sits between the Execute and Master Data sections in the sidebar.

### Section Stats
| Metric | Value |
|--------|-------|
| Pages in section | 3 |
| Resource Types | 3 (system-locked) |
| Resource Roles | 39 |
| Live Resources | 4 (all Manpower) |
| Sidebar position | Between Execute (Calendars) and Master Data |

### Hierarchy
```
Resource Types  (LABOR / EQUIPMENT / MATERIAL)
    │
    ├── defines type filter for ▼
    │
Resource Roles  (39 roles linked to types)
    │
    ├── provides role dropdown for ▼
    │
Resources  (4 deployable resources — global pool)
    │
    ├── assigned to ▼
    │
Project Activities → Cost Engine → EVM / Budget
```

### Data Relationships
| Entity | PK | Foreign Keys | Relationship |
|--------|----|-------------|--------------|
| Resource Type | `code` (LABOR) | — | Parent of Roles and Resources |
| Resource Role | `code` (ROLE-X) | `typeCode → Resource Type` | 39 roles, each belongs to one type |
| Resource | `uuid` | `typeCode`, `roleCode` | One resource, one type, one role |
| Resource Detail | `resourceId` | `→ Resource` | 4 profile tabs per resource |
| Project Activity | `activityId` | `→ Resource (many)` | Many resources per activity |

---

## Page 1 — Resource Types

> **URL:** `/admin/resource-types`  |  **Breadcrumb:** Home › Admin › Resource Types

### 1. Overview

The top-level classification catalogue for all resources. Three system-seeded types (LABOR, EQUIPMENT, MATERIAL) are permanently locked. Admins can extend this list with custom types for project-specific needs.

### 2. Page Identity
| Field | Value |
|-------|-------|
| Page Heading | Resource Types |
| Page Subtitle | _(tip panel only)_ |
| URL Path | `/admin/resource-types` |
| Breadcrumb | Home › Admin › Resource Types |
| Access Level | Admin only |
| Total Records | 3 (all system-seeded) |
| Tip (from app) | Manage the list of Resource Type categories shown when creating resources. Three system defaults — Manpower (LABOR), Equipment (EQUIPMENT) and Material (MATERIAL) — are locked; admins can add custom types. |

### 3. Available Actions
- **+ New Resource Type** — create a custom type beyond the 3 system defaults
- **Edit** — available only on custom (non-system) types; system rows have no button
- **Column sort** — click any column header to sort ascending / descending
- _(no search input on this page — only 3 records)_

### 4. Field Definitions
| Column | Description | Type | Required |
|--------|-------------|------|----------|
| Code | Unique identifier key (e.g. LABOR). FK in Resource Roles and Resources. | PK / string | Required |
| Name | Human-readable label shown in all dropdowns when creating a resource. | string | Required |
| Description | Short explanation shown as card subtitle in the New Resource wizard. | string | Optional |
| Sort Order | Controls display order. Lower = first (10 = Labor, 20 = Equipment, 30 = Material). | integer | Required |
| Status | Active / Inactive. Inactive types are hidden from resource creation dropdowns. | enum | Required |
| System | Flag for system-seeded rows. System rows show "system" badge and cannot be modified. | boolean | Auto-set |
| Actions | Edit button for custom types only. System rows display "Locked" — no buttons. | — | — |

### 5. Live Data
| Code | Name | Description | Sort | Status | System |
|------|------|-------------|------|--------|--------|
| LABOR | Labor | Human resources – manpower, labour, staff | 10 | Active | Locked |
| EQUIPMENT | Equipment | Machinery, vehicles and equipment | 20 | Active | Locked |
| MATERIAL | Material | Consumable materials and supplies | 30 | Active | Locked |

> _Captured from live app on 2026-05-14_

### 6. Functional Workflow
1. Navigate to `/admin/resource-types`
2. Verify the 3 system types exist (LABOR, EQUIPMENT, MATERIAL)
3. If project needs additional types, click **+ New Resource Type**
4. Enter Code, Name, Description, Sort Order — submit
5. New type immediately appears in the Resource Roles filter and the New Resource wizard Step 1

### 7. Page Relationships
| Depends On | How |
|-----------|-----|
| _(none — system-seeded)_ | — |

| Feeds Into | How |
|-----------|-----|
| Resource Roles | Filter tabs (All / Manpower / Equipment / Material) use Type names |
| New Resource wizard | Step 1 type-picker cards pull from this table |
| Resources list | Filter tabs mirror the types defined here |

### 8. Integration Points
<!-- Append new integrations here using: ### Integration: [Name] -->

_No integrations documented yet._

### 9. Automation Notes

**Page Object:** `Pages/Admin/resource-types.page.ts` → `ResourceTypesPage`
**Fixture:** `Fixtures/Admin/admin.fixture.ts` → `resourceTypesPage`
**Spec:** `tests/Admin/resource-types.spec.ts`

#### Key Locators
| Element | Locator |
|---------|---------|
| Page heading | `h1` → expect text "Resource Types" |
| New button | `button:has-text("New Resource Type")` |
| Table | `table` |
| Column headers | `table thead th` |
| Table rows | `table tbody tr` → expect 3 rows |
| System badge | cell containing text `"system"` |
| Locked badge | cell containing text `"Locked"` — no action buttons in that row |

#### Test Data Considerations
- System rows (LABOR, EQUIPMENT, MATERIAL) are **locked** — never attempt to edit or delete them in tests
- Row count is always 3 unless a custom type has been added
- Sort Order values: LABOR=10, EQUIPMENT=20, MATERIAL=30

### 10. Sample Test Data
```json
{
  "resourceTypes": {
    "local": {
      "tableHeaders": ["Code", "Name", "Description", "Sort Order", "Status", "System", "Actions"],
      "systemTypes": ["LABOR", "EQUIPMENT", "MATERIAL"],
      "lockedBadgeText": "Locked",
      "systemBadgeText": "system",
      "totalCount": 3,
      "sortOrders": { "LABOR": 10, "EQUIPMENT": 20, "MATERIAL": 30 }
    }
  }
}
```

---

## Page 2 — Resource Roles

> **URL:** `/admin/resource-roles`  |  **Breadcrumb:** Home › Admin › Resource Roles

### 1. Overview

The role catalogue — specific job titles and equipment categories within each Resource Type. Roles are pure metadata (no rates stored here). Rates live on individual Resource records because they vary by experience, skill, and project. 39 roles exist across all types.

### 2. Page Identity
| Field | Value |
|-------|-------|
| Page Heading | Resource Roles |
| Page Subtitle | Define manpower, equipment and material roles. Pure metadata — rates live on the individual Resource. |
| URL Path | `/admin/resource-roles` |
| Breadcrumb | Home › Admin › Resource Roles |
| Access Level | Admin only |
| Total Records | 39 roles |
| Filter Tabs | All \| Manpower \| Equipment \| Material |
| Tip (from app) | Roles within each Resource Type. Used as the unit of demand on activities (e.g. Carpenter, Excavator-Op, Cement). |

### 3. Available Actions
- **Add Role** — create a new role (code must be unique)
- **Filter tabs** — All / Manpower / Equipment / Material (each tab filters by Resource Type)
- **Search** — live filter by code or name (`input[placeholder="Search by code or name…"]`)
- **Edit** (pencil icon) — edit role name or active status per row
- **Delete** (trash icon) — blocked if the role is assigned to any existing resource

### 4. Field Definitions
| Column | Description | Type | Required |
|--------|-------------|------|----------|
| Code | Unique role code (e.g. ROLE-CARPENTER, EQ_001). FK in Resource creation. | PK / string | Required |
| Name | Role label shown in the Resource creation Role dropdown and in project activity views. | string | Required |
| Active | Whether this role is selectable during resource creation. Inactive roles hidden from dropdowns. | boolean | Required |
| Actions | Edit (pencil) and Delete (trash) per row. Delete blocked if role is in use. | — | — |

### 5. Filter Tab Behaviour
| Filter Tab | Maps To Type | Description |
|-----------|--------------|-------------|
| All | All types | Shows all 39 roles |
| Manpower | LABOR | Human resource roles — carpenters, electricians, supervisors, etc. |
| Equipment | EQUIPMENT | Plant & machinery roles — excavators, cranes, vehicles, etc. |
| Material | MATERIAL | Material/supply roles — cement, steel, aggregate, etc. |

### 6. Live Data (Sample — selected from 39 total)
| Code | Name | Status |
|------|------|--------|
| EQ_001 | Excavator | Active |
| SUP_001 | Supervisor | Active |
| ROLE-ACTECHNICIAN | Role Actechnician | Active |
| ROLE-ASSTCAMPBOSS | Role Asstcampboss | Active |
| ROLE-AUTOELECTRICIAN | Role Autoelectrician | Active |
| ROLE-BUTCHER | Role Butcher | Active |
| ROLE-CARETAKER | Role Caretaker | Active |
| ROLE-CARPENTER | Role Carpenter | Active |
| ROLE-CHAINMAN | Role Chainman | Active |
| ROLE-CHARGEHAND | Role Chargehand | Active |
| ROLE-CLEANER | Role Cleaner | Active |
| ROLE-COOK | Role Cook | Active |
| ROLE-ELECTRICIAN | Role Electrician | Active |
| ROLE-HELPER | Role Helper | Active |
| ROLE-HDDEXPAT | Role Hddexpat | Active |
| ROLE-KITCHENBOY | Role Kitchenboy | Active |
| ROLE-LABHELPER | Role Labhelper | Active |
| ROLE-MASON | Role Mason | Active |
| ROLE-STEELFIXER | Role Steelfixer | Active |
| … | 20 more roles … | — |

> _Captured from live app on 2026-05-14_

### 7. Functional Workflow
1. Navigate to `/admin/resource-roles`
2. Use filter tabs to check if the required role already exists before creating a new one
3. Use the Search box to find a role by code or name
4. Click **Add Role** → enter Code, Name, select Type → submit
5. Role immediately appears in the Resource creation Role dropdown (filtered by type)

### 8. Page Relationships
| Depends On | How |
|-----------|-----|
| Resource Types | Each role must belong to a type (LABOR / EQUIPMENT / MATERIAL) |

| Feeds Into | How |
|-----------|-----|
| Resources | Role dropdown in the New Resource wizard (Step 2) |
| Project Activities | Role name shown as the demand-unit label on activities |

### 9. Integration Points
<!-- Append new integrations here using: ### Integration: [Name] -->

_No integrations documented yet._

### 10. Automation Notes

**Page Object:** `Pages/Admin/resource-roles.page.ts` → `ResourceRolesPage`
**Fixture:** `Fixtures/Admin/admin.fixture.ts` → `resourceRolesPage`
**Spec:** `tests/Admin/resource-roles.spec.ts`

#### Key Locators
| Element | Locator |
|---------|---------|
| Page heading | `h1` → expect text "Resource Roles" |
| Add Role button | `button:has-text("Add Role")` |
| Filter — All | `button:has-text("All")` |
| Filter — Manpower | `button:has-text("Manpower")` |
| Filter — Equipment | `button:has-text("Equipment")` |
| Filter — Material | `button:has-text("Material")` |
| Search input | `input[placeholder="Search by code or name…"]` |
| Table rows | `table tbody tr` → expect 39 on "All" filter |
| Edit button per row | `button:has-text("Edit")` within row |
| Delete button per row | `button:has-text("Delete")` within row |

#### Test Data Considerations
- Role count **39** — verify before filter tests (seed changes may shift the count)
- Filter tab counts depend on type assignment; Equipment and Material may have 0 roles currently
- Delete is server-blocked if role is in use — test with an unused role code

### 11. Sample Test Data
```json
{
  "resourceRoles": {
    "local": {
      "totalCount": 39,
      "filterButtons": ["All", "Manpower", "Equipment", "Material"],
      "searchPlaceholder": "Search by code or name…",
      "sampleRoles": [
        { "code": "EQ_001",          "name": "Excavator" },
        { "code": "ROLE-CARPENTER",  "name": "Role Carpenter" },
        { "code": "ROLE-MASON",      "name": "Role Mason" },
        { "code": "ROLE-HELPER",     "name": "Role Helper" }
      ]
    }
  }
}
```

---

## Page 3 — Resources

> **URL:** `/resources`  |  **Breadcrumb:** Home › Resources

### 1. Overview

The global resource pool — actual deployable people, equipment, and materials. Each resource has a code, type, role, default rate, and unit. Resources created here become available for assignment across all projects. Clicking View on any row opens a full HR-style profile with 4 tabs.

### 2. Page Identity
| Field | Value |
|-------|-------|
| Page Heading | Resources |
| Page Subtitle | Manpower, equipment and material resources used across projects |
| URL Path | `/resources` |
| Breadcrumb | Home › Resources |
| Access Level | All users (view); Admin (create/delete) |
| Total Records | 4 (all Manpower type) |
| Filter Tabs | All (4) \| Manpower (4) \| Equipment (0) \| Material (0) |
| Tip (from app) | Define every resource (people, equipment, materials) that can be assigned to projects. Click View on a row to open its detail tabs. |

### 3. Available Actions
- **New Resource** — opens 2-step creation wizard at `/resources/new`
- **Filter tabs** — All / Manpower / Equipment / Material (badge shows count per type)
- **Search** — live filter by code or name
- **View** — opens the resource detail page at `/resources/{uuid}`
- **Delete resource** — per-row delete button (trash icon)
- **Delete All** — bulk delete (admin only — use with extreme caution)

### 4. Field Definitions
| Column | Description | Type | Required |
|--------|-------------|------|----------|
| Code | Unique resource code. Convention: `[PROJECT]-[TYPE_SHORT]-[ROLE_SHORT]` | string | Required |
| Name | Display name shown in project resource assignment dropdowns. | string | Required |
| Type | Derived from Resource Types (Labor / Equipment / Material). Permanent after creation. | FK | Required |
| Role | The specific role from Resource Roles. Acts as demand-unit label on activities. | FK | Required |
| Rate Master | Optional link to a Rate Master record. Overrides Default Rate when linked. Shows "—" if not linked. | FK | Optional |
| Unit | Unit of measure (Day, Hour, Cum, Kg, m², etc.). Applied in cost calculations. | string | Required |
| Rate | Default cost rate (e.g. ₹16). Used when no Rate Master is linked. | decimal | Required |
| Status | Active / Inactive. Inactive resources cannot be assigned to new activities. | enum | Required |
| Actions | View link (opens detail) and Delete button (trash icon). | — | — |

### 5. Live Data
| Code | Name | Type | Role | Unit | Rate (₹) | Status |
|------|------|------|------|------|----------|--------|
| BNK-MP-STEELFIXER | Steel Fixer | Manpower | Role Steelfixer | Day | 16 | Active |
| BNK-MP-MASON | Mason | Manpower | Role Mason | Cum | 18 | Active |
| BNK-MP-CARPENTER | Carpenter | Manpower | Role Carpenter | Cum | 16 | Active |
| BNK-MP-HELPER | Helper | Manpower | Role Helper | Cum | 8 | Active |

> _Captured from live app on 2026-05-14_

### 6. New Resource — 2-Step Wizard

**Step 1 — Identity (select Type)**
| Type Card | Code | Description |
|-----------|------|-------------|
| Labor | LABOR | People — workers, supervisors, drivers |
| Equipment | EQUIPMENT | Plant & machinery — owned, hired, sub-let |
| Material | MATERIAL | Consumed or stocked materials |

> ⚠ Continue button disabled until a type is selected. Type is **permanent** after creation.

**Step 2 — Details**
| Field | Required | Notes |
|-------|----------|-------|
| Code | Required | Unique. Convention: `[PROJECT]-[TYPE]-[ROLE]` |
| Name | Required | Display name used across the app |
| Role | Required | Dropdown pre-filtered by Type from Step 1 |
| Default Rate | Required | Cost rate — used unless Rate Master is linked |
| Unit | Required | Day / Hour / Cum / Kg / m² / etc. |
| Rate Master | Optional | Links to `/admin/rate-master` |
| Availability % | Optional | Defaults to 100 |
| Description | Optional | Free-text notes |

### 7. Resource Detail View (`/resources/{uuid}`)

**Header Zone**
| Element | Format |
|---------|--------|
| Name | Large H1 (e.g. "Steel Fixer") |
| Subtitle | `{CODE} · {Type} · {Role} · Availability {N}` |
| Status Badge | Active / Inactive pill |
| Back button | Returns to /resources list |

**Core Info Card (editable)**
| Field | Example | Notes |
|-------|---------|-------|
| Role | Role Steelfixer | Linked role from Resource Roles |
| Status | ACTIVE | Uppercase in this card |
| Default Rate | 16 | Numeric cost value |
| Unit | Day | Unit of measure |
| Rate Master | — not linked — | Or linked schedule name |
| Availability | 100 | Percentage |
| Description | — | Free-text |

**Activity Insight Banner**
Live insight: _"Acted as supervisor on N DPR rows in the last 30 days (since {date})."_

**Profile Tabs**
| Tab | Fields Covered |
|-----|----------------|
| Overview | Employee Code, Full Name, Designation, Department, Employment Type, Category, Joining Date, Skill Level |
| Personal | Contact details, address, emergency contact, date of birth |
| Employment | Contract type, work schedule, termination date, notice period |
| Skills | Linked skills, skill levels, certifications, competency matrix |

### 8. Functional Workflow
1. Ensure Resource Types exist (auto-seeded — usually no action needed)
2. Ensure required Resource Roles exist at `/admin/resource-roles`
3. Click **New Resource** → Step 1: select Type → Step 2: fill details → Save
4. Open the resource via **View** → complete Overview / Personal / Employment / Skills tabs
5. Assign to project activities via Project → Activities or Project → Resources

### 9. Page Relationships
| Depends On | How |
|-----------|-----|
| Resource Types | Type must exist before resource creation |
| Resource Roles | Role dropdown requires existing roles |

| Feeds Into | How |
|-----------|-----|
| Project Activities | Resource code + rate flow into activity cost |
| Cost Engine | `quantity × rate = cost` for budget, EVM |
| Control → Reports | Resource utilisation reports |
| Project → DPR | Resources listed as supervisors in daily progress |

### 10. Integration Points
<!-- Append new integrations here using: ### Integration: [Name] -->

_No integrations documented yet._

### 11. Automation Notes

**Page Object:** `Pages/Resources/labour-master.page.ts` → `LabourMasterPage` _(legacy name)_
**Fixture:** `Fixtures/Resources/labour-master.fixture.ts` → `labourMasterPage`
**No dedicated spec yet** — covered partially through admin fixture

#### Key Locators
| Element | Locator |
|---------|---------|
| Page heading | `h1` → expect text "Resources" |
| New Resource link | `a[href="/resources/new"]` |
| Filter — All | `button:has-text("All")` (with count badge) |
| Filter — Manpower | `button:has-text("Manpower")` |
| Search input | `input[placeholder="Search..."]` |
| Table rows | `table tbody tr` → expect 4 |
| View link per row | `a[href^="/resources/"]` |
| Delete per row | trash icon button within row |
| Detail page URL | regex `/\/resources\/[a-f0-9-]{36}/` |

#### Test Data Considerations
- Resource codes follow pattern `BNK-MP-{ROLENAME}` — pull from test data JSON
- Rate Master column shows `"—"` for all current resources (none linked)
- Availability defaults to `100` — assert in new resource tests
- Detail view URL contains a UUID — use `page.url()` with regex assertion
- The New Resource wizard disables Continue until a type card is selected (Step 1)

### 12. Sample Test Data
```json
{
  "resources": {
    "local": {
      "steelFixer": {
        "code": "BNK-MP-STEELFIXER",
        "name": "Steel Fixer",
        "type": "Manpower",
        "role": "Role Steelfixer",
        "unit": "Day",
        "rate": 16,
        "status": "Active",
        "availability": 100
      },
      "mason": {
        "code": "BNK-MP-MASON",
        "name": "Mason",
        "type": "Manpower",
        "role": "Role Mason",
        "unit": "Cum",
        "rate": 18,
        "status": "Active",
        "availability": 100
      },
      "carpenter": {
        "code": "BNK-MP-CARPENTER",
        "name": "Carpenter",
        "type": "Manpower",
        "role": "Role Carpenter",
        "unit": "Cum",
        "rate": 16,
        "status": "Active",
        "availability": 100
      },
      "helper": {
        "code": "BNK-MP-HELPER",
        "name": "Helper",
        "type": "Manpower",
        "role": "Role Helper",
        "unit": "Cum",
        "rate": 8,
        "status": "Active",
        "availability": 100
      }
    }
  }
}
```

---

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-05-14 | Claude | Initial KT created — all 3 Resource section pages documented from live app |
