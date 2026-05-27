# Ask AI — Manual Test Questions

**How to use:**
1. Log in to the application
2. Navigate to the page listed below
3. Click the **Ask AI** button
4. In the empty state, verify the suggestion chips match the list under **Suggestions**
5. Type each **Question** and check that the AI response is relevant and sensible

---

## Global (Any Page)

*Open Ask AI from any authenticated page and ask these portfolio-level questions.*

**Suggestions to verify:**
- What is the overall portfolio health?
- Which projects are over budget?
- What are the top risks across all projects?
- Which projects are behind schedule?
- Give me an executive programme summary

**Questions:**
1. What is the overall portfolio health status?
2. Which projects are over budget across the portfolio?
3. What are the top 3 risks across all active projects?
4. Which projects are currently behind schedule?
5. Give me an executive summary of the programme

---

## PLAN Module

### Plan — Home  `URL: /`

**Suggestions to verify:**
- What should I focus on today?
- Show me recent project activity
- What is the programme dashboard status?
- Which items need my immediate attention?

**Questions:**
1. What should I focus on today from a programme perspective?
2. What recent changes have been made across my projects?
3. Summarize the key metrics visible on the programme dashboard

---

### Plan — Portfolios  `URL: /portfolios`

**Suggestions to verify:**
- Which portfolio has the best performance?
- Compare budget across all portfolios
- Which portfolios have at-risk projects?
- Show portfolio health by status

**Questions:**
1. Which portfolio is performing best based on schedule and cost?
2. What is the total budget committed across all portfolios?
3. Which portfolios contain projects currently at risk?

---

### Plan — Projects  `URL: /projects`

**Suggestions to verify:**
- Which projects are on track?
- Show projects by priority
- List projects nearing completion
- Which projects are most delayed?
- How many ACTIVE projects exist?

**Questions:**
1. How many projects are currently ACTIVE in the portfolio?
2. Which projects have high priority and are behind schedule?
3. List projects that are nearing their planned completion date

---

### Plan — EPS  `URL: /eps`

**Suggestions to verify:**
- Explain the EPS hierarchy
- Which EPS node has the most projects?
- Show project distribution across EPS nodes
- What is the EPS structure?

**Questions:**
1. Explain the enterprise project structure hierarchy
2. Which EPS nodes have the most active projects?
3. How are projects distributed across the top-level EPS nodes?

---

### Plan — Dashboards  `URL: /dashboards`

**Suggestions to verify:**
- Show programme KPI summary
- What does the RAG status mix show?
- Explain the schedule pressure lens
- Which KPI cards show critical alerts?

**Questions:**
1. What does the programme dashboard show for schedule performance?
2. Explain the RAG mix shown across all projects in the dashboards
3. Which KPI metrics are currently showing critical or warning status?

---

## Project Tabs  *(Open the last project — Test Project8 / Proj-008)*

### Project — Overview

**Suggestions to verify:**
- What is the current status of this project?
- Is this project on track?
- Show the project health score
- What is the project's data date?

**Questions:**
1. What is the current status and priority of this project?
2. Is this project on track based on its health score?
3. When is this project's planned finish date?

---

### Project — WBS

**Suggestions to verify:**
- Show the WBS structure for this project
- Which WBS elements are incomplete?
- What is the progress of each WBS level?
- Are there WBS elements without activities?

**Questions:**
1. Describe the work breakdown structure for this project
2. Which WBS elements have the most incomplete activities?
3. Are there any WBS elements with no assigned resources?

---

### Project — Activities

**Suggestions to verify:**
- How many activities are behind schedule?
- What are the critical path activities?
- Show overdue activities
- Which activities have no assigned resources?

**Questions:**
1. How many activities are currently behind schedule?
2. What are the critical path activities for this project?
3. Which activities are overdue and still have no completion recorded?

---

### Project — Resources

