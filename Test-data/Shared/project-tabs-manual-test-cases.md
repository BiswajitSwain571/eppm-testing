# Project Tabs — Manual Test Cases
**Application:** Bipros EPPM — https://demo.unitysphere.site:4001  
**Project used:** KHASAB-2026 (Khasab Road Project 2026)  
**Credentials:** admin / admin123  
**Scope:** WBS · Activities · BOQ · General Expenses · DBS · DPR · Costs · Team · Capacity Utilisation

> **Automation notes**  
> - TC IDs follow `TC-{TAB}-{NNN}` — safe to use as Playwright `test.step` descriptions  
> - Each tab is a `test.describe` block  
> - Integration tests are in a dedicated section at the bottom and should run **after** all tab tests  
> - Priority: 🔴 High · 🟡 Medium · 🟢 Low

---

## 1. WBS (Work Breakdown Structure)

**URL:** `/projects/{id}?tab=wbs`  
**Views available:** Tree · List  
**Actions:** Add WBS Node · Apply Template · Generate with AI  
**List columns:** # · Work Package/Task · Contractor · Start · Dur · Progress · Budget · Activities · SPI · CPI · Days Behind · Float · Status

---

### TC-WBS-001 · Navigate to WBS tab 🔴
**Precondition:** Logged in, on project overview  
**Steps:**
1. Open any project
2. Click the **WBS** tab in the top tab bar

**Expected:**
- URL contains `?tab=wbs`
- Page heading shows "Work Breakdown Structure"
- Tree view is displayed by default

---

### TC-WBS-002 · Switch between Tree and List views 🔴
**Precondition:** On WBS tab  
**Steps:**
1. Click the **List** button
2. Verify columns appear
3. Click the **Tree** button

**Expected:**
- List view shows columns: #, Work Package/Task, Contractor, Start, Dur, Progress, Budget, Activities, SPI, CPI, Days Behind, Float, Status
- Tree view shows hierarchical nodes without columns
- URL updates: `?tab=wbs&view=list` → `?tab=wbs` (or `&view=tree`)

---

### TC-WBS-003 · Add a new WBS node 🔴
**Precondition:** On WBS tab  
**Steps:**
1. Click **Add WBS Node**
2. Fill in required fields (Code, Name)
3. Select parent node if applicable
4. Click Save/Create

**Expected:**
- New node appears in the WBS tree under the selected parent
- Node is visible in both Tree and List views
- Activities count defaults to 0

---

### TC-WBS-004 · Apply Template to WBS 🟡
**Precondition:** On WBS tab, no WBS defined yet (or on a fresh project)  
**Steps:**
1. Click **Apply Template**
2. Select a template from the list
3. Confirm application

**Expected:**
- WBS nodes are pre-populated from the chosen template
- Existing nodes are not overwritten (or user is warned before overwrite)

---

### TC-WBS-005 · Generate WBS with AI 🟡
**Precondition:** On WBS tab  
**Steps:**
1. Click **Generate with AI**
2. Provide project description or scope if prompted
3. Confirm generation

**Expected:**
- AI-generated WBS nodes are added to the tree
- Nodes include logical hierarchy (phases, work packages)

---

### TC-WBS-006 · Verify WBS metrics in List view 🔴
**Precondition:** Project with activities, BOQ and baselines set  
**Steps:**
1. Switch to List view
2. Inspect a WBS node row

**Expected:**
- **Progress** reflects % complete of linked activities
- **Budget** matches the sum of BOQ budgeted amounts for that node
- **Activities** shows count of activities under that node
- **SPI / CPI** are calculated (non-zero if baseline exists)
- **Status** reflects PLANNED / IN PROGRESS / DONE

---

### TC-WBS-007 · Edit an existing WBS node 🔴
**Precondition:** WBS with at least one node  
**Steps:**
1. Click a WBS node name (Tree) or the edit action (List)
2. Modify the Name or Code
3. Save

**Expected:**
- Updated node name/code is reflected immediately in both views
- Other fields (budget, activities) remain unchanged

---

### TC-WBS-008 · Delete a WBS node with no activities 🟡
**Precondition:** WBS node with zero linked activities  
**Steps:**
1. Select the node
2. Click Delete / Remove
3. Confirm the dialog

**Expected:**
- Node is removed from the tree
- Node does not appear in List view

---

### TC-WBS-009 · Delete a WBS node with linked activities — blocked 🟡
**Precondition:** WBS node with at least one activity  
**Steps:**
1. Attempt to delete the node

