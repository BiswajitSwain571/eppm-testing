# Ask AI — Master Data → Formulas Page Questions

**Page:** Master Data → Formulas (`/admin/formulas`)

**How to use:**
1. Log in and navigate to `/admin/formulas`
2. Click the **Ask AI** button on the page
3. Type each question below and verify the response is relevant and sensible

> Questions are grouped by the specific UI area of the Formulas page they relate to.
> Known formulas referenced: `EVM_SV` (Schedule Variance: `$EV - $PV`) and `EVM_CPI` (Cost Performance Index: `IF($AC = 0, 0, $EV / $AC)`)

---

## PAGE OVERVIEW — General Questions

1. What is the purpose of the Formulas section under Master Data?
2. How many formula categories are available on this page?
3. What does the formula table show — list all the column headers?
4. What is the row count shown at the bottom of the formula table right now?
5. Which formula category has the most formulas configured?
6. Can the same formula expression be used across multiple categories, or must each formula have a unique code?
7. What happens when I navigate away from this page with an unsaved formula form open?
8. Is there a way to export all formulas from this page?
9. What does the `Scale` field on a formula control — why does it default to 4?
10. What is the `Module Source` field used for and is it required?

---

## CATEGORY FILTER TABS — What's in Each Tab

### ALL Tab
11. How many total formulas are listed under the ALL tab?
12. Which categories are represented in the ALL tab and how many formulas does each category have?
13. If I search for "CPI" while on the ALL tab, how many matching rows appear?
14. Does the row count at the bottom update when I switch between category tabs?

### EVM Tab
15. List all formulas visible in the EVM tab — show their CODE and EXPRESSION
16. What is the expression for the formula with code `EVM_SV`?
17. Which EVM formula uses both `$EV` and `$AC` as variables?
18. Are there any EVM formulas that return a PERCENTAGE output type?
19. Which EVM formula would tell me if a project is over budget?
20. What is the difference between the `EVM_SV` formula and the `EVM_CPI` formula in plain English?
21. If I click the EVM tab and then open the Add Formula form, does the Category field auto-select EVM?
22. How many EVM formulas currently exist in the system?

### COST Tab
23. What formulas are listed under the COST category?
24. Which COST formula computes the overrun as a currency amount versus a percentage?
25. Is there a COST formula that references `$BAC` (Budget at Completion) as a variable?
26. How does the COST category differ from the EVM category — do they share any variables?

### SCHEDULING Tab
27. What formulas are in the SCHEDULING category and what are their expressions?
28. Which SCHEDULING formula is used to determine if an activity is on the critical path?
29. Is there a SCHEDULING formula that returns a BOOLEAN output — what does it evaluate?
30. What variables do SCHEDULING formulas typically use — are they date-based or numeric?

### RESOURCE Tab
31. What formulas exist under the RESOURCE category?
32. Which RESOURCE formula calculates utilization percentage — what is its expression?
33. Does any RESOURCE formula reference `Max Units/Day` as a variable?
34. Is there a RESOURCE formula that flags over-allocation — what does it evaluate to when triggered?

### REPORTING Tab
35. What formulas are in the REPORTING category?
36. Are REPORTING formulas used for dashboard KPI cards or for generating report outputs?
37. Which REPORTING formula produces a CURRENCY output type?

### PORTFOLIO Tab
38. What formulas exist under the PORTFOLIO category?
39. Does the PORTFOLIO category include a formula for calculating overall portfolio health score?
40. Which PORTFOLIO formula aggregates values across multiple projects?

### BASELINE Tab
41. What formulas are listed in the BASELINE category?
42. Which BASELINE formula compares the current plan against the approved baseline — what is its expression?
43. Does the BASELINE category include both cost-variance and schedule-variance formulas?

### PREDICTION Tab
44. What formulas are in the PREDICTION category?
45. Which PREDICTION formula estimates the final cost at completion — how does it differ from the EVM EAC formula?
46. Is there a PREDICTION formula that forecasts the finish date based on current SPI?
47. Do PREDICTION formulas return NUMBER, CURRENCY, or another output type?

### BOQ Tab
48. What formulas are configured in the BOQ (Bill of Quantities) category?
49. Which BOQ formula calculates the line-item value — does it use `Unit Rate × Quantity`?
50. Is there a BOQ formula that computes quantity variance between planned and actual amounts?
51. What output type do most BOQ formulas return?

