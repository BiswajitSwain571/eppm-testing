export interface PageConfig {
  module: string;
  displayName: string;
  url: string;
  description: string;
}

export const navigationMap: Record<string, PageConfig> = {
  // ── PLAN ────────────────────────────────────────────────────────────────
  Dashboard:           { module: 'Plan',       displayName: 'Dashboard',             url: '/',                              description: 'Main project dashboard' },
  Portfolios:          { module: 'Plan',       displayName: 'Portfolios',             url: '/portfolios',                    description: 'Portfolio management' },
  Projects:            { module: 'Plan',       displayName: 'Projects',               url: '/projects',                      description: 'Projects list' },
  EPS:                 { module: 'Plan',       displayName: 'EPS',                    url: '/eps',                           description: 'Enterprise project structure' },
  OBS:                 { module: 'Plan',       displayName: 'OBS',                    url: '/obs',                           description: 'Organisational breakdown structure' },
  Dashboards:          { module: 'Plan',       displayName: 'Dashboards',             url: '/dashboards',                    description: 'Custom dashboards' },
  Team:                { module: 'Plan',       displayName: 'Project Team',           url: '/projects/459e7dca-b5ca-4672-92d6-ebdc69ef5381/team', description: 'Project-scoped org chart; drives DBS rollup (Supervisor → Engineer → Project Manager)' },

  // ── EXECUTE ──────────────────────────────────────────────────────────────
  Calendars:           { module: 'Execute',    displayName: 'Calendars',              url: '/admin/calendars',               description: 'Calendar management' },

  // ── CONTROL ──────────────────────────────────────────────────────────────
  Reports:             { module: 'Control',    displayName: 'Reports',                url: '/reports',                       description: 'Reports page' },
  Analytics:           { module: 'Control',    displayName: 'Analytics',              url: '/analytics',                     description: 'Analytics page' },

  // ── HSE & PERMITS ────────────────────────────────────────────────────────
  Permits:             { module: 'HSE',        displayName: 'Permits',                url: '/permits',                       description: 'Permit management' },
  WorkflowReference:   { module: 'HSE',        displayName: 'Workflow Reference',     url: '/permits/workflow',              description: 'Workflow reference configuration' },

  // ── RESOURCES ────────────────────────────────────────────────────────────
  ResourceTypes:       { module: 'Resources',  displayName: 'Resource Types',         url: '/admin/resource-types',          description: 'Resource type definitions' },
  ResourceRoles:       { module: 'Resources',  displayName: 'Resource Roles',         url: '/admin/resource-roles',          description: 'Resource role management' },
  Resources:           { module: 'Resources',  displayName: 'Resources',              url: '/resources',                     description: 'Resources list' },
  LabourMaster:        { module: 'Resources',  displayName: 'Labour Master',          url: '/labour-master',                 description: 'Labour master data' },

  // ── MASTER DATA ──────────────────────────────────────────────────────────
  Categories:          { module: 'MasterData', displayName: 'Categories',             url: '/admin/manpower-categories',     description: 'Manpower category management' },
  EmploymentTypes:     { module: 'MasterData', displayName: 'Employment Types',       url: '/admin/employment-types',        description: 'Employment type management' },
  Skills:              { module: 'MasterData', displayName: 'Skills',                 url: '/admin/skills',                  description: 'Skills management' },
  SkillLevels:         { module: 'MasterData', displayName: 'Skill Levels',           url: '/admin/skill-levels',            description: 'Skill level management' },
  RiskLibrary:         { module: 'MasterData', displayName: 'Risk Library',           url: '/admin/risk-library',            description: 'Risk library management' },
  RiskCategories:      { module: 'MasterData', displayName: 'Risk Categories',        url: '/admin/risk-categories',         description: 'Risk category management' },
  WorkActivities:      { module: 'MasterData', displayName: 'Work Activities',        url: '/admin/work-activities',         description: 'Work activity management' },
  ProductivityNorms:   { module: 'MasterData', displayName: 'Productivity Norms',     url: '/admin/productivity-norms',      description: 'Productivity norms management' },
  ProjectCategories:   { module: 'MasterData', displayName: 'Project Categories',     url: '/admin/project-categories',      description: 'Project category management' },
  Formulas:            { module: 'MasterData', displayName: 'Formulas',               url: '/admin/formulas',                description: 'Formula management' },

  // ── ADMIN ────────────────────────────────────────────────────────────────
  Users:               { module: 'Admin',      displayName: 'Users',                  url: '/admin/users',                   description: 'User management' },
  Profiles:            { module: 'Admin',      displayName: 'Profiles',               url: '/admin/profiles',                description: 'User profiles management' },
  Organisations:       { module: 'Admin',      displayName: 'Organisations',          url: '/admin/organisations',           description: 'Organisation management' },
  UserAccess:          { module: 'Admin',      displayName: 'User Access',            url: '/admin/user-access',             description: 'User access control' },
  RiskScoringMatrix:   { module: 'Admin',      displayName: 'Risk Scoring Matrix',    url: '/admin/risk-scoring-matrix',     description: 'Risk scoring matrix configuration' },
  WBSTemplates:        { module: 'Admin',      displayName: 'WBS Templates',          url: '/admin/wbs-templates',           description: 'WBS templates management' },
  UnitRateMaster:      { module: 'Admin',      displayName: 'Unit Rate Master',       url: '/admin/unit-rate-master',        description: 'Unit rate master data' },
  CostAccounts:        { module: 'Admin',      displayName: 'Cost Accounts',          url: '/admin/cost-accounts',           description: 'Cost accounts management' },
  Integrations:        { module: 'Admin',      displayName: 'Integrations',           url: '/admin/integrations',            description: 'Third-party integrations' },
  UserDefinedFields:   { module: 'Admin',      displayName: 'User Defined Fields',    url: '/admin/udf',                     description: 'Custom field definitions' },
  Settings:            { module: 'Admin',      displayName: 'Settings',               url: '/admin/settings',                description: 'Application settings' },
};

export const allPageNames = Object.keys(navigationMap);