**Expected:**
- System shows a warning: cannot delete node with linked activities
- Node is NOT deleted

---

## 2. Activities

**URL:** `/projects/{id}/activities`  
**Sub-views:** All Activities · 4-Week Look-Ahead · 13-Week Look-Ahead  
**Display modes:** List · WBS Tree · Gantt · Network  
**Actions:** New Activity · Run Schedule · Assign Supervisor · Generate with AI  
**Columns (List):** Code · Name · Duration (days) · % Complete · Status · Float (days) · Planned Start · Planned Finish · ES · EF · LS · LF · Deps · Actions

---

### TC-ACT-001 · Navigate to Activities tab 🔴
**Precondition:** Logged in on project  
**Steps:**
1. Click the **Activities** tab

**Expected:**
- URL is `/projects/{id}/activities`
- Default view is **All Activities** in **List** mode
- Table shows columns: Code, Name, Duration, % Complete, Status, Float, Planned Start, Planned Finish, ES, EF, LS, LF, Deps, Actions

---

### TC-ACT-002 · Switch between All / 4-Week / 13-Week filters 🔴
**Precondition:** On Activities tab  
**Steps:**
1. Click **4-Week Look-Ahead**
2. Click **13-Week Look-Ahead**
3. Click **All Activities**

**Expected:**
- 4-Week filter shows only activities due within the next 4 weeks
- 13-Week filter shows activities due within next 13 weeks
- All Activities removes the date filter and shows everything

---

### TC-ACT-003 · Switch display modes — List / WBS Tree / Gantt / Network 🔴
**Precondition:** On Activities tab  
**Steps:**
1. Click **WBS Tree** — verify hierarchical layout
2. Click **Gantt** — verify Gantt chart with bars
3. Click **Network** — verify dependency network diagram
4. Click **List** — verify table is restored

**Expected:**
- Each mode renders without errors
- Data (activity names, dates) is consistent across modes

---

### TC-ACT-004 · Create a new activity 🔴
**Precondition:** On Activities tab, at least one WBS node exists  
**Steps:**
1. Click **New Activity**
2. Fill in: Code, Name, WBS Node, Duration, Planned Start
3. Save

**Expected:**
- Activity appears in the list with Status = PLANNED
- % Complete = 0
- Float is calculated (Run Schedule first if needed)

---

### TC-ACT-005 · Start an activity 🔴
**Precondition:** Activity with Status = PLANNED  
**Steps:**
1. Find a PLANNED activity row
2. Click the **Start** button

**Expected:**
- Activity status changes to IN PROGRESS
- % Complete remains editable
- Start button is no longer visible; Complete button becomes active

---

### TC-ACT-006 · Complete an activity 🔴
**Precondition:** Activity with Status = IN PROGRESS  
**Steps:**
1. Click the **Complete** button on an IN PROGRESS activity

**Expected:**
- Status changes to DONE
- % Complete = 100%
- Activity no longer shows Start/Complete action buttons

---

### TC-ACT-007 · Run Schedule 🔴
**Precondition:** Activities with dependencies defined  
**Steps:**
1. Click **Run Schedule**
2. Wait for calculation to complete

**Expected:**
- ES, EF, LS, LF values are recalculated
- Float values update for all activities
- Critical path activities show Float = 0

---

### TC-ACT-008 · Assign Supervisor to activities 🔴
**Precondition:** Team tab has at least one Supervisor role assigned  
**Steps:**
1. Click **Assign Supervisor**
2. Select a supervisor from the list
3. Assign to one or more activities

**Expected:**
- Supervisor is linked to the selected activities
- DPR Add form pre-fills the Supervisor field when creating a DPR for that activity

---

### TC-ACT-009 · Generate activities with AI 🟡
**Precondition:** WBS exists  
**Steps:**
1. Click **Generate with AI**
2. Provide project scope description
3. Confirm generation

**Expected:**
- AI-generated activities are added under appropriate WBS nodes
- Each activity has a Code, Name and estimated Duration

---

### TC-ACT-010 · View activity detail 🟡
**Precondition:** At least one activity exists  
**Steps:**
1. Click **View** link on an activity row

**Expected:**
- Opens activity detail page
- Shows all fields: Code, Name, WBS, Duration, Start, Finish, Resources, Dependencies, DPR entries

---

### TC-ACT-011 · View activities in Gantt mode 🟡
**Precondition:** Activities with planned start/finish dates  
**Steps:**
1. Switch to **Gantt** view

