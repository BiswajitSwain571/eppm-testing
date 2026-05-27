# Manual Test Cases — EPPM Application
# Modules: WBS → Activities → BOQ → DPR → DBS → Capacity Utilization

**Project under test:** DEMO-E2E-20260521 (ID: `0ac16788-7074-4df6-8db7-914ead405b2d`)
**Base URL:** `https://demo.unitysphere.site:4001`
**Credentials:** admin / admin123

---

## Legend

| Field | Meaning |
|---|---|
| Type | UNIT = module in isolation · INTG = cross-module business rule · NEG = negative / validation failure |
| Status | NEW = not yet automated · AUTO = already automated in spec file |
| Priority | P1 = must-have · P2 = high · P3 = medium |

---

## BUSINESS RULES REFERENCE

| Rule ID | Rule |
|---|---|
| BR-01 | WBS nodes must exist before activities can be assigned a WBS element |
| BR-02 | Activities require a Work Activity (master) and Productivity Norms to drive Capacity Utilisation Eff% |
| BR-03 | Supervisors assigned to activities propagate to DPR supervisor options and DBS Supervisor tab |
| BR-04 | An activity must be **Locked** before a DPR can be created against it |
| BR-05 | DPR Work Done × BOQ Rate = Income shown on DBS |
| BR-06 | DPR Manpower rows → DBS Manpower cost card + DBS Manpower Deployment Register + Capacity Util manpower table |
| BR-07 | DPR Equipment rows → DBS Machinery cost card + DBS Equipment Deployment Register + Capacity Util equipment table |
| BR-08 | DPR Material rows → DBS Material cost card |
| BR-09 | DBS Contribution = Total Income − Total Expense |
| BR-10 | DBS % Achieved = Cumulative Work Done ÷ Total BOQ Qty × 100 |
| BR-11 | DBS PM tab aggregates all supervisors; Week/Month period sums multiple daily DPRs |
| BR-12 | Capacity Util Eff% = Actual Output ÷ Normed Capacity × 100 (shown only when productivity norms are set) |
| BR-13 | BOQ Grand Total = sum of all BOQ item amounts (qty × rate) |
| BR-14 | General Expenses Plan Amount = Rate × Plan Qty (auto-calculated) |

---

## SECTION 1 — UNIT TESTS: WBS MODULE

> Already automated: **none** (WBS tests exist in `tests/Plan/project-wbs.spec.ts` — see that file)

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-WBS-001 | Navigate to WBS tab — URL contains `?tab=wbs` | UNIT | P1 | AUTO |
| TC-U-WBS-002 | All toolbar elements visible (Apply Template, Generate with AI, Add WBS Node) | UNIT | P1 | AUTO |
| TC-U-WBS-003 | Add a top-level WBS node with valid code and name | UNIT | P1 | AUTO |
| TC-U-WBS-004 | Added WBS node appears in the tree immediately | UNIT | P1 | AUTO |
| TC-U-WBS-005 | Add a child node under an existing WBS node | UNIT | P1 | NEW |
| TC-U-WBS-006 | Cancel adding WBS node — form closes and no node created | UNIT | P2 | AUTO |
| TC-U-WBS-007 | Edit an existing WBS node name and save | UNIT | P1 | AUTO |
| TC-U-WBS-008 | Cancel editing WBS node — original name unchanged | UNIT | P2 | AUTO |
| TC-U-WBS-009 | Delete a leaf WBS node — node removed from tree | UNIT | P1 | NEW |
| TC-U-WBS-010 | WBS node count increments after adding a node | UNIT | P2 | NEW |
| TC-U-WBS-011 | Open "Generate with AI" dialog — From Scratch / From Document buttons visible | UNIT | P2 | AUTO |
| TC-U-WBS-012 | Close AI dialog via Cancel button — dialog dismissed | UNIT | P2 | AUTO |
| TC-U-WBS-013 | Close AI dialog via ✕ button — dialog dismissed | UNIT | P2 | NEW |
| TC-U-WBS-014 | Clicking "From Scratch" in AI dialog shows Project Type, Description, Depth fields | UNIT | P2 | AUTO |
| TC-U-WBS-015 | Assign Cost Account to WBS node via edit form | UNIT | P3 | NEW |