### GENERAL Tab
52. What formulas appear under the GENERAL category?
53. Are GENERAL formulas used across multiple modules or are they page-specific?
54. Which GENERAL formula has the simplest expression — what does it calculate?

---

## FORMULA TABLE — Column & Row Questions

55. What are the five column headers shown in the formula table?
56. Click the CODE column header — does the table sort alphabetically in ascending order?
57. Click the CODE column header again — does it sort in descending order?
58. Which formula row has the longest expression in the EXPRESSION column?
59. How many formulas have `NUMBER` as their OUTPUT type versus `PERCENTAGE`?
60. Are there any formulas with `BOOLEAN` output type in the table?
61. Are there any formulas with `CURRENCY` output type in the table?
62. What does the third action button (✎) on each row do?
63. What does the first action button (▶) on each row open?
64. What does the second action button (≡) on each row open?
65. If I search for `$EV` in the search box, which formula rows remain visible?
66. If I search for `IF(` in the search box, which formulas contain conditional logic?
67. If I search for a code that does not exist, what does the table show?
68. Can I search by expression text, or only by code and name?

---

## ADD FORMULA FORM — Field-Level Questions

69. What are the required fields in the Add Formula form — which fields must be filled before clicking Create?
70. What are the optional fields in the Add Formula form?
71. What happens if I click Create without entering a Code — does the form show an error or stay open?
72. What happens if I enter a Code that already exists in the table?
73. What is the default value of the Scale field when the Add Formula form opens?
74. What does Scale = 4 mean — does it control the number of decimal places in the output?
75. What does the placeholder text in the Expression field look like — does it show an example formula?
76. What format does the Input Variables (JSON) field expect — show an example of valid JSON
77. What output types are available in the Output Type dropdown — list all options
78. What categories are available in the Category dropdown — list all options
79. If I open the Add Formula form from the BOQ tab, does the Category dropdown pre-select BOQ?
80. Is there a maximum character limit on the Expression textarea?
81. Can I use nested `IF()` conditions in the Expression field?
82. What operators are supported in the Expression field — can I use `+`, `-`, `*`, `/`, `=`, `<`, `>`?
83. Can I reference another formula inside an expression — for example, use `$EVM_SV` inside a COST formula?
84. What is the Sort Order field used for — does a lower number appear higher in the table?
85. If I fill in all required fields and click Cancel, is the data lost?
86. After a formula is created successfully, does a success toast notification appear?

---

## TEST PANEL (▶ Run Button) — Evaluate Questions

87. Click the ▶ Run button on `EVM_SV` — what panel opens and what fields does it show?
88. The Test panel for `EVM_SV` shows two variable inputs: `$EV` and `$PV` — if I enter EV = 900,000 and PV = 1,000,000, what should the Evaluate button return?
89. For the `EVM_CPI` formula `IF($AC = 0, 0, $EV / $AC)` — if I enter EV = 800,000 and AC = 0, what does the test panel return?
90. If EV = 800,000 and AC = 1,000,000 in the `EVM_CPI` test panel, what is the result — and does a result below 1.0 mean over budget?
91. If EV = 1,200,000 and AC = 1,000,000, what does `IF($AC = 0, 0, $EV / $AC)` evaluate to — and what does CPI > 1.0 indicate?
92. What happens if I leave a variable input blank and click Evaluate — does the test panel show an error?
93. Can I enter negative values in the variable inputs of the Test panel?
94. Does the Evaluate button show the computed result inline in the panel, or does it open a new page?
95. Can I change the variable values and click Evaluate multiple times without closing the panel?
96. What does the collapse (chevron) button on the Test panel do — does it close the panel entirely?
97. If I open the Test panel for one formula and then open the Test panel for another formula, do both panels show at the same time?
98. For a formula with Output Type = PERCENTAGE, does the Test panel display the result as `0.85` or as `85%`?
99. For a formula with Output Type = BOOLEAN, what values can the test panel return — `true`/`false` or `1`/`0`?
100. For a formula with Output Type = CURRENCY, does the test panel include a currency symbol in the result?

---

## OVERRIDES PANEL (≡ Button) — Override Questions