**Expected:**
- Activities render as bars on a timeline
- Dependency arrows are drawn between linked activities
- Critical path is visually distinguished

---

## 3. BOQ (Bill of Quantities)

**URL:** `/projects/{id}/boq`  
**Actions:** Add BOQ Item  
**Columns:** Item No. · Chapter · Description · Unit · Status · BOQ Qty (from client) · BOQ Rate (from client) · BOQ Amount · Budgeted Rate · Budgeted Amt · Qty Executed · Actual Rate · Actual Amount · % Complete · Cost Variance · Var %

---

### TC-BOQ-001 · Navigate to BOQ tab 🔴
**Steps:**
1. Click the **BOQ** tab

**Expected:**
- URL is `/projects/{id}/boq`
- Page heading: "Bill of Quantities"
- Table shows all 16 columns

---

### TC-BOQ-002 · Add a new BOQ item 🔴
**Steps:**
1. Click **Add BOQ Item**
2. Fill in: Item No., Chapter, Description, Unit, BOQ Qty, BOQ Rate
3. Save

**Expected:**
- New row appears in the table
- BOQ Amount auto-calculated = BOQ Qty × BOQ Rate
- Qty Executed = 0, Actual Amount = 0, % Complete = 0%
- Status = Active (or equivalent default)

---

### TC-BOQ-003 · Verify BOQ Amount auto-calculation 🔴
**Precondition:** BOQ item exists  
**Steps:**
1. Edit a BOQ item
2. Change BOQ Qty or BOQ Rate

**Expected:**
- BOQ Amount = BOQ Qty × BOQ Rate (auto-updated)
- Budgeted Amt = Budgeted Rate × BOQ Qty (auto-updated if Budgeted Rate is set)

---

### TC-BOQ-004 · Verify Qty Executed updates from DPR 🔴
**Precondition:** DPR entry linked to this BOQ item has been submitted  
**Steps:**
1. Open BOQ tab
2. Locate the BOQ item that has DPR entries

**Expected:**
- Qty Executed = sum of all DPR Workdone Quantities for this BOQ item
- Actual Amount = Qty Executed × Actual Rate
- % Complete = (Qty Executed / BOQ Qty) × 100

---

### TC-BOQ-005 · Verify Cost Variance calculation 🔴
**Precondition:** BOQ item with both Budgeted Amt and Actual Amount  
**Steps:**
1. View a BOQ item with executed quantities

**Expected:**
- Cost Variance = Budgeted Amt − Actual Amount
- Var % = (Cost Variance / Budgeted Amt) × 100
- Positive variance = under budget (green); Negative = over budget (red)

---

### TC-BOQ-006 · Sort BOQ table by column 🟡
**Steps:**
1. Click column header "BOQ Amount"
2. Click again to reverse sort

**Expected:**
- Table rows re-order by the selected column
- Sort indicator (arrow) toggles ascending/descending

---

### TC-BOQ-007 · BOQ summary totals row 🔴
**Steps:**
1. Scroll to bottom of BOQ table

**Expected:**
- Summary/totals row shows aggregate values:
  - Total BOQ Amount, Total Budgeted Amt, Total Actual Amount, Overall % Complete, Total Cost Variance

---

## 4. General Expenses

**URL:** `/projects/{id}/general-expenses`  
**Sections:** Plan items (20 seeded defaults) · Monthly actuals  
**Plan columns:** # · Description · Unit · Rate · Plan Qty · Plan Amount · Formula  
**Monthly actuals columns:** # · Description · Plan Amount · Achieved Qty · Achieved Amount · Notes

---

### TC-GE-001 · Navigate to General Expenses tab 🔴
**Steps:**
1. Click **General Expenses** tab

**Expected:**
- URL is `/projects/{id}/general-expenses`
- Page heading: "General Expenses"
- Two sections visible: "Plan items (20 seeded defaults)" and "Monthly actuals"

---

### TC-GE-002 · Verify plan items are pre-seeded 🔴
**Steps:**
1. On General Expenses tab, inspect the Plan items section

**Expected:**
- At least 20 default plan items are listed
- Each row has: #, Description, Unit, Rate, Plan Qty, Plan Amount, Formula

---

### TC-GE-003 · Verify Plan Amount formula calculation 🔴
**Precondition:** A plan item with a Formula defined  
**Steps:**
1. Inspect a plan item that has a non-empty Formula column