**Suggestions to verify:**
- Which resources are over-allocated?
- Show resource utilization summary
- Are there underutilized resources?
- Which activities lack resource assignments?

**Questions:**
1. Which resources are over-allocated on this project?
2. What is the current resource utilization rate on this project?
3. Which project activities have no assigned resources?

---

### Project — Gantt

**Suggestions to verify:**
- What tasks are on the critical path?
- Show activities due this month
- Which activities have float time?
- Are there any scheduling conflicts?

**Questions:**
1. Which tasks in the Gantt are on the critical path?
2. Show me activities scheduled to complete this month
3. Are there any scheduling conflicts or overlaps in the Gantt?

---

### Project — Network

**Suggestions to verify:**
- Show the critical path through the network
- Which activities have the most dependencies?
- Identify bottleneck activities
- What is the longest path in the network?

**Questions:**
1. What is the critical path shown in the network diagram?
2. Which activities have the most predecessor dependencies?
3. Which activities could cause schedule delays if they slip?

---

### Project — Baselines

**Suggestions to verify:**
- How does current plan compare to baseline?
- What is the schedule variance from baseline?
- Which activities deviated most from baseline?
- What changed since the last approved baseline?

**Questions:**
1. How does the current schedule compare to the approved baseline?
2. What is the cost variance between the current plan and the baseline?
3. Which activities have deviated the most from the baseline?

---

## EXECUTE Module

### Execute — Calendars  `URL: /admin/calendars`

**Suggestions to verify:**
- Which calendar is used most across projects?
- Show global vs. project-specific calendars
- Are there any calendar conflicts?
- What are the configured working hours?

**Questions:**
1. Which calendar is assigned to the most projects?
2. What are the configured working hours per day across calendars?
3. Are there any project-specific calendar exceptions configured?

---

## CONTROL Module

### Control — Reports  `URL: /reports`

**Suggestions to verify:**
- What report types are available?
- Generate a project performance report
- Show the monthly progress summary
- What is included in executive reports?

**Questions:**
1. What types of project reports are available in this module?
2. How do I generate a standard monthly progress report?
3. What data is included in the executive project report?

---

### Control — OBS  `URL: /obs`

**Suggestions to verify:**
- Show the organizational hierarchy
- Which departments have the most projects?
- What is the OBS structure?
- How does OBS relate to project assignments?

**Questions:**
1. Describe the organizational breakdown structure configured here
2. Which department or organizational unit has the most active projects?
3. How does the OBS relate to project team assignments?

---

### Control — Analytics  `URL: /analytics`

**Suggestions to verify:**
- What is the cost overrun risk?
- Which projects are delayed?
- Show schedule summary
- What are the top risks?
- How are resources allocated?

**Questions:**
1. What is the current cost overrun risk across the portfolio?
2. Which projects show the worst schedule performance index?
3. Provide a risk summary for all active projects

---

## HSE & PERMITS Module

### HSE — Permits  `URL: /permits`

**Suggestions to verify:**
- How many permits are active today?
- Are there any expired permits?
- Which permits are pending approval?
- Show worker safety status

**Questions:**
1. How many work permits are currently active on site?
2. Are there any permits that have expired or are nearing expiry?
3. Which permits are currently pending approval?

---

### HSE — Workflow Reference  `URL: /permits/workflow`

**Suggestions to verify:**
- What are the workflow stages for permits?
- Which workflows are currently active?
- Show the permit approval process steps
- How many steps are in a standard workflow?

**Questions:**
1. What are the stages in the permit approval workflow?
2. Which permit workflow is most commonly used on site?
3. How many approval steps are in the standard permit workflow?

---

## RESOURCES Module

### Resources — Resource Types  `URL: /admin/resource-types`

**Suggestions to verify:**
- What resource types are configured?
- Which types are system-defined vs. custom?
- How many active resource types exist?
- Show resource types by category

**Questions:**
1. What resource types are currently configured in the system?
2. Which resource types are system-defined versus custom-created?
3. How many active resource types are available for project assignment?