### WBS — Negative Tests

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-N-WBS-001 | Create WBS node without Code — form submission blocked (required field) | NEG | P1 | NEW |
| TC-N-WBS-002 | Create WBS node without Name — form submission blocked | NEG | P1 | NEW |
| TC-N-WBS-003 | Create WBS child node without Code — form submission blocked | NEG | P1 | NEW |

---

## SECTION 2 — UNIT TESTS: ACTIVITIES MODULE

> Existing spec: `tests/Plan/project-activities.spec.ts`

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-ACT-001 | Navigate to Activities tab — URL contains `/activities` | UNIT | P1 | AUTO |
| TC-U-ACT-002 | All page elements visible (heading, New Activity, Run Schedule, table) | UNIT | P1 | AUTO |
| TC-U-ACT-003 | Navigate to New Activity form — URL contains `/activities/new` | UNIT | P1 | AUTO |
| TC-U-ACT-004 | New Activity form shows all required fields (Code, Name, Type, Duration, WBS, etc.) | UNIT | P1 | AUTO |
| TC-U-ACT-005 | Create a new activity with Code, Name, WBS node, planned dates | UNIT | P1 | NEW |
| TC-U-ACT-006 | Newly created activity appears in activities table | UNIT | P1 | NEW |
| TC-U-ACT-007 | Cancel New Activity form — redirects back to activities list | UNIT | P2 | AUTO |
| TC-U-ACT-008 | Activity code and name are both shown in the activities table row | UNIT | P2 | NEW |
| TC-U-ACT-009 | Filter activities using "4-Week Look-Ahead" — table updates | UNIT | P2 | AUTO |
| TC-U-ACT-010 | Filter activities using "13-Week Look-Ahead" — table updates | UNIT | P2 | AUTO |
| TC-U-ACT-011 | Switch to WBS Tree view — activities grouped under WBS nodes | UNIT | P2 | AUTO |
| TC-U-ACT-012 | Switch back to List view from WBS Tree view | UNIT | P2 | NEW |
| TC-U-ACT-013 | Run Schedule button is clickable and does not throw error | UNIT | P2 | AUTO |
| TC-U-ACT-014 | View Activity detail page via "View" link — URL contains activity ID | UNIT | P1 | AUTO |
| TC-U-ACT-015 | Activity detail page shows Dates, Resource Demand, Steps, Dependencies sections | UNIT | P1 | AUTO |
| TC-U-ACT-016 | Open Assign Supervisor dialog — shows All / Unassigned / Has Supervisor tabs | UNIT | P1 | AUTO |
| TC-U-ACT-017 | Cancel Assign Supervisor dialog — closes without changes | UNIT | P2 | AUTO |
| TC-U-ACT-018 | Lock an activity — locked banner appears on detail page | UNIT | P1 | NEW |
| TC-U-ACT-019 | Locked activity detail page shows "Create DPR" button | UNIT | P1 | NEW |
| TC-U-ACT-020 | Unlock a locked activity — locked banner disappears | UNIT | P1 | NEW |
| TC-U-ACT-021 | Edit Activity button navigates to activity edit form | UNIT | P2 | NEW |
| TC-U-ACT-022 | Activity list shows correct row count in subtitle | UNIT | P3 | NEW |
| TC-U-ACT-023 | Recompute Resource button is visible on activity detail page | UNIT | P2 | AUTO |

### Activities — Negative Tests

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-N-ACT-001 | Create activity without Code — form submission blocked | NEG | P1 | AUTO |
| TC-N-ACT-002 | Create activity without Name — form submission blocked | NEG | P1 | NEW |
| TC-N-ACT-003 | Create activity without WBS node — form submission blocked | NEG | P1 | NEW |
| TC-N-ACT-004 | Start button not present on a locked activity row | NEG | P2 | NEW |

---

## SECTION 3 — UNIT TESTS: BOQ MODULE

