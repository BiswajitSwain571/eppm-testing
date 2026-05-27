# Ask AI — Comparison & Related Questions

**How to use:**
1. Log in to the application
2. Navigate to the page listed in each section header
3. Click the **Ask AI** button
4. Type each question and verify the AI response is relevant and sensible

> **What this file covers:**
> - Head-to-head comparisons (project vs project, supervisor vs supervisor, period vs period, budget vs actual, baseline vs current, EPS node vs EPS node)
> - Related analytical questions that extend the formula, supervisor, labour, and column topics

---

## PROJECT vs PROJECT — Cross-Project Comparisons

*Ask from Programme Dashboard (`/dashboards`) or Analytics (`/analytics`)*

### Cost & Budget Comparisons
1. Compare CPI across all active projects — which project is the most cost-efficient and which is the worst?
2. Which project has the highest cost overrun in absolute value (₹) and which has the highest as a percentage of budget?
3. Compare Total Budget vs Total Actual for Building Construction (BLDG-01) projects against Infrastructure (INFRA-01) projects — which EPS node is overspending more?
4. Which two projects have the widest gap between their Budgeted Rate and Actual Rate in the Unit Rate Master?
5. Compare the Committed spend vs Spent spend across all projects — which project has the highest uncommitted balance remaining?
6. Side by side: which project has a better cost health score — one with CPI = 0.88 or one with CPI = 0.94?
7. Which projects show a positive Cost Variance (under budget) and which show a negative Cost Variance (over budget)?
8. Compare equipment cost vs manpower cost across the top 3 projects by total budget

### Schedule Comparisons
9. Compare SPI across all active projects — rank them from best to worst schedule performance
10. Which project is the most delayed in days from its baseline finish date?
11. Compare the number of overdue activities between Building Construction (BLDG-01) and Infrastructure (INFRA-01) EPS nodes
12. Which project has the most critical path activities and how does that compare to the project with the fewest?
13. Compare the total float distribution across two projects — which project has more scheduling buffer?
14. Which project started latest but is still finishing ahead of schedule?
15. Compare percent complete (physical) vs percent complete (schedule) for all active projects — which has the biggest gap?

### EVM Metric Comparisons
16. Compare EV, PV, and AC side by side for all projects in the CONST-01 EPS node
17. Which project has the best combined performance — highest CPI AND highest SPI at the same time?
18. Compare VAC (Variance at Completion) across projects — which project is forecasted to finish most over budget?
19. If Project A has CPI = 1.05 and SPI = 0.80, and Project B has CPI = 0.90 and SPI = 1.10, which project needs more urgent management attention and why?
20. Compare EAC vs BAC across all projects — which project has the largest EAC-to-BAC ratio?

### Risk Comparisons
21. Which project has the most HIGH-severity risks and how does that compare to the project with the least?
22. Compare the risk exposure scores across all active projects — rank them from highest to lowest risk
23. Which project has risks that are most overdue for mitigation action?
24. Compare risk categories across BLDG-01 and INFRA-01 projects — which EPS node faces more financial risk vs. schedule risk?

---

## PORTFOLIO vs PORTFOLIO — Portfolio-Level Comparisons

*Ask from Portfolios (`/portfolios`) or Programme Dashboard (`/dashboards`)*

1. Compare the overall health score of each portfolio — which portfolio is performing best?
2. Which portfolio has the highest ratio of AT-RISK projects to total projects?
3. Compare budget utilization (Spent / Total Budget) across all portfolios — which is burning cash fastest?
4. Which portfolio has the most CRITICAL priority projects and how many are currently behind schedule?
5. Compare the average CPI across portfolios — which portfolio's projects are collectively most cost-efficient?
6. Which portfolio has the most OVERDUE TASKS relative to its total activity count?
7. Compare the number of ACTIVE projects vs PLANNED projects in each portfolio — which is most pipeline-heavy?
8. Which portfolio is closest to completing all its projects and which has the most work remaining?

---

## EPS NODE vs EPS NODE — Structural Comparisons

*Ask from EPS (`/eps`) or Analytics (`/analytics`)*

1. Compare Building Construction (BLDG-01) vs Infrastructure Projects (INFRA-01) — which node has more active projects?
2. Which EPS node — BLDG-01 or INFRA-01 — has the higher total committed budget?
3. Compare the average schedule performance of projects under BLDG-01 against INFRA-01
4. Which EPS node has more projects with CRITICAL priority status?
5. Compare the health score distribution (RED, AMBER, GREEN) between BLDG-01 and INFRA-01 nodes
6. How many projects in CONST-01 are currently ACTIVE vs PLANNED vs COMPLETED?
7. Which EPS node has the highest number of overdue activities across all its projects?
8. Compare resource allocation density (total resources per project) between BLDG-01 and INFRA-01