**Expected:**
- Plan Amount = evaluated result of the Formula expression
- Formula may reference project-level variables (duration, resources count, etc.)

---

### TC-GE-004 · Record monthly actual for a plan item 🔴
**Precondition:** Month has passed or actuals can be entered  
**Steps:**
1. In the Monthly actuals section, locate an item
2. Enter Achieved Qty and Notes
3. Save / click outside to commit

**Expected:**
- Achieved Amount = Achieved Qty × Rate (from plan)
- Row is saved and persists on page refresh

---

### TC-GE-005 · Verify Achieved Amount vs Plan Amount comparison 🟡
**Steps:**
1. Enter actual quantities for several items
2. Compare Achieved Amount with Plan Amount per row

**Expected:**
- Over-spend rows are highlighted differently from under-spend rows
- Totals at the bottom reflect aggregate plan vs achieved

---

### TC-GE-006 · Verify General Expenses contribute to Costs tab 🔴
**Precondition:** Actuals recorded on General Expenses  
**Steps:**
1. Note total Achieved Amount on General Expenses
2. Go to Costs tab → Total Actual

**Expected:**
- Total Actual on Costs tab includes the General Expenses achieved amounts

---

## 5. DBS (Daily Balance Sheet)

**URL:** `/projects/{id}/dbs?tab=supervisor&date={YYYY-MM-DD}&period=DAY`  
**Period filters:** Day · Week · Month  
**Role views (sub-tabs):** Supervisor · Engineer / Site Manager · Construction Manager · Project Manager

---

### TC-DBS-001 · Navigate to DBS tab 🔴
**Steps:**
1. Click **DBS** tab

**Expected:**
- URL is `/projects/{id}/dbs` with query params `tab=supervisor&date=...&period=DAY`
- Page heading: "Daily Balance Sheet"
- Default view: Supervisor · Day

---

### TC-DBS-002 · Switch period — Day / Week / Month 🔴
**Steps:**
1. Click **Week**
2. Click **Month**
3. Click **Day**

**Expected:**
- Day: shows one date column, DPR entries for that day
- Week: aggregates data across 7 days
- Month: aggregates data across the month
- URL updates `period=DAY/WEEK/MONTH` accordingly

---

### TC-DBS-003 · Switch date 🔴
**Steps:**
1. Navigate to a different date using the date picker or forward/back arrows
2. Select a date with known DPR activity

**Expected:**
- Page refreshes with data for the selected date
- "No supervisor activity on this date" shown when no DPR entries exist

---

### TC-DBS-004 · Switch role view — Supervisor → Engineer → Construction Manager → Project Manager 🔴
**Steps:**
1. Click **Engineer / Site Manager**
2. Click **Construction Manager**
3. Click **Project Manager**
4. Return to **Supervisor**

**Expected:**
- Each role view shows DPR summaries for team members with that role
- Aggregated quantities / progress change per role view

---

### TC-DBS-005 · Verify DBS data reflects submitted DPR entries 🔴
**Precondition:** At least one DPR entry submitted for today  
**Steps:**
1. Navigate to DBS for the date of the DPR entry
2. Select the Supervisor role view

**Expected:**
- The supervisor's DPR entry appears in the DBS
- Quantity, activity name and status (DRAFT/SUBMITTED) are correct

---

### TC-DBS-006 · DBS shows empty state for a date with no DPR 🟡
**Steps:**
1. Navigate to DBS for a date with no DPR entries

**Expected:**
- "No supervisor activity on this date" (or equivalent) message shown
- No table rows rendered

---

### TC-DBS-007 · DBS aggregates multiple DPR entries for the same date 🔴
**Precondition:** Multiple DPR entries exist for the same date by the same supervisor  
**Steps:**
1. Navigate to DBS for that date

**Expected:**
- All DPR entries are listed under the supervisor
- Total quantities are aggregated if applicable

---

## 6. DPR (Daily Progress Report)

**URL:** `/projects/{id}/dpr`  
**Actions:** Add DPR · Refresh  
**Add DPR form fields:** From · To · Supervisor · Activity name · Date · Shift · Contractor · Weather · Start time · End time · BOQ item · Chainage from · Chainage to · Side · Landmark · Workdone Quantity* · Unit · Remarks

---

### TC-DPR-001 · Navigate to DPR tab 🔴
**Steps:**
1. Click **DPR** tab

**Expected:**
- URL is `/projects/{id}/dpr`
- Page heading: "Daily Progress Report"
- List of existing DPR cards is visible
- **Add DPR** button is present

