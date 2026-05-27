# BiPros EPPM — Full Application Structure

**URL:** https://demo.unitysphere.site:4001/
**Login:** `admin` / `admin123`

---

## Navigation Structure

```
Sidebar (aside > nav)
├── PLAN
│   ├── Home                    /
│   ├── Portfolios              /portfolios
│   ├── Projects                /projects
│   ├── EPS                     /eps
│   └── Dashboards              /dashboards
├── EXECUTE
│   └── Calendars               /admin/calendars
├── CONTROL
│   ├── Reports                 /reports
│   ├── OBS                     /obs
│   └── Analytics               /analytics
├── HSE & PERMITS
│   ├── Permits                 /permits
│   └── Workflow Reference      /permits/workflow
├── RESOURCES
│   ├── Resource Types          /admin/resource-types
│   ├── Resource Roles          /admin/resource-roles
│   ├── Resources               /resources
│   └── Labour Master           /labour-master
├── MASTER DATA
│   ├── Categories              /admin/manpower-categories
│   ├── Employment Types        /admin/employment-types
│   ├── Skills                  /admin/skills
│   ├── Skill Levels            /admin/skill-levels
│   ├── Risk Library            /admin/risk-library
│   ├── Risk Categories         /admin/risk-categories
│   ├── Work Activities         /admin/work-activities
│   ├── Productivity Norms      /admin/productivity-norms
│   ├── Project Categories      /admin/project-categories
│   └── Formulas                /admin/formulas
└── ADMIN
    ├── Users                   /admin/users
    ├── Profiles                /admin/profiles
    ├── Organisations           /admin/organisations
    ├── User Access             /admin/user-access
    ├── Risk Scoring Matrix     /admin/risk-scoring-matrix
    ├── WBS Templates           /admin/wbs-templates
    ├── Unit Rate Master        /admin/unit-rate-master
    ├── Cost Accounts           /admin/cost-accounts
    ├── Integrations            /admin/integrations
    ├── User Defined Fields     /admin/udf
    └── Settings                /admin/settings
```

---

## Section Details

### PLAN

#### Home Dashboard (`/`)
Landing page after login.
- **Header**: Greeting, ADMIN badge, current date, "Pick up where you left off"
- **FOR YOU**: Quick-action cards — Master Data, Add a User, Programme Dashboard, Integrations
- **ALL TOOLS** (4 groups):
  - *SHAPE THE WORK*: Projects, EPS, OBS, Portfolios, WBS Templates
  - *DAY-TO-DAY EXECUTION*: Calendars, Permits, Resources, Labour Master
  - *INSIGHTS & REPORTING*: Programme Dashboard, Dashboards, Reports, Analytics, Risk Register
  - *SET UP THE SYSTEM*: Master Data, Risk Library, Users, Integrations
- **Buttons**: New Project → `/projects/new`, View Programme Dashboard, Search Projects

#### Portfolios (`/portfolios`)
Groups related projects into portfolio cards.
- New Portfolio button
- Portfolio cards — click a card to open that portfolio's detail

#### Projects (`/projects`)
Main project list.
- Search by code/name
- Filter by Status and Priority
- Table: Code, Name, Status, Start, Finish, Priority, Actions
- Export CSV, New Project, Archived link
- Click a row → opens Project Detail

#### Project Detail (`/projects/:id?tab=...`)
18 tabs within every project:

| Tab              | URL Param              | Purpose                                    |
|------------------|------------------------|--------------------------------------------|
| Overview         | `tab=overview`         | Code, name, dates, status, priority, data date — Edit/Save |
| WBS              | `tab=wbs`              | Work Breakdown Structure tree; Apply Template, Generate with AI, Add WBS Node |
| Activities       | `tab=activities`       | Activity list for scheduling               |
| Resources        | `tab=resources`        | Assign resources to the project            |
| Gantt            | `tab=gantt`            | Gantt chart; Zoom In/Out, Today            |
| Network          | `tab=network`          | Network / dependency diagram               |
| Baselines        | `tab=baselines`        | Snapshot baselines for comparison          |
| Costs            | `tab=costs`            | Cost tracking                              |
| EVM              | `tab=evm`              | Earned Value Management metrics            |
| Period Perf.     | `tab=period-performance` | Period-by-period reporting               |
| Cost Accounts    | `tab=cost-accounts`    | Project-level cost account breakdown       |
| DPR              | `tab=dpr`              | Daily Progress Reports                     |
| Daily Outputs    | `tab=daily-outputs`    | Daily production / output tracking         |
| Capacity Util.   | `tab=capacity-util`    | Resource capacity utilisation              |
| Risks            | `tab=risks`            | Project risk register                      |
| Contracts        | `tab=contracts`        | Contract management                        |
| Documents        | `tab=documents`        | Document attachments                       |
| GIS              | `tab=gis`              | Geographic / map view                      |
| Master Data      | `tab=master-data`      | Project-scoped master data                 |

**Create Project form fields**: Code, Name, Description, EPS Node (combobox), OBS Node (combobox), Priority, Calendar, Start Date, Finish Date, Status

#### EPS (`/eps`)
Enterprise Project Structure — hierarchical org tree for classifying projects.
- Add Root Node, Add Child Node
- Expand All / Collapse All
- Search by code or name
- Node form: Code, Name, Description
- **Interconnects**: Projects are assigned an EPS node on creation

#### Dashboards (`/dashboards`)
User-created custom analytical dashboards (separate from Home).

---

### EXECUTE

#### Calendars (`/admin/calendars`)
Define working calendars (work days, holidays, shifts).
- **Interconnects**: Each project picks a calendar that drives its scheduling engine

---

### CONTROL

#### Reports (`/reports`)
Pre-built and custom reports across all projects.
- Includes Risk Register report at `/reports/risk-register`

#### OBS (`/obs`)
Organisational Breakdown Structure — org chart hierarchy.
- **Interconnects**: Projects are assigned an OBS node on creation; used for org-level rollups

#### Analytics (`/analytics`)
Advanced cross-project data visualisations and analytics.

---

### HSE & PERMITS

#### Permits (`/permits`)
Permit-to-work management for HSE compliance.

#### Workflow Reference (`/permits/workflow`)
Reference guide for permit approval workflows and chains.

---

### RESOURCES

#### Resource Types (`/admin/resource-types`)
Top-level resource categories (e.g. Labour, Equipment, Material).
- **Feeds**: Resource Roles

#### Resource Roles (`/admin/resource-roles`)
Roles within resource types (e.g. Senior Engineer, Crane Operator).
- **Feeds**: Resources pool

#### Resources (`/resources`)
Individual resource pool with type, role, skills, availability.
- **Interconnects**: Assigned to projects via Project → Resources tab

#### Labour Master (`/labour-master`)
Master register of all labour / manpower records.
- **Interconnects**: Links to Employment Types, Skills, Categories from Master Data

---

### MASTER DATA

| Page               | Purpose                                                        | Feeds Into                          |
|--------------------|----------------------------------------------------------------|-------------------------------------|
| Categories         | Manpower categories (Civil, Mechanical, etc.)                  | Labour Master                       |
| Employment Types   | Permanent, Contract, Casual, etc.                              | Labour Master, Resources            |
| Skills             | Technical skill definitions                                    | Skill Levels, Resources             |
| Skill Levels       | Proficiency tiers per skill                                    | Resources                           |
| Risk Library       | Reusable risk templates                                        | Project Risks tab                   |
| Risk Categories    | Risk classification taxonomy                                   | Project Risks tab, Risk Library     |
| Work Activities    | Standard work activity definitions                             | Productivity Norms, Activities tab  |
| Productivity Norms | Output rates per activity                                      | Scheduling & cost calculations      |
| Project Categories | Project classification types                                   | Project creation form               |
| Formulas           | Custom calculation formulas                                    | EVM & Cost tabs                     |

---

### ADMIN