> Spec: `tests/Plan/project-boq.spec.ts` — **all 15 tests already automated**

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-BOQ-001 | Navigate to BOQ tab — URL contains `/boq` | UNIT | P1 | AUTO |
| TC-U-BOQ-002 | All page elements visible (heading, Add BOQ Item, search, table) | UNIT | P1 | AUTO |
| TC-U-BOQ-003 | Display project name and code | UNIT | P1 | AUTO |
| TC-U-BOQ-004 | Open Add BOQ Item form — form fields visible | UNIT | P1 | AUTO |
| TC-U-BOQ-005 | Cancel Add BOQ Item form — item not saved | UNIT | P2 | AUTO |
| TC-U-BOQ-006 | Add BOQ item with all fields — item appears in table | UNIT | P1 | AUTO |
| TC-U-BOQ-007 | BOQ Amount = BOQ Qty × BOQ Rate (10 × 1000 = 10,000) | UNIT | P1 | AUTO |
| TC-U-BOQ-008 | Budgeted Amount = BOQ Qty × Budgeted Rate (10 × 900 = 9,000) | UNIT | P1 | AUTO |
| TC-U-BOQ-009 | Grand Total row updates after adding item | UNIT | P1 | AUTO |
| TC-U-BOQ-010 | Search for existing item — at least 1 row returned | UNIT | P2 | AUTO |
| TC-U-BOQ-011 | Search for non-existent term — 0 rows returned | UNIT | P2 | AUTO |
| TC-U-BOQ-012 | Sort by Item No — table remains visible | UNIT | P3 | AUTO |
| TC-U-BOQ-013 | Sort by Description — table remains visible | UNIT | P3 | AUTO |
| TC-U-BOQ-014 | Save without Item No — form blocked | NEG | P1 | AUTO |
| TC-U-BOQ-015 | Row count label matches actual table row count | UNIT | P2 | AUTO |

---

## SECTION 4 — UNIT TESTS: DPR MODULE

> Spec: `tests/Plan/project-dpr.spec.ts` — **all 26 tests already automated**

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-DPR-001 | Navigate to DPR tab — URL contains `/dpr` | UNIT | P1 | AUTO |
| TC-U-DPR-002 | All page elements visible (heading, filters, Add Work Front button) | UNIT | P1 | AUTO |
| TC-U-DPR-003 | Date filter displays cards for the selected date range | UNIT | P1 | AUTO |
| TC-U-DPR-004 | Empty date range shows no DPR cards | UNIT | P2 | AUTO |
| TC-U-DPR-005 | Click Add Work Front — DPR dialog opens | UNIT | P1 | AUTO |
| TC-U-DPR-006 | DPR dialog date field pre-filled with today | UNIT | P1 | AUTO |
| TC-U-DPR-007 | DPR dialog shift defaults to "Day" | UNIT | P2 | AUTO |
| TC-U-DPR-008 | Select activity from picker — activity populates | UNIT | P1 | AUTO |
| TC-U-DPR-009 | Switch to Manpower sub-tab — table visible | UNIT | P1 | AUTO |
| TC-U-DPR-010 | Switch to Equipment sub-tab — table visible | UNIT | P1 | AUTO |
| TC-U-DPR-011 | Switch to Material sub-tab — table visible | UNIT | P1 | AUTO |
| TC-U-DPR-012 | Switch to Issues sub-tab — table visible | UNIT | P1 | AUTO |
| TC-U-DPR-013 | Add manpower row and verify row counter increments | UNIT | P1 | AUTO |
| TC-U-DPR-014 | Add equipment row and verify row counter increments | UNIT | P1 | AUTO |
| TC-U-DPR-015 | Add material row and verify row counter increments | UNIT | P1 | AUTO |
| TC-U-DPR-016 | Add issue row and verify row counter increments | UNIT | P1 | AUTO |
| TC-U-DPR-017 | Remove a manpower row — counter decrements | UNIT | P1 | AUTO |
| TC-U-DPR-018 | Select Night shift from shift dropdown | UNIT | P2 | AUTO |
| TC-U-DPR-019 | Click Edit Work Front — dialog reopens in edit mode | UNIT | P2 | AUTO |
| TC-U-DPR-020 | Click Delete Work Front — work front removed | UNIT | P1 | AUTO |
| TC-U-DPR-021 | Safety & Delay button visible in DPR dialog | UNIT | P3 | AUTO |
| TC-U-DPR-022 | Close DPR dialog via Cancel | UNIT | P2 | AUTO |
| TC-U-DPR-023 | DPR card shows supervisor name after creation | UNIT | P2 | AUTO |
| TC-U-DPR-024 | Date filter to previous month shows no cards | UNIT | P2 | AUTO |
| TC-U-DPR-025 | DPR card shows work done quantity | UNIT | P2 | NEW |
| TC-U-DPR-026 | Multiple DPRs on same date each show their own card | UNIT | P2 | NEW |