---

### TC-DPR-002 · Add a new DPR entry 🔴
**Precondition:** Project has activities and team members  
**Steps:**
1. Click **Add DPR**
2. Fill required fields:
   - Activity name (from activity list)
   - Date (today)
   - Supervisor (from project team)
   - Workdone Quantity
   - Unit
3. Fill optional: Shift, Contractor, Weather, Chainage, BOQ item, Remarks
4. Click Save/Submit

**Expected:**
- New DPR card appears in the list with status = DRAFT
- Supervisor name, date, quantity and unit are correctly shown
- Corresponding BOQ item's Qty Executed increases

---

### TC-DPR-003 · DPR form — Supervisor dropdown shows only project team members 🔴
**Steps:**
1. Open Add DPR form
2. Click the Supervisor dropdown

**Expected:**
- Only users assigned the Supervisor role on the Team tab appear
- Users not in the project team are not listed

---

### TC-DPR-004 · DPR form — Activity dropdown shows only project activities 🔴
**Steps:**
1. Open Add DPR form
2. Click the Activity name field

**Expected:**
- Only activities from this project are listed
- Activities from other projects are not shown

---

### TC-DPR-005 · DPR form — BOQ item dropdown shows only this project's BOQ 🔴
**Steps:**
1. Open Add DPR form
2. Click the BOQ item field

**Expected:**
- Only BOQ items from this project appear in the list

---

### TC-DPR-006 · DPR Workdone Quantity — required validation 🔴
**Steps:**
1. Open Add DPR form
2. Leave Workdone Quantity empty
3. Attempt to save

**Expected:**
- Validation error shown on the Workdone Quantity field (marked with *)
- Form is not submitted

---

### TC-DPR-007 · Refresh DPR list 🟡
**Steps:**
1. Click **Refresh** button

**Expected:**
- DPR list reloads with latest entries
- Any entries added by other users are now visible

---

### TC-DPR-008 · DPR date filter — From / To 🔴
**Steps:**
1. Set From and To date range
2. Apply the filter

**Expected:**
- Only DPR entries within the date range are displayed
- Entries outside the range are hidden

---

### TC-DPR-009 · Verify DPR status is DRAFT after creation 🔴
**Steps:**
1. Create a new DPR entry
2. Observe the status badge

**Expected:**
- New DPR has status DRAFT
- DRAFT badge is visible on the DPR card

---

### TC-DPR-010 · DPR entry updates BOQ Qty Executed 🔴
**Precondition:** BOQ item linked to DPR  
**Steps:**
1. Note Qty Executed for a BOQ item before adding DPR
2. Add a DPR with Workdone Quantity = X for that BOQ item
3. Go to BOQ tab

**Expected:**
- BOQ Qty Executed increases by X
- % Complete recalculates automatically

---

## 7. Costs

**URL:** `/projects/{id}?tab=costs`  
**KPI cards:** Budget at Completion (BAC) · Total Budget (Expenses) · Total Actual · Total Remaining · At Completion · Cost Variance (CV) · CPI  
**Charts:** Cash Flow S-Curve · Period Cost Breakdown  
**Table columns:** Period · Budget (INR) · Actual (INR) · Variance (INR) · Earned Value (INR) · Planned Value (INR)

---

### TC-CST-001 · Navigate to Costs tab 🔴
**Steps:**
1. Click **Costs** tab

**Expected:**
- URL contains `?tab=costs`
- KPI cards visible: BAC, Total Budget, Total Actual, Total Remaining, At Completion, CV, CPI
- Cash Flow S-Curve chart is rendered
- Period Cost Breakdown table is populated

---

### TC-CST-002 · Verify Budget at Completion (BAC) 🔴
**Precondition:** BOQ with Budgeted Amt set  
**Steps:**
1. Sum all Budgeted Amt values on BOQ tab + plan amounts on General Expenses
2. Compare with BAC card on Costs tab

**Expected:**
- BAC = Sum of BOQ Budgeted Amounts + Sum of General Expenses Plan Amounts

---

### TC-CST-003 · Verify Total Actual 🔴
**Precondition:** DPR entries and General Expenses actuals exist  
**Steps:**
1. Sum Actual Amounts on BOQ + Achieved Amounts on General Expenses
2. Compare with Total Actual card

**Expected:**
- Total Actual = BOQ Actual Amount total + General Expenses Achieved Amount total

---