| Page                 | Purpose                                          | Key Interconnection                          |
|----------------------|--------------------------------------------------|----------------------------------------------|
| Users                | Create/manage users (username, email, profile)   | Users log in; profiles control permissions   |
| Profiles             | Role-based access profiles                       | Assigned to users; control visible sections  |
| Organisations        | Company / org hierarchy                          | Referenced by OBS nodes                      |
| User Access          | Fine-grained CRUD permission rules               | Controls access per module per user/profile  |
| Risk Scoring Matrix  | Probability × Impact matrix config               | Drives risk score calculation in risk register |
| WBS Templates        | Reusable WBS structures                          | Applied to projects via WBS tab              |
| Unit Rate Master     | Cost rates per resource role/type                | Used in project cost & EVM calculations      |
| Cost Accounts        | Chart of accounts structure                      | Used in project Cost Accounts tab            |
| Integrations         | Third-party system connections                   | Referenced from Home Dashboard quick card    |
| User Defined Fields  | Custom fields for projects/resources             | Extend project overview & resource forms     |
| Settings             | System-wide configuration (locale, flags, etc.)  | Global platform behaviour                    |

---

## Data Flow & Interconnection Map

```
ADMIN (foundation — set up first)
  Organisations ──────────────────────────────────→ OBS nodes
  Profiles + User Access ──────────────────────────→ Users (login + permissions)
  WBS Templates ──────────────────────────────────→ Project WBS tab (Apply Template)
  Unit Rate Master ───────────────────────────────→ Project Costs / EVM tabs
  Cost Accounts ──────────────────────────────────→ Project Cost Accounts tab
  Risk Scoring Matrix ────────────────────────────→ Project Risks tab (auto-score)

MASTER DATA (lookup layer — set up second)
  Resource Types → Resource Roles → Resources ────→ Project Resources tab
  Skills + Skill Levels + Employment Types ───────→ Labour Master
  Risk Library + Risk Categories ─────────────────→ Project Risks tab
  Work Activities + Productivity Norms ───────────→ Project Activities tab
  Project Categories ─────────────────────────────→ New Project form
  Formulas ───────────────────────────────────────→ Project EVM / Costs

EXECUTE
  Calendars ──────────────────────────────────────→ New Project form (schedule driver)

PLAN (core work — set up last)
  EPS tree ──┐
             ├─→ assigned when creating a Project
  OBS tree ──┘
  Portfolios ──────────────────────────────────────→ group Projects

  Project (18 tabs)
    ├── WBS ───────── uses WBS Templates + Work Activities
    ├── Activities ── scheduled against Calendar
    ├── Resources ─── draws from Resources pool
    ├── Gantt/Network visual schedule from Activities
    ├── Costs/EVM ─── uses Unit Rate Master + Cost Accounts + Formulas
    ├── Risks ──────── uses Risk Library + Risk Scoring Matrix
    └── DPR/Outputs ─ feeds into Reports

CONTROL (output layer)
  Reports ─────────────────────────────────────────→ aggregate from all Projects
  OBS ─────────────────────────────────────────────→ org-level rollup
  Analytics ───────────────────────────────────────→ cross-project insights

HSE & PERMITS
  Permits ─────────────────────────────────────────→ linked to projects for work authorisation
```

---

## Recommended Setup Order (New Instance)

1. **Admin**: Organisations → Profiles → Users → User Access → Cost Accounts → Unit Rate Master → WBS Templates → Risk Scoring Matrix
2. **Master Data**: Categories → Employment Types → Skills → Skill Levels → Work Activities → Productivity Norms → Risk Categories → Risk Library → Project Categories → Formulas
3. **Resources**: Resource Types → Resource Roles → Resources / Labour Master
4. **Execute**: Calendars
5. **Plan**: EPS → OBS → Projects → (per project) WBS → Activities → Resources → Risks → Costs
6. **Control**: Reports / Analytics / OBS rollups (available once projects have data)
7. **HSE & Permits**: Permits (as projects go live)