---

## SECTION 5 — UNIT TESTS: GENERAL EXPENSES MODULE

> Spec: `tests/Plan/project-general-expenses.spec.ts` — **all 16 tests already automated**

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-GE-001 through TC-U-GE-016 | All General Expenses unit tests | UNIT | P1–P2 | AUTO |

---

## SECTION 6 — UNIT TESTS: DBS MODULE

> Spec: `tests/Plan/project-dbs.spec.ts` (to be created)

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-DBS-001 | Navigate to DBS tab — URL contains `/dbs` | UNIT | P1 | NEW |
| TC-U-DBS-002 | All header elements visible (heading, date input, Day/Week/Month period buttons) | UNIT | P1 | NEW |
| TC-U-DBS-003 | All 4 level tabs visible (Supervisor, Engineer/Site Manager, Construction Manager, Project Manager) | UNIT | P1 | NEW |
| TC-U-DBS-004 | Switch to Supervisor tab — shows "Pick a supervisor" state | UNIT | P1 | NEW |
| TC-U-DBS-005 | Switch to Engineer/Site Manager tab — shows heading | UNIT | P1 | NEW |
| TC-U-DBS-006 | Switch to Construction Manager tab — shows heading | UNIT | P1 | NEW |
| TC-U-DBS-007 | Switch to Project Manager tab — PM elements visible | UNIT | P1 | NEW |
| TC-U-DBS-008 | PM tab: Summary cards visible (Engineers, Supervisors, DPRs, Period) | UNIT | P1 | NEW |
| TC-U-DBS-009 | PM tab: BOQ Value cards visible (Direct, Prelim, Total BOQ Value, % Achieved) | UNIT | P1 | NEW |
| TC-U-DBS-010 | PM tab: P&L cards visible (Total Expense, Total Income, Contribution, Contribution %) | UNIT | P1 | NEW |
| TC-U-DBS-011 | PM tab: Cost breakdown cards visible (Material, Manpower, Admin/Catering, Machinery, Fuel, Sub-Contractor) | UNIT | P1 | NEW |
| TC-U-DBS-012 | PM tab: Cumulative to date section visible (Expense, Income, Contribution) | UNIT | P1 | NEW |
| TC-U-DBS-013 | PM tab: Group by Engineer / CM toggle buttons visible | UNIT | P2 | NEW |
| TC-U-DBS-014 | PM tab: Equipment Deployment Register heading visible | UNIT | P1 | NEW |
| TC-U-DBS-015 | PM tab: Equipment Today / Cumulative toggle buttons visible | UNIT | P1 | NEW |
| TC-U-DBS-016 | PM tab: Manpower Deployment Register heading visible | UNIT | P1 | NEW |
| TC-U-DBS-017 | PM tab: Manpower Today / Cumulative toggle buttons visible | UNIT | P1 | NEW |
| TC-U-DBS-018 | PM tab: Export Excel button is visible | UNIT | P2 | NEW |
| TC-U-DBS-019 | PM tab: Export PDF button is visible | UNIT | P2 | NEW |
| TC-U-DBS-020 | PM tab: Recompute (this date) button is clickable and page remains responsive | UNIT | P1 | NEW |
| TC-U-DBS-021 | PM tab: Recompute range button is visible | UNIT | P2 | NEW |
| TC-U-DBS-022 | Change period to Week — page reloads and heading still visible | UNIT | P2 | NEW |
| TC-U-DBS-023 | Change period to Month — page reloads and heading still visible | UNIT | P2 | NEW |
| TC-U-DBS-024 | Change date to a past date — page refreshes, heading visible | UNIT | P2 | NEW |
| TC-U-DBS-025 | Supervisor tab: date with no DPR shows "No supervisor activity on this date" | UNIT | P1 | NEW |
| TC-U-DBS-026 | Engineer tab: shows "No engineers on the project team" when none added | UNIT | P2 | NEW |
| TC-U-DBS-027 | PM tab: No equipment deployed empty state visible when no DPR equipment rows | UNIT | P2 | NEW |
| TC-U-DBS-028 | PM tab: No manpower deployed empty state visible when no DPR manpower rows | UNIT | P2 | NEW |
| TC-U-DBS-029 | PM tab: Group by CM button toggles grouping | UNIT | P3 | NEW |