---

## SUPERVISOR vs SUPERVISOR — OBS Performance Comparisons

*Ask from Control → OBS (`/obs`) or Analytics (`/analytics`)*

### Schedule & Output Comparisons
1. Compare schedule adherence for all supervisors under SITE-OPS — rank from most to least compliant with baseline plan
2. Which supervisor's crew completed the most activities on time in the last 30 days vs. which completed the fewest?
3. Compare gang output per day for each supervisor's team against the Productivity Norms benchmark — show who is above and below standard
4. Side by side: compare the number of overdue activities for each supervisor under SITE-OPS
5. Which supervisor's WBS packages are GREEN and which are RED in the current health view?

### Cost & Resource Comparisons
6. Compare the manpower cost incurred by each supervisor's team relative to their planned manpower budget
7. Which supervisor's team has the highest man-day consumption relative to work completed (i.e., worst productivity cost)?
8. Compare the crew sizes deployed by each supervisor — who is running above-norm crew size for the work assigned?
9. Which supervisor has the highest variance between planned man-days and actual man-days logged in DPR?
10. Compare resource utilization rates for each supervisor's team — who is keeping their crew fully occupied vs. who has idle resources?

### Compliance Comparisons
11. Compare DPR submission regularity across supervisors — who submits daily progress reports on time every day?
12. Which supervisor has the best record of activities progressing within planned float — and which has the worst?
13. Compare permit compliance across supervisors — which supervisor's crew consistently works with valid active permits?
14. Which supervisor's team has the most activities with zero remaining duration that were completed before baseline finish?

---

## PERIOD vs PERIOD — Time-Based Comparisons

*Ask from Project → Period Performance (`/projects/:id?tab=period-performance`)*

1. Compare this period's CPI to last period's CPI — is cost performance improving or deteriorating?
2. How does this month's Earned Value compare to last month's — is the project accelerating or slowing down?
3. Compare planned vs actual output for the last 3 periods — is the gap widening or closing over time?
4. Which period recorded the highest Actual Cost and how does it compare to the period with the lowest?
5. Compare the Planned Value (PV) spread across all periods — is the S-curve front-loaded, back-loaded, or evenly distributed?
6. In which period did the project show the worst SPI and how does it compare to the best period?
7. Compare cumulative EV growth rate between the first quarter and the most recent quarter — is the project picking up pace?
8. Which period had the largest Cost Variance and how much did that differ from the previous period?
9. Compare the number of activities completed in the current period vs the same period in the baseline — are we ahead or behind baseline pace?
10. Show me a period-over-period trend: has Cost Performance Index been consistently above 1.0 or has it fluctuated?

---

## BASELINE vs CURRENT PLAN — Deviation Comparisons

*Ask from Project → Baselines (`/projects/:id?tab=baselines`) or EVM tab*

1. Compare the current project finish date against the approved baseline finish date — how many days of delay has accumulated?
2. Which activities have drifted the most from their baseline start date — show top 5 by deviation in days?
3. Compare baseline cost (BAC) against current Estimate at Completion (EAC) — what is the forecasted overrun?
4. How does the current resource allocation compare to the baseline resource plan — are we using more or fewer resources than planned?
5. Which WBS elements show the biggest negative Schedule Variance against the baseline?
6. Compare baseline percent complete (what we planned to finish by now) vs actual percent complete — what is the shortfall?
7. Are there any activities that are ahead of baseline — if so, which ones and by how many days?
8. Compare the baseline critical path against the current critical path — have any new activities become critical since the baseline was approved?
9. How does current Planned Value compare to the original baseline Planned Value for this date — are we re-baselined or running to original plan?
10. Which cost accounts show the highest deviation between baseline budget and current committed cost?

---

## BUDGET vs ACTUAL — Rate & Cost Comparisons

*Ask from Admin → Unit Rate Master (`/admin/unit-rate-master`) or Project → Costs (`/projects/:id?tab=costs`)*

1. Compare Budgeted Rate vs Actual Rate for all Manpower categories — which designation has the largest rate variance?
2. Which equipment category shows the highest positive variance (actual cheaper than budgeted)?
3. Compare Sub-Contract rates: which sub-contract category is running most over its budgeted rate?
4. Compare Material cost variance vs Manpower cost variance across all active projects — which category is contributing more to total cost overrun?
5. For the top 3 projects by budget, compare their spent-to-budget ratio — who is burning budget fastest?
6. Which unit rate category (Manpower, Equipment, Material, Sub-Contract) has the worst overall actual-to-budget ratio?
7. Compare the budgeted gang output value vs the actual output value from DPR records — what is the productivity cost variance?
8. How does the current Actual Cost per activity compare to the budgeted cost per activity for critical path activities?