---

### Resources — Resource Roles  `URL: /admin/resource-roles`

**Suggestions to verify:**
- What roles are available for manpower?
- Show roles by type
- Which resource role is most commonly assigned?
- Show equipment vs. manpower roles

**Questions:**
1. What resource roles are defined for manpower resources?
2. Which resource roles have productivity units configured?
3. How are resource roles categorized by type — manpower, equipment, material?

---

### Resources — Resources  `URL: /resources`

**Suggestions to verify:**
- Which resources are over-allocated?
- What is the overall resource utilization?
- Which resources have availability for new work?
- List resources by type

**Questions:**
1. Which resources are currently over-allocated across all projects?
2. What is the overall resource pool utilization percentage?
3. Which resources have availability for new project assignments?

---

### Resources — Labour Master  `URL: /labour-master`

**Suggestions to verify:**
- Show all available labour resources
- Which labour skills are most in demand?
- How many labour resources are active?
- Show labour resources by category

**Questions:**
1. How many active labour resources are in the master list?
2. Which labour skill categories have the highest project demand?
3. Show labour resources grouped by employment type

---

## MASTER DATA Module

### Master Data — Categories  `URL: /admin/manpower-categories`

**Questions:**
1. What manpower categories are currently configured in the system?
2. Which manpower categories are most frequently assigned to projects?
3. Are there any inactive manpower categories that should be reviewed?

---

### Master Data — Employment Types  `URL: /admin/employment-types`

**Questions:**
1. What employment types are defined in the master data?
2. Which employment type is most commonly assigned to resources?
3. Are there any employment types that are no longer active?

---

### Master Data — Skills  `URL: /admin/skills`

**Questions:**
1. What skills are currently configured in the master data?
2. Which skills are most frequently required across all projects?
3. Are there any configured skills with no resources assigned?

---

### Master Data — Skill Levels  `URL: /admin/skill-levels`

**Questions:**
1. What skill levels are defined in the system?
2. How is the skill level hierarchy structured from entry to expert?
3. Which skill level has the most resources assigned to it?

---

### Master Data — Risk Library  `URL: /admin/risk-library`

**Questions:**
1. What risks are available in the risk library?
2. Which risk categories have the most entries in the library?
3. Which library risks are most frequently applied to active projects?

---

### Master Data — Risk Categories  `URL: /admin/risk-categories`

**Questions:**
1. What risk categories are configured in the system?
2. How are project risks organized by these categories?
3. Which risk category has the highest frequency of occurrence in projects?

---

### Master Data — Work Activities  `URL: /admin/work-activities`

**Questions:**
1. What work activities are defined in the master data?
2. Which work activities are most commonly assigned to project WBS elements?
3. Show work activities grouped by their discipline

---

### Master Data — Productivity Norms  `URL: /admin/productivity-norms`

**Questions:**
1. What are the configured productivity norms for manpower activities?
2. How do current project outputs compare to the configured productivity norms?
3. Which activities show the highest gang output per day in the norms?

---

### Master Data — Project Categories  `URL: /admin/project-categories`

**Questions:**
1. What project categories are configured in the system?
2. Which project category contains the most active projects?
3. How do project categories relate to the EPS structure?

---

### Master Data — Formulas  `URL: /admin/formulas`

**Suggestions to verify:**
- What is the CPI formula?
- Show all EVM formulas
- Which formulas are used for cost calculation?
- What formula calculates the EAC?
- Show custom formula overrides

**Questions:**
1. What formula is used to calculate the Cost Performance Index (CPI)?
2. Show all EVM-related formulas configured in the system
3. What formula calculates the Estimate at Completion (EAC)?

---

---

## FORMULA DEEP-DIVE — Calculation & Category Questions

*Navigate to Master Data → Formulas (`/admin/formulas`) and use Ask AI on that page for all questions below.*

---

### EVM Category Formulas