### TC-CST-004 · Verify Cost Variance (CV) 🔴
**Steps:**
1. Note Earned Value and Total Actual from Costs tab

**Expected:**
- CV = Earned Value − Total Actual
- Positive CV = under budget; Negative CV = over budget

---

### TC-CST-005 · Verify CPI (Cost Performance Index) 🔴
**Steps:**
1. Note EV and Actual Cost from Costs tab

**Expected:**
- CPI = EV / Actual Cost
- CPI > 1 = under budget, CPI < 1 = over budget, CPI = 1 = on budget

---

### TC-CST-006 · Cash Flow S-Curve chart renders correctly 🔴
**Steps:**
1. On Costs tab, view the S-Curve chart

**Expected:**
- Chart shows planned cost curve and actual cost curve
- X-axis = time periods; Y-axis = cumulative cost (INR)
- Both curves are drawn and legend is present

---

### TC-CST-007 · Period Cost Breakdown table 🔴
**Steps:**
1. View the Period Cost Breakdown table

**Expected:**
- Each row = one period (month/week)
- Columns: Period, Budget, Actual, Variance, Earned Value, Planned Value
- Totals row at the bottom

---

### TC-CST-008 · Costs update when new DPR entry is added 🔴
**Precondition:** Existing costs visible  
**Steps:**
1. Note Total Actual on Costs tab
2. Add a new DPR entry with a Workdone Quantity
3. Return to Costs tab

**Expected:**
- Total Actual increases to reflect the new DPR-driven actual amount
- Variance and CPI recalculate

---

## 8. Team

**URL:** `/projects/{id}/team`  
**Actions:** Add team member · Remove  
**Role sections:** Project Manager · Construction Manager · Engineer · Supervisor  
**Columns per section:** Name · Reports to · Active from · Active to · Actions

---

### TC-TM-001 · Navigate to Team tab 🔴
**Steps:**
1. Click **Team** tab

**Expected:**
- URL is `/projects/{id}/team`
- Page heading: "Project Team"
- Four role sections shown: Project Manager, Construction Manager, Engineer, Supervisor

---

### TC-TM-002 · Verify role sections and columns 🔴
**Steps:**
1. On Team tab, inspect each section

**Expected:**
- Each section header matches the role name
- Each section table has columns: Name, Reports to, Active from, Active to, Actions

---

### TC-TM-003 · Add a team member 🔴
**Precondition:** At least one resource exists in the system  
**Steps:**
1. Click **Add team member**
2. Select a resource from the dropdown
3. Select a Role (Project Manager / Construction Manager / Engineer / Supervisor)
4. Set Active from / Active to dates
5. Save

**Expected:**
- New member appears in the correct role section table
- Name, Reports to, Active from/to are correctly shown

---

### TC-TM-004 · Remove a team member 🔴
**Precondition:** Team member exists  
**Steps:**
1. Click **Remove** on a team member row
2. Confirm the dialog if shown

**Expected:**
- Team member row is removed from the table
- DPR Supervisor dropdown no longer shows this person (if their role was Supervisor)

---

### TC-TM-005 · Verify supervisor appears in DPR form after being added to Team 🔴
**Precondition:** A user has just been added as Supervisor on Team tab  
**Steps:**
1. Go to DPR tab → Add DPR
2. Open Supervisor dropdown

**Expected:**
- The newly added supervisor appears in the dropdown

---

### TC-TM-006 · Verify supervisor appears in DBS after being added 🔴
**Precondition:** Supervisor added on Team tab  
**Steps:**
1. Go to DBS tab → Supervisor view

**Expected:**
- The new supervisor's name appears as a selectable view / filter

---

### TC-TM-007 · Active from / Active to date validation 🟡
**Steps:**
1. Try to add a team member with Active to < Active from

**Expected:**
- Validation error shown: "Active to must be after Active from"
- Form not submitted

---

### TC-TM-008 · Reports to hierarchy 🟡
**Steps:**
1. Add an Engineer with "Reports to" set to a Construction Manager
2. Add a Supervisor with "Reports to" set to an Engineer

**Expected:**
- Reports to field shows correct manager name
- Hierarchy is reflected in DBS role views

---

## 9. Capacity Utilisation

**URL:** `/projects/{id}/capacity-utilization`  
**Actions:** Export CSV · Compare  
**Filters:** From date · Group By (Resource Type / Specific Resource) · Norm Type · Resource type filter (All / Equipment / Manpower) · Supervisor  
**Metrics:** Work days / Compare · Efficiency %

---