### DBS — Negative Tests

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-N-DBS-001 | Set date to a future date — all financial values show zero / no data state | NEG | P2 | NEW |
| TC-N-DBS-002 | Supervisor tab with no supervisor selected — "Pick a supervisor" prompt visible | NEG | P1 | NEW |
| TC-N-DBS-003 | Engineer tab with no engineers on team — empty state message visible | NEG | P1 | NEW |

---

## SECTION 7 — UNIT TESTS: CAPACITY UTILISATION MODULE

> Spec: `tests/Plan/project-capacity-util.spec.ts` — **all 38 tests already automated**

| TC ID | Title | Type | Priority | Status |
|---|---|---|---|---|
| TC-U-CU-001 through TC-U-CU-038 | All Capacity Utilisation unit tests (3 projects) | UNIT | P1–P2 | AUTO |

---

## SECTION 8 — INTEGRATION TESTS (CROSS-MODULE)

### 8.1 WBS → Activities

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-WBS-ACT-001 | Activity created with a WBS node assignment shows WBS code in activity list row | BR-01 | P1 | NEW |
| TC-I-WBS-ACT-002 | WBS Tree view in Activities groups activities under their parent WBS node labels | BR-01 | P2 | NEW |
| TC-I-WBS-ACT-003 | Activity created without WBS assignment shows no WBS in its row (WBS column empty/dash) | BR-01 | P2 | NEW |

---

### 8.2 Activities → DPR (Supervisor propagation + Lock gate)

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-ACT-DPR-001 | Supervisor assigned to an activity appears as an option in the DPR supervisor/filter select | BR-03 | P1 | NEW |
| TC-I-ACT-DPR-002 | After locking an activity, it appears in the DPR activity picker dropdown | BR-04 | P1 | NEW |
| TC-I-ACT-DPR-003 | "Create DPR" button on locked activity detail page navigates to DPR tab | BR-04 | P1 | NEW |
| TC-I-ACT-DPR-004 | DPR created for a locked activity shows the activity name on the DPR card | BR-04 | P1 | NEW |
| TC-I-ACT-DPR-005 | Multiple supervisors assigned to different activities both appear in DBS Supervisor pick list | BR-03 | P2 | NEW |

---

### 8.3 BOQ → DPR → DBS (Income calculation chain)

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-BOQ-DPR-DBS-001 | After adding a DPR with known Work Done qty, DBS PM Total BOQ Value is greater than zero | BR-05 | P1 | NEW |
| TC-I-BOQ-DPR-DBS-002 | DBS Total Income increases after DPR work done is recorded and Recompute is run | BR-05 | P1 | NEW |
| TC-I-BOQ-DPR-DBS-003 | DBS % Achieved = Work Done Qty ÷ Total BOQ Qty × 100 (validated against known seeded values) | BR-10 | P1 | NEW |
| TC-I-BOQ-DPR-DBS-004 | DBS Direct BOQ Value reflects only Direct (non-prelim) BOQ items contributed | BR-05 | P2 | NEW |
| TC-I-BOQ-DPR-DBS-005 | DBS Total BOQ Value = Direct BOQ Value + Prelim BOQ Value | BR-13 | P1 | NEW |