**Questions:**
1. Show the expression used for Schedule Variance (SV) — what does `$EV - $PV` mean and when is SV negative?
2. If EV = 800,000 and AC = 1,000,000, what does the CPI formula `IF($AC = 0, 0, $EV / $AC)` evaluate to, and is the project over or under budget?
3. What is the formula for Schedule Performance Index (SPI) and how is it different from CPI?
4. What formula calculates Estimate at Completion (EAC) and what variables does it depend on?
5. Explain the Estimate to Complete (ETC) formula — how is it derived from EAC and AC?
6. What is the TCPI formula and what does a TCPI > 1.0 indicate for project health?
7. If a project has BAC = 5,000,000, EV = 2,000,000, and AC = 2,500,000 — walk through every EVM formula and give the computed values
8. Which EVM formulas use `$PV` as a variable and which use only `$EV` and `$AC`?
9. What is the Variance at Completion (VAC) formula and when does it show a negative result?
10. Show me all EVM-category formulas that return a PERCENTAGE output type

---

### COST Category Formulas

**Questions:**
1. Which cost formulas are configured under the COST category and what are their expressions?
2. How is Cost Variance calculated and which table column does it populate in the project costs view?
3. What formula computes the Budgeted Cost of Work Performed (BCWP) and how does it differ from Planned Value?
4. Is there a formula that calculates cost overrun as a percentage? Show its expression and output type
5. How does the system compute the Variance column in the Unit Rate Master table — is it `Budgeted Rate - Actual Rate` or `Actual Rate - Budgeted Rate`?
6. Which COST formulas have project-level overrides configured, and what are those override expressions?

---

### SCHEDULING Category Formulas

**Questions:**
1. List all SCHEDULING-category formulas and their expressions
2. What formula calculates Total Float and how does it relate to the critical path?
3. How is Free Float different from Total Float — are both formulas configured in the system?
4. Which scheduling formula is used to flag activities as critical — what threshold triggers the critical path flag?
5. What formula computes the percent complete for an activity based on remaining duration vs. original duration?
6. Show me any scheduling formulas that use a BOOLEAN output type

---

### RESOURCE Category Formulas

**Questions:**
1. What formulas are configured under the RESOURCE category?
2. How is resource utilization percentage calculated — show the expression and the variables used
3. Which formula determines if a resource is over-allocated on a given day?
4. What does the Gang Output/Day column in Productivity Norms represent and what formula drives it — is it `Crew Size × Output/Man/Day`?
5. How is the Max Units/Day figure in the Resources table calculated — is it derived from the calendar or the resource role?
6. Does the system have a formula to calculate the cost of a resource assignment — show how `Units × Rate` is expressed?

---

### BASELINE Category Formulas

**Questions:**
1. Which BASELINE-category formulas are configured and what do they compare?
2. What formula computes the Baseline Cost Variance — how does it compare original baseline to current plan?
3. How is the Baseline Schedule Variance expressed — does it use `$EV - $PV_baseline` or a different approach?
4. If a project has deviated 15% from its approved baseline, which baseline formula would surface that deviation?

---

### PREDICTION Category Formulas

**Questions:**
1. What PREDICTION-category formulas exist in the system?
2. Which formula predicts the final cost at completion — how is it different from EAC?
3. Is there a formula that forecasts project delay in days based on current SPI?
4. Show any prediction formula that returns a CURRENCY output type and explain what it represents

---

### BOQ Category Formulas

**Questions:**
1. List all BOQ (Bill of Quantities) category formulas and their expressions
2. What formula calculates BOQ quantity variance between planned and actual quantities?
3. How is the BOQ line-item value derived — is it `Unit Rate × Quantity` or does the formula account for wastage factors?
4. Which column in the project BOQ table is formula-driven and how is it computed?

---

### COST vs EVM — Comparative Formula Questions