### TC-CU-001 · Navigate to Capacity Utilisation tab 🔴
**Steps:**
1. Click **Capacity Util.** tab

**Expected:**
- URL is `/projects/{id}/capacity-utilization`
- Page heading: "Capacity Utilization"
- Filter bar visible: From, Group By, Norm Type, All/Equipment/Manpower, Supervisor

---

### TC-CU-002 · Filter by Resource Type — All / Equipment / Manpower 🔴
**Steps:**
1. Select **Equipment**
2. Select **Manpower**
3. Select **All**

**Expected:**
- Equipment: shows only equipment resources
- Manpower: shows only manpower resources
- All: shows both types together

---

### TC-CU-003 · Group by Resource Type vs Specific Resource 🔴
**Steps:**
1. Select **Group By = Resource Type**
2. Select **Group By = Specific Resource**

**Expected:**
- Resource Type: data grouped by type category (Manpower/Equipment)
- Specific Resource: each individual resource is listed separately

---

### TC-CU-004 · Change From date and verify data refresh 🔴
**Steps:**
1. Change the **From** date to the project start date
2. Change to a future date

**Expected:**
- Chart / data refreshes to reflect the new date range
- Empty state shown when the date range has no activity data

---

### TC-CU-005 · Filter by Supervisor 🔴
**Steps:**
1. Select a specific supervisor from the **Supervisor** dropdown

**Expected:**
- Data filters to show capacity utilization for that supervisor's activities only
- Selecting "All supervisors (project-wide)" restores unfiltered view

---

### TC-CU-006 · Export CSV 🟡
**Steps:**
1. Click **Export CSV**

**Expected:**
- CSV file is downloaded
- File contains all rows visible in the current filter state
- Columns match the on-screen data (Work days, Efficiency %, etc.)

---

### TC-CU-007 · Compare mode 🟡
**Steps:**
1. Click **Compare**
2. Select two periods or two resources to compare

**Expected:**
- Side-by-side or overlapping comparison is shown
- Efficiency % difference is highlighted

---

### TC-CU-008 · Efficiency % reflects DPR actuals 🔴
**Precondition:** DPR entries with Workdone Quantities submitted  
**Steps:**
1. Note Efficiency % for a resource before DPR entry
2. Add DPR entries for that resource
3. Return to Capacity Utilisation tab

**Expected:**
- Efficiency % updates to reflect new workdone quantities vs planned norm
- Work days increases if new days were recorded

---

### TC-CU-009 · Norm Type filter changes efficiency calculation 🟡
**Steps:**
1. Change **Norm Type** to a different norm
2. Observe the Efficiency % values

**Expected:**
- Efficiency % recalculates based on the selected norm
- Work days remain the same; only the benchmark changes

---

---

## 10. Integration Test Cases

> These tests verify that data flows correctly **between** tabs. Run them **after** all individual tab tests pass.

---

### TC-INT-001 · WBS ↔ Activities: Activity count on WBS node 🔴
**Steps:**
1. Note the Activities count for a WBS node on the WBS → List view
2. Go to Activities tab and count activities under that WBS node

**Expected:**
- Activities count on WBS List view = number of activities assigned to that WBS node on Activities tab

---

### TC-INT-002 · WBS ↔ BOQ: Budget on WBS node matches BOQ 🔴
**Steps:**
1. Note Budget value for a WBS node in WBS → List view
2. Go to BOQ tab and sum Budgeted Amt for items under that node

**Expected:**
- WBS Budget = sum of BOQ Budgeted Amounts for all items linked to that WBS node

---

### TC-INT-003 · WBS ↔ Costs: SPI / CPI derived from Costs data 🔴
**Precondition:** Baseline taken, DPR entries exist  
**Steps:**
1. Note SPI and CPI values for a WBS node in WBS → List view
2. On Costs tab, check EV, PV, and Actual for the corresponding period

**Expected:**
- SPI = EV / PV for that WBS node's scope
- CPI = EV / Actual Cost for that WBS node's scope

---

### TC-INT-004 · Activities ↔ DPR: DPR entry links to correct activity 🔴
**Steps:**
1. Create a DPR entry for Activity A with Workdone Qty = 50
2. Go to Activities tab → View detail of Activity A

**Expected:**
- DPR entry is listed on the activity detail page
- % Complete of the activity reflects the DPR submission

---

### TC-INT-005 · Activities ↔ Capacity Utilisation: Resource assignment drives utilization 🔴
**Steps:**
1. Assign resources to activities via the activity detail page
2. Go to Capacity Utilisation tab, filter by those resources