---

### 8.4 DPR Manpower → DBS + Capacity Utilisation

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-DPR-DBS-MNP-001 | After DPR with manpower rows, DBS PM Manpower cost card is non-zero | BR-06 | P1 | NEW |
| TC-I-DPR-DBS-MNP-002 | DBS Manpower Deployment Register "Today" view shows roles from DPR manpower rows | BR-06 | P1 | NEW |
| TC-I-DPR-DBS-MNP-003 | DBS Manpower Deployment Register "Cumulative" aggregates multiple days' manpower | BR-06, BR-11 | P2 | NEW |
| TC-I-DPR-CU-MNP-001 | After DPR with manpower, Capacity Utilisation manpower table is visible (not empty state) | BR-06 | P1 | NEW |
| TC-I-DPR-CU-MNP-002 | Capacity Utilisation "For the Day" value reflects manpower deployed in DPR | BR-06 | P1 | NEW |
| TC-I-DPR-CU-MNP-003 | Capacity Utilisation Eff% column present when productivity norms set on activity | BR-12 | P2 | NEW |

---

### 8.5 DPR Equipment → DBS + Capacity Utilisation

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-DPR-DBS-EQ-001 | After DPR with equipment rows, DBS PM Machinery cost card is non-zero | BR-07 | P1 | NEW |
| TC-I-DPR-DBS-EQ-002 | DBS Equipment Deployment Register "Today" view shows equipment from DPR rows | BR-07 | P1 | NEW |
| TC-I-DPR-DBS-EQ-003 | DBS Equipment Deployment Register "Cumulative" aggregates multiple days | BR-07, BR-11 | P2 | NEW |
| TC-I-DPR-CU-EQ-001 | After DPR with equipment, Capacity Utilisation equipment table is visible (not empty state) | BR-07 | P1 | NEW |

---

### 8.6 DPR Material → DBS

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-DPR-DBS-MAT-001 | After DPR with material rows, DBS PM Material cost card is non-zero | BR-08 | P1 | NEW |

---

### 8.7 DBS P&L calculations

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-DBS-PL-001 | DBS Contribution = Total Income − Total Expense (validated numerically after Recompute) | BR-09 | P1 | NEW |
| TC-I-DBS-PL-002 | DBS Contribution % = Contribution ÷ Total Income × 100 | BR-09 | P1 | NEW |
| TC-I-DBS-PL-003 | DBS Cumulative Expense increases each day a new DPR with costs is added | BR-11 | P2 | NEW |
| TC-I-DBS-PL-004 | DBS Week period sums all daily totals for 7 days correctly (Total Expense ≥ single day value) | BR-11 | P2 | NEW |
| TC-I-DBS-PL-005 | DBS Month period shows higher BOQ Value achieved than single-day period (when multiple DPRs exist) | BR-11 | P2 | NEW |

---

### 8.8 DPR → Activity detail (progress feedback)

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-DPR-ACT-001 | After adding DPR with work done, activity detail page shows non-zero cumulative output | BR-04, BR-05 | P1 | NEW |
| TC-I-DPR-ACT-002 | Activity list table reflects updated % complete after DPR is submitted | BR-10 | P1 | NEW |

---

### 8.9 Supervisor propagation (Activities → DBS → Capacity Util)

| TC ID | Title | Business Rule | Priority | Status |
|---|---|---|---|---|
| TC-I-SUP-001 | Supervisor assigned in Activities appears in DBS Supervisor tab pick list | BR-03 | P1 | NEW |
| TC-I-SUP-002 | DBS Supervisor tab "supervisor with activity" badge count matches number of supervisors with DPRs | BR-03 | P2 | NEW |
| TC-I-SUP-003 | Supervisor options in Capacity Utilisation filter match supervisors assigned in Activities | BR-03 | P2 | NEW |

---

## SECTION 9 — NEGATIVE / VALIDATION TESTS (CROSS-MODULE)