**Questions:**
1. What is the difference between Cost Variance (CV) from the COST category and the EVM Schedule Variance (SV) — which formula would you use to check if the project is behind schedule vs. over budget?
2. Both CPI and SPI are performance indexes — if CPI = 0.85 and SPI = 1.10, what does that mean in plain English for the project?
3. Which formula should a project manager check first to decide whether to escalate a cost concern to the programme level?
4. If I want to test the EVM_SV formula with EV = 600,000 and PV = 750,000, what result should the test panel evaluate to?
5. Can a project have CPI > 1 and still be at risk — explain which other formula would reveal that risk

---

### Formula Overrides

**Questions:**
1. Which formulas in the system currently have project-level overrides configured?
2. For a project that uses a modified CPI formula, how does the override expression differ from the system default `IF($AC = 0, 0, $EV / $AC)`?
3. What is the process for adding an override — what fields are required (Project, Override Expression, Reason)?
4. If a formula override is active for Project A, does it affect the calculation shown in the programme dashboard for all projects?
5. Show me formulas that have the most overrides across projects — which formula is most frequently customized?

---

---

## SUPERVISOR PERFORMANCE & COMPLIANCE — OBS Questions

*Navigate to Control → OBS (`/obs`) and use Ask AI for the supervisor-related questions below. Also query from Analytics (`/analytics`) for cross-project comparisons.*

---

### Which Supervisor Works As Per Guideline

**Questions (ask from Analytics or OBS page):**
1. Which supervisors under the SITE-OPS node are meeting the standard output per man-day as defined in the Productivity Norms?
2. Compare each supervisor's team output to the configured gang output/day benchmark — who is achieving 100% or above?
3. Which supervisors have all their assigned activities progressing within the planned float tolerance?
4. Show supervisors whose crew completion rate matches or exceeds the baseline plan for the current period
5. Which supervisor's work packages have zero overdue activities — list them in order of schedule compliance
6. Are there any supervisors in Site Operations (SITE-OPS) whose daily progress reports consistently match the planned daily output?
7. Which supervisor has the highest percentage of activities completed on or before the baseline finish date?
8. Compare supervisor-wise gang productivity to the Productivity Norms master — who is underperforming and who is on track?

---

### Which Supervisor Performance Is Good

**Questions:**
1. Rank all supervisors under SITE-OPS by their team's Schedule Performance Index (SPI) — who has the best SPI?
2. Which supervisor's crew is achieving the highest output per man-day compared to the norm configured in Productivity Norms?
3. Show the cost performance for each supervisor's work scope — who has a CPI closest to 1.0 or above?
4. Which supervisor has the lowest number of overdue tasks relative to their total assigned activities?
5. Compare supervisor-wise daily output for the last 30 days — who consistently meets or exceeds the planned daily target?
6. Which supervisor has the best quality record in terms of zero rework or zero non-conformances in daily outputs?
7. Who is the top-performing supervisor based on combined schedule adherence, cost performance, and gang productivity?
8. Show me which supervisor's WBS packages are all in GREEN health status

---

---

## LABOUR HOURS & OVERTIME — Resource Questions

*Navigate to Resources → Labour Master (`/labour-master`), Execute → Resources (`/resources`), or Plan → Project → Capacity Utilization. Use Ask AI for these queries.*

---

### Who Are Labour Worked More Time

**Questions:**
1. Which labour resources have logged the highest total man-days across all active projects this month?
2. Show me the top 10 workers by total hours worked in the current reporting period
3. Which manpower category (Skilled, Semi-Skilled, Unskilled) has the most cumulative man-days recorded in daily outputs?
4. Which labour resources are assigned to more than one active project simultaneously — list them and their total allocated units?
5. Compare planned man-days vs. actual man-days for each labour resource — who has worked significantly more than planned?
6. Which site engineer or foreman has the most resource-assignment hours logged across all WBS activities?
7. Show labour resources whose actual utilization exceeds 90% of their Max Units/Day over the last 4 weeks