**Expected:**
- Resources appear in the Capacity Utilisation view with planned work days matching the activity duration
- Efficiency % is calculable once DPR actuals are added

---

### TC-INT-006 · DPR ↔ BOQ: Workdone Qty accumulates on BOQ 🔴
**Steps:**
1. Note BOQ item's Qty Executed = Q before adding DPR
2. Create DPR with BOQ item = that item, Workdone Qty = 25
3. Refresh BOQ tab

**Expected:**
- BOQ Qty Executed = Q + 25
- BOQ % Complete recalculates: ((Q+25) / BOQ Qty) × 100

---

### TC-INT-007 · DPR ↔ Costs: Actual Cost increases after DPR submission 🔴
**Steps:**
1. Note Total Actual on Costs tab = C
2. Submit a DPR with Workdone Qty = X for a BOQ item with Actual Rate = R
3. Refresh Costs tab

**Expected:**
- Total Actual increases by approximately X × R
- CPI and CV recalculate accordingly

---

### TC-INT-008 · DPR ↔ DBS: DPR entry visible in DBS for the same date 🔴
**Steps:**
1. Create a DPR entry for Supervisor S on date D
2. Navigate to DBS → Supervisor view → Date D

**Expected:**
- Supervisor S's DPR entry is visible in DBS
- Activity name, quantity and status (DRAFT) match the DPR entry

---

### TC-INT-009 · Team ↔ DPR: Supervisor removed from Team disappears from DPR form 🔴
**Steps:**
1. Remove a Supervisor from the Team tab
2. Open DPR → Add DPR → Supervisor dropdown

**Expected:**
- The removed supervisor no longer appears in the dropdown

---

### TC-INT-010 · Team ↔ DBS: New supervisor added to Team appears in DBS role view 🔴
**Steps:**
1. Add a new user as Supervisor on the Team tab
2. Go to DBS → Supervisor view

**Expected:**
- The new supervisor appears in the DBS supervisor list
- On dates where they have submitted DPR entries, their data is shown

---

### TC-INT-011 · General Expenses ↔ Costs: Expense actuals flow into Total Actual 🔴
**Steps:**
1. Record an Achieved Amount of 5,000 INR on General Expenses
2. Note Total Actual on Costs tab before and after

**Expected:**
- Total Actual on Costs tab increases by the recorded amount (5,000 INR)

---

### TC-INT-012 · BOQ ↔ Costs: BOQ Actual Amount contributes to Period Cost Breakdown 🔴
**Steps:**
1. Note Actual Amount for a BOQ item for a specific period
2. Go to Costs tab → Period Cost Breakdown

**Expected:**
- The period row's Actual (INR) includes the BOQ item's actual amount for that period

---

### TC-INT-013 · Activities ↔ WBS → DBS: Activity progress visible across all three tabs 🔴
**Steps:**
1. Mark an activity as 50% complete via DPR
2. Check: (a) WBS node Progress column, (b) DBS for that date

**Expected:**
- WBS Progress = 50% for that node (or averaged with other activities)
- DBS shows the DPR entry that drove the progress update

---

### TC-INT-014 · Capacity Utilisation ↔ DPR: Efficiency updates after DPR actuals 🔴
**Steps:**
1. Note Efficiency % for Resource R before DPR
2. Submit a DPR for Resource R with significant Workdone Qty
3. Refresh Capacity Utilisation, filter for Resource R

**Expected:**
- Efficiency % changes to reflect actual vs planned ratio
- Work days (actual) increases if the DPR was for a new working day

---

### TC-INT-015 · Full end-to-end flow: WBS → Activity → DPR → BOQ → Costs 🔴
**Steps:**
1. Create a WBS node
2. Create an Activity under that node
3. Add the Activity to BOQ with Budgeted Rate and Qty
4. Add a DPR entry for the Activity with Workdone Qty = 50% of BOQ Qty
5. Check each tab:
   - WBS: Progress ≈ 50%, Budget populated
   - BOQ: Qty Executed updated, % Complete ≈ 50%
   - DPR: Entry visible with DRAFT status
   - DBS: Entry visible for the DPR date
   - Costs: Total Actual increased, EV updated

**Expected:**
- Data is consistent across all five tabs
- No orphaned or stale values remain after all steps complete

---

*Document generated: 2026-06-01 | Source: live UI inspection of KHASAB-2026 project*