| TC ID | Title | Module(s) | Business Rule | Priority | Status |
|---|---|---|---|---|---|
| TC-N-INT-001 | Cannot create DPR for an **unlocked** activity — activity not available in picker | DPR, Activities | BR-04 | P1 | NEW |
| TC-N-INT-002 | DPR with Work Done = 0 does not increase DBS Total BOQ Value after Recompute | DPR, DBS | BR-05 | P1 | NEW |
| TC-N-INT-003 | DPR with no manpower rows → DBS Manpower cost remains zero | DPR, DBS | BR-06 | P1 | NEW |
| TC-N-INT-004 | DPR with no equipment rows → DBS Machinery cost remains zero | DPR, DBS | BR-07 | P1 | NEW |
| TC-N-INT-005 | DPR with no material rows → DBS Material cost remains zero | DPR, DBS | BR-08 | P1 | NEW |
| TC-N-INT-006 | Capacity Utilisation with no DPR records shows empty state for both manpower and equipment | CU, DPR | BR-06, BR-07 | P1 | AUTO (NH16) |
| TC-N-INT-007 | DBS on a date with no DPR shows zero for Total Income and Total Expense | DBS, DPR | BR-09 | P1 | NEW |
| TC-N-INT-008 | DBS % Achieved = 0% when no work done recorded in BOQ/DPR | DBS, BOQ, DPR | BR-10 | P2 | NEW |
| TC-N-INT-009 | Cannot add a BOQ item with BOQ Qty = 0 and BOQ Rate = 0 and expect non-zero amount | BOQ | BR-13 | P2 | NEW |
| TC-N-INT-010 | Searching BOQ with non-existent term shows 0 rows — Grand Total row not counted | BOQ | — | P2 | AUTO |
| TC-N-INT-011 | DPR dialog cannot be submitted without selecting an activity | DPR | BR-04 | P1 | NEW |
| TC-N-INT-012 | General Expenses Plan Amount = 0 when Rate = 0 regardless of Qty | GE | BR-14 | P2 | NEW |
| TC-N-INT-013 | DBS Supervisor tab: supervisor with no DPR for selected date shows "No supervisor activity" | DBS, DPR | BR-03 | P2 | NEW |
| TC-N-INT-014 | Capacity Utilisation date range with no DPR activity shows empty states, not error | CU, DPR | BR-06 | P1 | AUTO (NH16) |
| TC-N-INT-015 | Adding DPR manpower row with 0 hours does not contribute cost to DBS | DPR, DBS | BR-06 | P2 | NEW |

---

## SECTION 10 — END-TO-END WORKFLOW TESTS

> These span the full pipeline: WBS → Activities → BOQ → DPR → DBS → Capacity Util

| TC ID | Title | Priority | Status |
|---|---|---|---|
| TC-E2E-001 | **Happy Path:** Create WBS node → Create activity under it → Lock activity → Add DPR with work done → Verify DBS PM Total BOQ Value > 0 | P1 | NEW |
| TC-E2E-002 | **Manpower Pipeline:** Add DPR with 5 manpower rows → Recompute DBS → DBS Manpower cost > 0 AND Capacity Util shows manpower table | P1 | NEW |
| TC-E2E-003 | **Equipment Pipeline:** Add DPR with 2 equipment rows → Recompute DBS → DBS Machinery cost > 0 AND Capacity Util equipment table visible | P1 | NEW |
| TC-E2E-004 | **Financial Integrity:** Add DPR with work done, manpower, equipment, material → Verify DBS Contribution = Income − Expense | P1 | NEW |
| TC-E2E-005 | **Supervisor Trace:** Assign supervisor to activity → Verify same supervisor appears in DBS Supervisor tab pick list AND in DPR supervisor options | P1 | NEW |
| TC-E2E-006 | **BOQ Calculation Chain:** Add BOQ item (qty=10, rate=500) → Record DPR work done=5 → DBS shows Income = 2,500 and % Achieved = 50% | P1 | NEW |
| TC-E2E-007 | **Period Rollup:** Add DPRs for 3 consecutive days → DBS Week period shows higher Total Expense than single-day period | P2 | NEW |
| TC-E2E-008 | **Activity Progress:** Add DPR with work done → Activity detail shows updated cumulative output in Resource Demand section | P2 | NEW |

