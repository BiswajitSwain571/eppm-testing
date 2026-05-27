# Ask AI — Role-Based Questions (Site Manager, Project Engineer, QC, PM, BIM)

**How to use:**
1. Log in and navigate to the page most relevant to the role (noted under each section)
2. Click the **Ask AI** button
3. Type each question and verify the response is relevant, specific, and actionable for that role

> Original questions are sourced from developer specifications.
> Extended questions (marked **+**) are additional realistic scenarios added for each role.

---

## 1. SITE MANAGER

**Focus:** Execution, efficiency, and daily hurdles — needs to know if today was a win or a loss.
**Best pages to ask from:** Project → Daily Outputs, Capacity Utilization, DPR, Resources

---

### Manpower Productivity — The "Deployment" Lens

**KPIs:** Actual Man-hours vs. Planned | Workforce Utilization %

**Original questions:**
1. What was my labour utilization rate today? (Hours worked vs. Hours paid)
2. Which specific crew or gang had the lowest output vs. the planned target?
3. Do I have enough skilled operators for the excavators, or are we overstaffed with unskilled helpers?

**+ Extended questions:**
4. How many workers were deployed today vs. how many were planned in the activity schedule?
5. Which gang had the highest absenteeism today — show planned headcount vs. actual headcount?
6. What is the cumulative labour utilization rate for this week compared to last week?
7. Which supervisor's crew had zero productive output recorded in today's DPR?
8. How many man-hours were booked to rework activities today vs. productive new work?
9. Is the current manpower deployment front-loaded or back-loaded relative to the activity S-curve?
10. Which labour category (Skilled / Semi-Skilled / Unskilled) is currently below 70% utilization?
11. How many total man-days have been consumed this month vs. the monthly plan?
12. Which activity is consuming the most manpower relative to its planned resource allocation?
13. Are any workers assigned to multiple activities simultaneously today — flag double-bookings?

---

### Machine Productivity — The "Idle Time" Lens

**KPIs:** Machine Downtime % | Fuel per Unit of Output (e.g., Litre/Cubic Meter)

**Original questions:**
14. Which machines had idle time exceeding 2 hours today, and why?
15. Is the machine fuel consumption per hour abnormally high for the quantity of earth moved? (Indicates operator inefficiency or mechanical issue)
16. What is the current availability percentage of my critical path machines (e.g., asphalt paver, crusher)?

**+ Extended questions:**
17. Which equipment has been idle for more than 4 hours this week — list by machine code and project?
18. What is the total machine downtime cost for today based on the equipment hourly rate?
19. Which operator is associated with the highest machine idle time — is it a skill issue or a scheduling gap?
20. Is any critical path equipment currently out of service — what is the estimated impact on schedule?
21. How many machines are currently showing utilization below 50% of their planned daily output?
22. What is the average actual output per machine-hour for the excavators this week vs. the standard productivity norm?
23. Which machine type has the highest breakdown frequency this month?
24. Is any hired equipment being underutilized to the point where returning it would save money?
25. Which equipment has fuel consumption more than 20% above the benchmark for the work done today?
26. What is the ratio of productive machine-hours to total deployed machine-hours today?

---

### Material — The "Wastage" Lens

**KPIs:** Material Wastage % (Actual/Theoretical - 1) | Stock-to-Need Ratio

**Original questions:**
27. What was the concrete over-pour percentage at Pier 5 today versus the theoretical quantity?
28. How much rebar was issued to the sub-contractor vs. how much was actually fixed in place?
29. Is the stockpile of base course sufficient for tomorrow's planned length of road?

**+ Extended questions:**
30. Which material has the highest wastage percentage across all active work fronts today?
31. What is the current stock level for cement, and how many days of production does it support at today's consumption rate?
32. How much material was returned to the store today — does that indicate over-issue or rework?
33. Which sub-contractor is showing the highest material wastage against the issued quantity?
34. Is there any material issued today that has not yet been recorded as consumed — flag the reconciliation gap?
35. What is the running total of concrete over-pour this month and what is the cost impact?
36. Which material category (aggregate, steel, concrete, bitumen) is nearest to stock-out?
37. Compare today's material issue quantity against the theoretical requirement from the activity plan — what is the difference?
38. Which activity has the highest stock-to-need ratio — is over-stocking tying up cash?
39. Are there any materials on site that were received more than 30 days ago and still unused — flag potential expiry risk?

---

---

## 2. PROJECT ENGINEER