---

### Is There Anyone Doing OT (Overtime)

**Questions:**
1. Which labour resources are currently allocated beyond 100% of their standard calendar working hours — flag them as potential overtime cases?
2. Show me resources whose daily assigned units exceed the Max Units/Day configured on their resource record
3. Are there any activities in the project schedule where resource assignments exceed the standard 8-hour working day?
4. Which resources appear in the capacity utilization view with utilization above 100% — list them and the projects causing the over-allocation?
5. Is any worker in the Labour Master currently assigned to shifts that exceed the calendar's configured Hours/Day?
6. Show resources where the total assigned units in a week exceed 5 × Max Units/Day (i.e., more than a standard 5-day working week)
7. Which labour category has the highest frequency of over-allocation events in the current month?
8. Compare resource calendar working hours against actual daily progress entries — are there DPR records submitted for non-working days indicating overtime work?
9. Are there any resource assignments with a Duration Type set to "Fixed Units" where the units entered exceed the calendar daily limit?
10. Which projects are driving the most overtime risk based on late-running activities with resources still fully allocated?

---

---

## TABLE COLUMN CALCULATIONS — How Columns Are Computed

*Use Ask AI on the respective pages to understand how each column value is derived.*

---

### Unit Rate Master — Variance Column (`/admin/unit-rate-master`)

**Questions:**
1. How is the Variance column in the Unit Rate Master calculated — is it `Budgeted Rate - Actual Rate` or `Actual Rate - Budgeted Rate`?
2. A Manpower resource has Budgeted Rate = ₹850/day and Actual Rate = ₹920/day — what does the Variance column show and is it positive or negative?
3. Which unit rate categories (Manpower, Equipment, Material, Sub-Contract) currently show the largest negative variance?
4. Is the Variance column in Unit Rate Master the same formula as Cost Variance in the EVM section — explain the difference?

---

### Productivity Norms — Gang Output/Day Column (`/admin/productivity-norms`)

**Questions:**
1. How is the Gang Output/Day column calculated — is the formula `Crew Size × Output/Man/Day`?
2. If an activity has Output/Man/Day = 12 m³ and Crew Size = 6 workers, what should the Gang Output/Day column show?
3. Which activity in Productivity Norms has the highest Gang Output/Day, and what crew size achieves that?
4. If the actual gang output recorded in DPR is lower than the Productivity Norm's Gang Output/Day, how is that gap surfaced in the system?

---

### EVM Tab — Basic Values, Performance Metrics, Completion Metrics

**Questions:**
1. In the EVM tab under Basic Values, explain what each field represents: Planned Value (PV), Earned Value (EV), Actual Cost (AC), and Budget at Completion (BAC)
2. In the Performance Metrics section, how is CPI computed from the Basic Values — walk through the formula step by step
3. How is SPI calculated in Performance Metrics and what does an SPI of 0.75 indicate?
4. In the Completion Metrics section, how is EAC derived — which formula variant does the system use by default?
5. What is the formula for TCPI in the Completion Metrics section and when does the system flag it as a concern?
6. If a project shows EV = 1,200,000 and BAC = 4,000,000, what does the Completion Metrics section show for percent complete?

---

### Project Costs — Cost Variance & CPI Cards (`/projects/:id?tab=costs`)

**Questions:**
1. How is the Cost Variance badge calculated in the project costs view — which formula drives that number?
2. The Cost Performance Index card shows CPI = 0.92 — explain how this is computed from Total Budget and Total Actual values visible on the same screen
3. What does the Cost Variance Breakdown card show — is it split by WBS level, cost account, or resource type?
4. If Total Budget = ₹10,000,000 and Total Actual = ₹9,200,000 with EV = ₹8,500,000, what is the CPI and what does the AI Insights panel say about project health?

---

### Period Performance Table — How Columns Are Computed (`/projects/:id?tab=period-performance`)