---

## SUMMARY TABLE

| Module / Category | Total TCs | Already Automated | New (to automate) |
|---|---|---|---|
| WBS Unit | 15 | 10 | 5 |
| WBS Negative | 3 | 0 | 3 |
| Activities Unit | 23 | 12 | 11 |
| Activities Negative | 4 | 1 | 3 |
| BOQ Unit | 15 | 15 | 0 |
| BOQ Negative | 1 | 1 | 0 |
| DPR Unit | 26 | 24 | 2 |
| General Expenses Unit | 16 | 16 | 0 |
| DBS Unit | 29 | 0 | 29 |
| DBS Negative | 3 | 0 | 3 |
| Capacity Util Unit | 38 | 38 | 0 |
| Integration — WBS→Activities | 3 | 0 | 3 |
| Integration — Activities→DPR | 5 | 0 | 5 |
| Integration — BOQ→DPR→DBS | 5 | 0 | 5 |
| Integration — DPR Manpower | 6 | 0 | 6 |
| Integration — DPR Equipment | 4 | 0 | 4 |
| Integration — DPR Material | 1 | 0 | 1 |
| Integration — DBS P&L | 5 | 0 | 5 |
| Integration — DPR→Activity | 2 | 0 | 2 |
| Integration — Supervisor | 3 | 0 | 3 |
| Negative / Cross-module | 15 | 3 | 12 |
| End-to-End Workflow | 8 | 0 | 8 |
| **TOTAL** | **239** | **120** | **119** |

---

## AUTOMATION PRIORITY ORDER (for new test cases)

### Phase 1 — Core Business Rules (implement first)
1. TC-U-DBS-001 → TC-U-DBS-028 (DBS unit suite)
2. TC-I-BOQ-DPR-DBS-001 → TC-I-BOQ-DPR-DBS-005 (income chain)
3. TC-I-DPR-DBS-MNP-001, TC-I-DPR-DBS-EQ-001, TC-I-DPR-DBS-MAT-001
4. TC-I-DBS-PL-001 → TC-I-DBS-PL-002 (contribution formula)
5. TC-N-INT-001, TC-N-INT-011 (lock gate enforcement)

### Phase 2 — Supervisor Propagation
1. TC-I-ACT-DPR-001, TC-I-ACT-DPR-002 (lock → DPR picker)
2. TC-I-SUP-001 → TC-I-SUP-003

### Phase 3 — Deployment Registers + Capacity Util Integration
1. TC-I-DPR-DBS-MNP-002, TC-I-DPR-DBS-EQ-002
2. TC-I-DPR-CU-MNP-001 → TC-I-DPR-CU-MNP-003
3. TC-I-DPR-CU-EQ-001

### Phase 4 — End-to-End Workflows
1. TC-E2E-001 → TC-E2E-008

---

## NOTES FOR AUTOMATION

1. **DBS tests need Recompute:** DBS financial values are computed on demand. Always call `clickRecomputeDate()` and wait for `networkidle` before asserting card values.
2. **Seeded data dependency:** Integration tests for exact numeric values (e.g., TC-I-BOQ-DPR-DBS-003, TC-E2E-006) must use known seeded BOQ items with fixed rates; avoid relying on user-entered data from earlier tests.
3. **Activity lock state:** Tests that require a locked activity should navigate directly to the seeded project's pre-locked activity by ID rather than locking one in the test (avoids state pollution).
4. **DBS period tests:** Week/Month rollup tests should target dates where multiple DPRs already exist in the seeded dataset to ensure non-trivial aggregation values.
5. **Capacity Util empty-state assertions:** Use `isVisible()` boolean methods (not `toBeVisible()`) when the element may or may not exist depending on data state — see `isManpowerEmptyStateVisible()` in the page object.
6. **Contribution formula tolerance:** When asserting Contribution = Income − Expense, use `toContain()` on the formatted string or parse and compare with ±1 tolerance for rounding.
7. **Negative lock tests:** Use `page.locator('option', { hasText: activityName })` to verify an unlocked activity is absent from the DPR activity picker select options.