---

## RESOURCE vs RESOURCE — Allocation & Productivity Comparisons

*Ask from Execute → Resources (`/resources`), Labour Master (`/labour-master`), or Project → Capacity Utilization*

1. Compare utilization rates across all labour resources — who is most utilized and who is least utilized?
2. Which resource is assigned to the most projects simultaneously, and how does their utilization compare to a resource assigned to only one project?
3. Compare Skilled vs Semi-Skilled vs Unskilled manpower man-days logged — which category contributes the most total hours?
4. Side by side: compare two resources with the same role — who has a higher actual output per day against Productivity Norms?
5. Which resources are consistently over-allocated (>100% utilization) vs consistently under-allocated (<50% utilization)?
6. Compare the Max Units/Day across different resource roles — which role has the highest daily capacity configured?
7. Which labour resource type has the highest average Budgeted Rate vs Actual Rate variance in the Unit Rate Master?
8. Compare resources assigned to BLDG-01 projects vs INFRA-01 projects — which EPS node uses more manpower resources?
9. Which resource has the most activities assigned across all projects — and is their utilization in line with that workload?
10. Compare availability (unallocated hours) across all active labour resources — who has the most bandwidth for new work?

---

## RISK vs RISK — Risk Register Comparisons

*Ask from Project → Risks or Analytics (`/analytics`)*

1. Compare risk severity scores across all active projects — which project carries the highest aggregate risk exposure?
2. Side by side: compare the number of CRITICAL risks vs HIGH risks vs MEDIUM risks across all projects
3. Which risk category (Financial, Schedule, Technical, Safety, Environmental) has the most open risks across the portfolio?
4. Compare mitigation effectiveness: which risks had their severity score reduced the most after mitigation actions were applied?
5. Which project has the highest ratio of unmitigated risks to total risks in its risk register?
6. Compare risk likelihood scores for projects in BLDG-01 vs INFRA-01 — which EPS node has higher likelihood of risks occurring?
7. Which risks are common (appear in multiple projects) and how do their impact scores differ between projects?
8. Compare risk age — which risks have been open the longest without a mitigation update?

---

## GANTT vs NETWORK — Schedule View Comparisons

*Ask from Project → Gantt and Project → Network*

1. Compare the critical path shown in the Gantt vs the critical path shown in the Network diagram — do they match?
2. Which activities appear as critical in the Gantt but have float in the Network view — is there a discrepancy?
3. Compare the number of predecessor dependencies for the top 5 most connected activities in the Network vs how they appear in the Gantt
4. How does the activity sequence in the Network diagram compare to the visual bar order in the Gantt chart?
5. Which activities have the most successors in the Network and how does their float compare to activities with fewer successors?

---

## CALENDAR vs CALENDAR — Working Time Comparisons

*Ask from Execute → Calendars (`/admin/calendars`)*

1. Compare Hours/Day and Days/Week across all configured calendars — which calendar allows the most working hours per week?
2. Which calendar is used by the most projects, and how does its working hour configuration differ from the least-used calendar?
3. Compare global calendars vs project-specific calendars — are there projects using non-standard working hours that could affect resource utilization calculations?
4. Which calendar has the most exception days (holidays/shutdowns) configured and how does that affect total project working days?
5. If two projects share the same resource but use different calendars, how does the capacity utilization calculation differ between them?

---

## REPORT vs REPORT — Output Comparisons

*Ask from Control → Reports (`/reports`)*

1. Compare the data shown in Project Reports vs Standard Reports for the same project — are there any metrics that differ between the two report types?
2. Which report type (Project Reports, Standard Reports, Classic Reports) provides the most detailed cost breakdown?
3. Compare monthly progress report data against the Period Performance table for the same project — do the numbers align?
4. How does the executive report summary compare to the detailed EVM tab values — are the KPIs consistent?
5. Compare the RAG status shown in the report vs the RAG status shown on the Programme Dashboard — is the health classification consistent?

---

## ANALYTICS — Natural Language Comparison Queries

*Ask from Control → Analytics (`/analytics`)*