**Questions:**
1. In the Period Performance table, how is the Planned Value (PV) for a period computed — is it based on activity dates or a S-curve spread?
2. How is the Earned Value (EV) for a completed period calculated — does it use physical percent complete or weighted milestones?
3. What does the Cumulative CPI column in period performance represent — is it recalculated fresh each period or rolling?
4. If period 3 shows EV = 500,000 and AC = 600,000, what appears in the Period CPI column for that row?

---

### Capacity Utilization Table — Utilization % Column (`/projects/:id?tab=capacity`)

**Questions:**
1. How is the Utilization % column calculated in the capacity utilization view — is it `Assigned Units / Max Units × 100`?
2. Which resources in the capacity utilization table are showing utilization above 100%?
3. If a resource has Max Units/Day = 8 hours and is assigned 10 hours, what utilization percentage does the table show?
4. How does the capacity utilization table account for non-working days from the resource's assigned calendar?

---

*Total new questions added: ~105 realistic calculation, supervisor, labour, and column-explanation questions*

## ADMIN Module

### Admin — Users  `URL: /admin/users`

**Suggestions to verify:**
- How many active users are there?
- Which users have admin access?
- Show recently added users
- Are there any inactive accounts?

**Questions:**
1. How many users are currently active in the system?
2. Which users have administrator-level access privileges?
3. Are there any inactive user accounts that should be reviewed?

---

### Admin — Profiles  `URL: /admin/profiles`

**Questions:**
1. What user profiles are currently configured in the system?
2. Which profile has the highest number of assigned users?
3. What permissions are associated with each user profile?

---

### Admin — Organisations  `URL: /admin/organisations`

**Questions:**
1. How many contractor organisations are currently active?
2. Which organisations are most frequently engaged in active projects?
3. Are there any organisations with suspended status?

---

### Admin — User Access  `URL: /admin/user-access`

**Questions:**
1. Which users have access to all active projects in the system?
2. Are there any users with elevated permissions that need a review?
3. Show the user access matrix for the current organisation

---

### Admin — Risk Scoring Matrix  `URL: /admin/risk-scoring-matrix`

**Questions:**
1. How is the risk severity scoring matrix configured?
2. What likelihood and impact scores define a critical-level risk?
3. How does the current scoring matrix compare to standard risk frameworks?

---

### Admin — WBS Templates  `URL: /admin/wbs-templates`

**Questions:**
1. What WBS templates are currently available in the system?
2. Which WBS template is most commonly applied when creating new projects?
3. Which WBS templates are categorized under the construction asset class?

---

### Admin — Unit Rate Master  `URL: /admin/unit-rate-master`

**Questions:**
1. What are the current budgeted rates for manpower categories?
2. Which unit rate categories show the highest variance from actuals?
3. Show the equipment rate schedule and compare to budgeted values

---

### Admin — Cost Accounts  `URL: /admin/cost-accounts`

**Questions:**
1. What cost accounts are configured in the system?
2. How are cost accounts mapped to project activities?
3. Which cost accounts have the highest current spend across all projects?

---

### Admin — Integrations  `URL: /admin/integrations`

**Questions:**
1. Which integrations are currently active and connected?
2. When was the last successful synchronization for each integration?
3. Are there any integration failures that need immediate attention?

---

### Admin — User Defined Fields  `URL: /admin/udf`

**Questions:**
1. What user-defined fields are configured for activity entities?
2. Are there any global UDFs that apply across all projects organization-wide?
3. How many custom fields are defined for the WBS entity?

---

### Admin — Settings  `URL: /admin/settings`

**Suggestions to verify:**
- What is the base currency configured?
- Which AI provider is active?
- Show all global settings
- What currencies are supported?

**Questions:**
1. What base currency is configured in the global settings?
2. Which AI provider is currently configured for the Ask AI feature?
3. What are the global settings configured for project defaults?

---

*Total: 5 global + 3 questions × 43 pages = 134 questions across the full application*