**Focus:** Compliance, technical accuracy, and quantification — bridges design and execution.
**Best pages to ask from:** Project → Activities, WBS, DPR, Daily Outputs, Capacity Utilization

---

### Manpower — The "Output Standard" Lens

**KPIs:** Output per Man-hour (Productivity Factor) | Rework Hours due to Technical Failure

**Original questions:**
40. What is the actual output rate (e.g., cubic meters of concrete poured) per man-hour for Formwork Gang A vs. the standard norm?
41. Are the qualified welders certified to execute the structural steel joints planned this week? (HR/Compliance data tied to daily assignment)

**+ Extended questions:**
42. Which gang is consistently underperforming against the productivity norm — show their PF (Productivity Factor) for the last 7 days?
43. How many man-hours were logged as rework today — which activity and which crew caused them?
44. What is the actual vs. norm output rate for the shuttering gang this week — are they above or below the expected m²/man-day?
45. Which skilled trade (welder, carpenter, steel fixer) has the lowest output per man-hour compared to the configured productivity norm?
46. Are any workers currently assigned to activities outside their skill level or designation?
47. What is the output variance (planned vs. actual quantity installed) for the top 5 activities by man-day consumption this week?
48. How many man-hours were lost to waiting (non-productive standby) vs. productive work today?
49. Which crew achieved the highest Productivity Factor this month — show their output per man-hour?
50. Is there a pattern of low output on specific days of the week — for example, Mondays or post-shutdown days?

---

### Machine — The "Method Efficiency" Lens

**KPIs:** Cycle Time Analysis | DPU Variance (Planned vs. Actual)

**Original questions:**
51. Is the compaction machine achieving the specified number of passes, and how does that correlate with the density test results?
52. What is the cycle time for the excavator-dumper combination? Where is the bottleneck in the sequence?
53. Does the average Daily Production Unit (DPU) of the asphalt plant match the paver's laying capacity?

**+ Extended questions:**
54. What is the average load cycle time for the dump trucks — is it within the planned hauling methodology?
55. Is the concrete transit mixer turnaround time causing pour interruptions — what is the average waiting time at the pour location?
56. What is the DPU variance for the crusher this week — are we getting the planned tonnes per hour?
57. Which machine sequence is creating a bottleneck — where does the queue time exceed 30 minutes?
58. Is the batching plant output rate matched to the concrete paver's laying rate — or is one waiting on the other?
59. What is the planned vs. actual cycle time for the tower crane lifts today?
60. How does the actual roller pass count compare to the specification requirement for the last 5 compaction layers?
61. Is the current excavator output sufficient to maintain the downstream dumping and compaction sequence?
62. Which piece of equipment has the highest variance between planned DPU and actual DPU this week?
63. What is the production efficiency index for the asphalt plant — actual tonnes laid vs. plant capacity?

---

### Material — The "Design vs. Actual" Lens

**KPIs:** Yield Variance % | Material Reconciliation % (Qty Received – Qty Used – Theoretical Balance)

**Original questions:**
64. What is the yield variance? For a 100m³ design volume, did we use 108m³ of material?
65. Are we receiving aggregates with the correct gradation, and does the lab report link to today's pour?
66. What is the reconciled quantity of steel fixed vs. the BBS (Bar Bending Schedule)?

**+ Extended questions:**
67. What is the running yield variance for concrete across all pours this month — is the over-consumption trend worsening?
68. How does the actual cement consumption compare to the design mix proportion — is the batch plant dosing correctly?
69. Is there a discrepancy between the quantity received on the delivery challan and what was logged into the store?
70. Which material lot has the lab test result linked and which pours are still missing test traceability?
71. What is the current steel reconciliation status — quantity received, quantity cut per BBS, quantity fixed, and balance?
72. Has any material been used from a batch that failed the lab test — flag any traceability gaps?
73. What is the water-cement ratio trend in the concrete pours this week — is it within spec?
74. How does the aggregate consumption this week compare to the theoretical quantity from the mix design?
75. Are there any WBS activities where the actual material consumed exceeds the design quantity by more than 10%?

---

---

## 3. QUALITY CONTROL (QC) MANAGER

**Focus:** Process adherence and traceability — links material and machine data to test results.
**Best pages to ask from:** Project → Activities, DPR, Daily Outputs, HSE → Permits

---

### Manpower — The "Skill Matrix" Lens