1. Compare cost performance across all projects and rank them from best CPI to worst CPI
2. Which two projects are most similar in terms of schedule delay and cost overrun?
3. Compare resource allocation between the Engineering Department (ENGR) and Site Operations (SITE-OPS) OBS nodes
4. Show me a side-by-side summary of all AT-RISK projects — compare their risk scores, cost variance, and schedule delay
5. Compare the productivity of manpower categories across the last 3 months — which category improved the most?
6. Which projects showed improvement in CPI between the previous period and the current period?
7. Compare the OVERDUE TASKS count trend over the last 6 months — is the programme getting better or worse at closing activities on time?
8. Which project manager's projects collectively perform best on schedule AND cost — compare all project managers?
9. Compare the total committed value vs total spent value across the portfolio — what percentage of committed spend remains to be incurred?
10. Show a comparison of CRITICAL RISKS count across months — is the programme risk profile improving or deteriorating?

---

## RELATED — Analytics Assistant Edge Cases & Deep Questions

*Ask from Control → Analytics (`/analytics`) or Project-level Ask AI*

1. A project has CPI = 0.75 and SPI = 0.75 — what does the Analytics Assistant recommend as the top priority action?
2. If the Health Score drops from GREEN to AMBER for a project, which specific metrics most likely caused that change?
3. What is the difference between "AT-RISK ACTIVE" shown on the Programme Dashboard KPI card and a project with a RED health score?
4. How does the system define a project as CRITICAL RISK vs AT-RISK ACTIVE — what formula or threshold separates these two KPI cards?
5. The SPENT metric on the Programme Dashboard shows 62% — does that mean 62% of total budget is consumed, or 62% of committed value?
6. How does the COMMITTED metric on the Programme Dashboard differ from Total Actual Cost — what spend is counted in one but not the other?
7. If TCPI > CPI for a project, what does that mean and should the project manager be concerned?
8. Can a project have SV = negative and CV = positive at the same time — what scenario causes that and how does the system display it?
9. What is the relationship between the Health Score and the RAG mix shown on the Dashboards page — are they derived from the same formula?
10. If a formula override is applied to the CPI formula for one project, does the Analytics Assistant use the overridden CPI or the system-default CPI when generating its cross-project comparison?

---

## RELATED — Programme Dashboard KPI Deep-Dive

*Ask from Programme Dashboard (`/dashboards`)*

1. The TOTAL PROJECT VALUE KPI card shows a number — does it represent committed budget, total BAC, or total EAC across all projects?
2. What is the difference between ACTIVE PROJECTS and AT-RISK ACTIVE on the KPI cards — can a project be both?
3. How is HEALTH SCORE calculated as a single number for the whole programme — is it an average of project health scores or a weighted calculation?
4. The CRITICAL RISKS card shows a count — does it include risks from all projects or only ACTIVE projects?
5. How does the OVERDUE TASKS count differ from the overdue activities shown on individual project Gantt charts?
6. What does the "Next 6 months" section on the Programme Dashboard show — is it a forecast of activities, milestones, or both?
7. The "Top delayed projects" section — what metric determines the ranking, is it days delayed, SPI value, or a combination?
8. In the RAG mix section, how are projects classified as RED vs AMBER vs GREEN — what thresholds apply?
9. Does the SPENT metric on the dashboard update in real time with DPR entries or does it update on data date advancement?
10. If a project moves from ACTIVE to INACTIVE status, how immediately does that change the ACTIVE PROJECTS KPI card count?

---

## RELATED — DPR & Daily Output Analytical Questions

*Ask from Project → Daily Outputs or Daily Progress Reports*

1. How does a DPR entry for a day's output feed into the Period Performance table — is it aggregated by week, month, or period date range?
2. If the DPR records show a gang output of 8 m³/day but the Productivity Norm says the gang should achieve 12 m³/day — what percentage efficiency is the crew running at?
3. Compare DPR-recorded outputs for the last 7 days against the planned daily output — is there a consistent shortfall or random variation?
4. How does the Daily Outputs page feed into the Capacity Utilization calculation — does each DPR entry consume units from the resource's calendar?
5. If a DPR is submitted for a Sunday (a non-working day in the resource calendar), does the system flag it as an overtime entry?
6. Which WBS activity has the most DPR entries in the current month and what is its cumulative output vs planned output?
7. How is the "actual output" in DPR different from "Earned Value" — are they derived from each other or independently entered?
8. If daily output entries are missing for 3 consecutive days, how does that gap affect the Period Performance CPI for that period?

---

*Total: ~120 comparison and related questions covering projects, portfolios, EPS nodes, supervisors, periods, baselines, budgets, resources, risks, calendars, reports, analytics, programme dashboard, and DPR*