101. Click the ≡ Overrides button on `EVM_SV` — what is the heading of the panel that opens?
102. When the Overrides panel first opens, what message is shown if no overrides have been configured?
103. In the Overrides panel, is the Override Expression field pre-filled — with what value?
104. What three fields does the Overrides panel form contain?
105. Is the Project field in the Overrides panel a free-text input or a dropdown select?
106. Is the Reason field required or optional when adding an override?
107. If I add an override for Project A with expression `$EV / ($AC * 1.1)`, does that change the CPI calculation only for Project A?
108. After adding an override, does the override appear listed below the Add Override button?
109. Can I add more than one override for the same formula — for example, different overrides for Project A and Project B?
110. Can I delete an existing override from the Overrides panel?
111. If a formula has 3 overrides configured, does the Overrides panel show all 3 listed?
112. What happens to the override if the project it was configured for is deleted?
113. Does the main formula table indicate which formulas have overrides — is there a visual indicator?
114. Can I edit an existing override expression from the Overrides panel?
115. If the Overrides panel is open and I click elsewhere on the page, does it collapse automatically?

---

## EDIT FORMULA FORM (✎ Edit Button) — Edit Questions

116. Click the ✎ Edit button on `EVM_SV` — does the Edit Formula form open with all fields pre-filled?
117. In the Edit form, is the Code field editable or locked after creation?
118. What fields can I change in the Edit form — all fields or only some?
119. If I change the Expression in the Edit form and click Save Changes, does the table immediately reflect the new expression?
120. Does the Edit form show a success toast after saving changes?
121. If I open the Edit form and click Cancel without making changes, does anything change in the table?
122. Can I change the Category of a formula from EVM to COST using the Edit form?
123. Can I change the Output Type of a formula from NUMBER to PERCENTAGE using the Edit form?
124. If I change Scale from 4 to 2 in the Edit form, does the test panel Evaluate result round to 2 decimal places?
125. Can I change the Sort Order in the Edit form — and does saving cause the formula row to reposition in the table?

---

## RANDOM SCENARIO QUESTIONS

126. I need a formula that returns TRUE if CPI < 0.85 — what expression would I write and what Output Type should I select?
127. I want to create a formula that calculates `($EV - $PV) / $PV * 100` to express Schedule Variance as a percentage — what Category and Output Type should I choose?
128. I accidentally created a formula with expression `$EV / $PV` but I meant `$EV - $PV` — how do I correct it?
129. I created a BOQ formula but it shows in the GENERAL tab instead of BOQ — what might have gone wrong?
130. I want to test the formula `IF($EV >= $PV, 1, 0)` — what Output Type should I select and what does the test panel return if EV = 1,000 and PV = 900?
131. I want a formula that calculates the remaining budget as `$BAC - $AC` — what Category fits best and what would this formula be named?
132. I need to override the default CPI formula for Project X so that it uses `$EV / ($AC + $CONTINGENCY)` — how do I set that up in the Overrides panel?
133. Can I create a formula with no variables — for example, a constant like `100` — and if so, what does the Input Variables JSON field contain?
134. I want to find all formulas that use `$PV` as a variable — how can I search for them on this page?
135. If a formula has Scale = 0, what does the Test panel Evaluate result look like — would `0.875` display as `1`?
136. I created a formula with code `CPI_V2` but now I want to rename it to `CPI_REVISED` — can I change the code via the Edit form?
137. I want to add a GENERAL formula called `PRODUCTIVITY_RATIO` with expression `$ACTUAL_OUTPUT / $PLANNED_OUTPUT` — what Input Variables JSON should I enter?
138. What does the `Module Source` field affect — does changing it from `evm` to `cost` change where the formula is used in the system?
139. I want to test a formula that divides by zero — what does the expression `IF($DENOM = 0, 0, $NUM / $DENOM)` protect against and why is that pattern used in `EVM_CPI`?
140. I added Sort Order = 1 to a formula and Sort Order = 99 to another — does the formula with Sort Order 1 appear at the top of the table within its category?

---

*Total: 140 random, realistic questions covering every UI area of the Master Data → Formulas page —
page overview, all 11 category tabs, table columns, Add form fields & validation, Test panel evaluation scenarios,
Overrides panel, Edit form, and open-ended scenario questions.*