**KPIs:** Non-Conformance Reports (NCRs) per Crew | Skill-Certification Expiry Rate

**Original questions:**
76. Did any critical activity (like laying) happen during a shift change of unskilled labour?
77. Which operator was running the paver when the level deviations were recorded? (Traceability)

**+ Extended questions:**
78. Which crew has the highest number of Non-Conformance Reports (NCRs) linked to them this month?
79. Are any workers' certifications (welding, electrical, confined-space) expiring within the next 14 days — flag them?
80. Which supervisor's gang had the most quality-related rework hours this week?
81. Were any critical pour activities executed with fewer qualified labour than the minimum specified in the method statement?
82. Is there a correlation between specific operators and repeated level deviation non-conformances?
83. Which skill category has the highest NCR rate — skilled, semi-skilled, or unskilled?
84. Were all personnel involved in structural steel welding today certified and listed in the approved weld procedure qualification record?
85. Which crew consistently triggers quality holds due to workmanship issues — show the last 30 days?
86. Is any critical inspection point being executed without the required QC inspector present — flag from DPR records?

---

### Machine — The "Calibration" Lens

**KPIs:** Calibration Drift Factor | Process Capability Index (Cp/Cpk) for Machine Output

**Original questions:**
87. When was the batching plant weigh scale last calibrated vs. the tolerance limit trend we see in daily production data?
88. What is the temperature plot of delivered asphalt against the machine's laying log? Did the truck queue time cause a cold joint?

**+ Extended questions:**
89. Which machines are overdue for their scheduled calibration or preventive maintenance check?
90. Is the slump value logged at the pour site consistent with the slump measured at the batch plant — flagging segregation during transit?
91. What is the calibration drift factor for the weigh bridge — how far is actual vs. set weight drifting over time?
92. Are the compactor pass counts recorded in the daily log matching the density test results per layer?
93. Which batching plant has the highest frequency of out-of-tolerance batch reports this month?
94. Is there a correlation between truck transit time and asphalt temperature drop — at what point is the temperature drop beyond spec?
95. What is the process capability index (Cp) for the concrete compressive strength results from Batch Plant A this month?
96. Were all quality hold points signed off before the next activity commenced — are there any unsigned inspection records?
97. Which equipment calibration certificates are expiring within 30 days?
98. Is the roller drum vibration frequency recorded and within the specified range for the current compaction layer?

---

### Material — The "Compliance" Lens

**KPIs:** Lot Acceptance Rate (LAR) | Test Failure Rate by Source

**Original questions:**
99. What is the running average of cube test failures for the concrete supplied by Batch Plant X?
100. Can I see a FIFO (First In, First Out) traceability report for cement stock to ensure no expired inventory was used?
101. What is the correlation between the sub-base material moisture content and the achieved compaction density?

**+ Extended questions:**
102. Which material supplier has the highest test failure rate this month — show by material type?
103. What is the Lot Acceptance Rate (LAR) for aggregates received from Quarry A over the last 30 days?
104. Are there any material lots currently on "hold" pending lab results — what activities are blocked because of this?
105. Which pours in the last week are missing a corresponding concrete cube test record — flag the traceability gap?
106. What is the trend of bitumen penetration test results over the last 10 deliveries — is quality improving or deteriorating?
107. Has any material with a failed test result been incorporated into a permanent work — trigger an NCR review?
108. What is the age of the oldest cement bag in the store — is it within the 90-day usability limit?
109. How many lab tests were planned for this week vs. how many were actually conducted — is there a testing backlog?
110. Which material source (supplier/quarry) is most frequently causing test failures that result in work stoppages?
111. Is the rebar yield strength test result linked to the heat number on the bar — can we trace every bar in the structure?

---

---

## 4. PROJECT MANAGER (PM)

**Focus:** Cost, Schedule, SPI, and CPI — translates site noise into money and time.
**Best pages to ask from:** Project → EVM, Costs, Period Performance, Baselines, Programme Dashboard

---

### Manpower — The "Cost Control" Lens

**KPIs:** Cost Performance Index (CPI) for Labour | Schedule Performance Index (SPI)

**Original questions:**
112. What is our actual Labour Cost per Unit (e.g., $/m³) vs. the budgeted rate this week?
113. Is the supervision-to-labour ratio bloated compared to the tender norms?
114. How much overtime cost is being burned, and is it yielding equivalent progress?

**+ Extended questions:**
115. What is the labour CPI this week — actual labour cost vs. earned value for work completed?
116. Which WBS package has the highest labour cost overrun — show the variance in both currency and percentage?
117. Is the current SPI for labour-intensive activities above or below 1.0 — which activities are dragging it down?
118. How much budget remains for manpower in the current period, and at the current burn rate, when will it be exhausted?
119. What is the Estimate at Completion (EAC) for the manpower cost based on current labour CPI?
120. Which sub-contractor's manpower billing is diverging most from the agreed contract rate?
121. Is the overtime spend this month generating equivalent schedule recovery, or is it cost without acceleration?
122. What is the variance between the planned labour cost in the baseline vs. the current forecast?
123. Which crew type (direct hire vs. sub-contracted) has the better cost performance based on output delivered?
124. What is the trend of labour cost per m³ over the last 4 weeks — is it improving or worsening?

---

### Machine — The "ROI" Lens

**KPIs:** Equipment Utilization Rate % | Cost per Machine Hour (Owned vs. Rented)

**Original questions:**
125. What is the utilization rate of owned heavy equipment? Should we keep hiring a crane internally, or was renting cheaper based on our current idle-time data?
126. Is the production rate of the batch plant setting the pace for the entire project, and what is our "Total Cost of Ownership" vs. output?

**+ Extended questions:**
127. What is the cost per productive machine-hour for owned equipment vs. rented equipment this month?
128. Which owned machines have a utilization rate below 60% — should they be redeployed or returned?
129. What is the equipment EVM — the earned value of work done by machines vs. the actual machine cost incurred?
130. Is the current equipment burn rate within the project budget or are we trending toward an equipment cost overrun?
131. Which rented equipment is costing more per unit of output than the budgeted equipment rate in the Unit Rate Master?
132. What is the total mobilization and demobilization cost incurred to date vs. the project budget for these items?
133. Which machine is on the critical path — and what is the financial impact if it goes down for 3 days?
134. What is the idle cost for equipment this month — hours deployed but not producing output × hourly rate?
135. Is there a machine whose repair and maintenance cost is approaching the point where replacement is more economical?
136. Compare equipment cost CPI across all active projects — which project manages its plant cost best?

---

### Material — The "Cash Flow" Lens

**KPIs:** Material CPI (Earned Value Cost / Actual Cost) | Inventory Turnover Days

**Original questions:**
137. What is the Burn Rate of our highest-value materials (bitumen, steel, cement) against the procured quantity?
138. Which materials are at risk of Notice to Proceed (NTP) exhaustion before the next delivery, potentially causing a stoppage?
139. What is the Actual Material Consumption Cost vs. Earned Value?

**+ Extended questions:**
140. What is the material CPI for this month — earned value of material installed vs. actual material cost incurred?
141. Which material category has the worst CPI — is it steel, cement, aggregate, or sub-contract items?
142. How many inventory turnover days remain for the top 5 highest-value materials on site?
143. What is the forecasted material cost at completion (EAC) based on current material CPI?
144. Which purchase orders are overdue for delivery and what activities are at risk because of the delay?
145. Is the current rate of material draw-down consistent with the project S-curve, or is it ahead / behind plan?
146. What is the variance between the budgeted material rate (Unit Rate Master) and the actual invoice rate for this month?
147. Which cost account is showing the highest material cost variance — how much is over budget?
148. Is there a cash flow risk — are we paying for materials before we earn the value from the client?
149. What is the total committed but not-yet-incurred material cost, and when is it expected to hit the books?
150. Are any high-value materials at risk of price escalation based on current market trends — flag POs not yet locked in?

---

---

## 5. BIM / DATA COORDINATOR

**Focus:** Data integrity, single source of truth, model-to-field traceability.
**Best pages to ask from:** Admin → Integrations, Settings, Analytics, UDF, Formulas

---

### Original questions:
151. Is the daily plan (lookahead) correctly linked to the 3D model elements so we can auto-calculate quantities?
152. Is there a data lag? Why did the site foreman not enter the breakdown code for yesterday's idle excavator?
153. Can we visualize the "Heat Map" of equipment delays on the 4D model for the weekly coordination meeting?

---

### + Extended questions — Data Integrity
154. Which DPR records from yesterday are missing a linked WBS activity code — flag unattributed entries?
155. Are there resource assignments in the system that have no corresponding daily output entry for the last 5 working days?
156. Which activities in the schedule have no resource assigned — these cannot generate EVM data correctly?
157. Is the resource calendar aligned with the project calendar — are there resources using a different working-day assumption than the project?
158. Are there any formulas in the system whose Input Variables JSON does not match the variables referenced in their Expression field?
159. Which UDF (User Defined Fields) are configured but have no data entered against them in the last 30 days — are they still needed?
160. Are there activities with a Percent Complete > 0 but no actual cost recorded — flag the data inconsistency?

### + Extended questions — Model-to-Field Traceability
161. Can I trace a specific WBS element from the BIM model element ID to its activity, resource assignment, and DPR entry?
162. Is the quantity logged in today's DPR consistent with the modelled quantity for that element — flag any variance above 5%?
163. Which activities have quantities that were manually overridden vs. auto-calculated from the BIM model?
164. Are there any design changes (RFIs/VOs) that have been approved but not yet updated in the WBS or activity quantities?
165. Is the as-built geometry being updated in the model to reflect quantities actually completed per the DPR?

### + Extended questions — Integration & Sync
166. When was the last successful data sync between the project scheduling tool and the EPPM system?
167. Are there any integration failures in Admin → Integrations that have caused a data gap in the last 24 hours?
168. Which data fields are mapped between the government integration and the project master data — is PAN and GSTIN validation active?
169. Is the Earned Value data in the system consistent with the data exported to the programme-level dashboard — flag any discrepancy?
170. Are there duplicate resource codes or formula codes that could cause calculation conflicts in the system?

### + Extended questions — Reporting Accuracy
171. Which KPI cards on the Programme Dashboard are driven by formula-calculated values vs. directly entered values?
172. Is there a formula override for any active project that is causing its CPI to appear different from the global formula result?
173. Can I see a log of all formula overrides currently active across all projects — which projects have non-standard calculations?
174. Are there any analytics queries that returned no results in the last 7 days — could indicate a data pipeline issue?
175. Is the period performance data consistent between the Period Performance table, the EVM tab, and the project costs tab for the same project?

---

---

## SUMMARY KPI REFERENCE TABLE

| KPI | How Calculated | Primary Viewer |
|---|---|---|
| **BITDA** (Burn It To Do Amount) | Actual Man-hours / Quantity Installed | Site Manager / PM |
| **OEE** (Overall Equipment Effectiveness) | Availability % × Performance % × Quality % | Plant Manager / PM |
| **PF** (Productivity Factor) | Planned Output / Actual Output | Project Engineer |
| **Wastage %** | (Qty Used − Design Qty) / Design Qty | Site Manager / PM |
| **RHC** (Reconciliation Health Check) | Opening Stock + Received − Used = Closing Stock (Physical) | Stores / PM |
| **Labour CPI** | Earned Value (Labour) / Actual Labour Cost | PM / Cost Controller |
| **Equipment Utilization %** | Productive Hours / Total Deployed Hours × 100 | Site Manager / Plant Manager |
| **Output per Man-hour** | Quantity Installed / Man-hours Consumed | Project Engineer |
| **LAR** (Lot Acceptance Rate) | Accepted Lots / Total Lots Tested × 100 | QC Manager |
| **Test Failure Rate** | Failed Tests / Total Tests × 100 | QC Manager |
| **NCR Rate per Crew** | Total NCRs Raised / Crew-days Worked | QC Manager |
| **Material CPI** | Earned Value (Material) / Actual Material Cost | PM / Cost Controller |
| **Inventory Turnover Days** | Current Stock / Average Daily Consumption | PM / Stores |
| **Fuel per Unit of Output** | Litres Consumed / Quantity Produced (e.g., m³ earthwork) | Site Manager |
| **Yield Variance %** | (Actual Qty Used − Theoretical Qty) / Theoretical Qty × 100 | Project Engineer / QC |
| **DPU Variance** | Planned Daily Production Unit − Actual DPU | Project Engineer |
| **Cycle Time** | End Time − Start Time per machine cycle | Project Engineer |
| **Cost per Machine Hour** | Total Equipment Cost / Total Machine-Hours | PM |
| **Supervision Ratio** | Supervision Headcount / Direct Labour Headcount | PM |
| **OT Cost vs. Progress** | Overtime Cost Incurred / Extra Quantity Earned | PM |

---

*Total: 175 role-based questions covering Site Manager (39), Project Engineer (36), QC Manager (36), Project Manager (39), and BIM/Data Coordinator (25)*
*Original developer questions preserved exactly. Extended questions marked with **+** prefix in section headers.*
