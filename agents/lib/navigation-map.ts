export interface PageConfig {
  module: string;
  displayName: string;
  url: string;
  description: string;
}

export const navigationMap: Record<string, PageConfig> = {
  // ── PLAN ────────────────────────────────────────────────────────────────
  Dashboard:           { module: 'Plan',       displayName: 'Dashboard',             url: '/dashboard',                     description: 'Programme dashboard' },
  Portfolios:          { module: 'Plan',       displayName: 'Portfolios',             url: '/portfolios',                    description: 'Portfolio management' },
  Projects:            { module: 'Plan',       displayName: 'Projects',               url: '/projects',                      description: 'Projects list' },
  EPS:                 { module: 'Plan',       displayName: 'EPS',                    url: '/eps',                           description: 'Enterprise project structure' },
  OBS:                 { module: 'Plan',       displayName: 'OBS',                    url: '/obs',                           description: 'Organisational breakdown structure' },
  QC:                  { module: 'Plan',       displayName: 'QC',                     url: '/qc',                            description: 'Quality control, NCRs, snags' },
  Dashboards:          { module: 'Plan',       displayName: 'Dashboards',             url: '/dashboards',                    description: 'Custom dashboards' },
  Team:                { module: 'Plan',       displayName: 'Project Team',           url: '/projects/459e7dca-b5ca-4672-92d6-ebdc69ef5381/team', description: 'Project-scoped org chart; drives DBS rollup (Supervisor → Engineer → Project Manager)' },

  // ── EXECUTE & CONTROL ────────────────────────────────────────────────────
  Calendars:           { module: 'Execute',    displayName: 'Calendars',              url: '/admin/calendars',               description: 'Calendar management' },
  Reports:             { module: 'Control',    displayName: 'Reports',                url: '/reports',                       description: 'EVM, variance, executive summaries' },
  Permits:             { module: 'HSE',        displayName: 'Permits',                url: '/permits',                       description: 'Permit-to-work approvals and SMS' },
  WorkflowReference:   { module: 'HSE',        displayName: 'Permit Workflow',        url: '/permits/workflow',              description: 'Approval routing & PPE' },

  // ── ADMIN ────────────────────────────────────────────────────────────────
  Users:               { module: 'Admin',      displayName: 'Users',                  url: '/admin/users',                   description: 'Provision access & roles' },
  Profiles:            { module: 'Admin',      displayName: 'Profiles',               url: '/admin/profiles',                description: 'Permission profiles' },
  RiskScoringMatrix:   { module: 'Admin',      displayName: 'Risk Scoring Matrix',    url: '/admin/risk-scoring-matrix',     description: 'Risk scoring matrix configuration' },
  HDSLibrary:          { module: 'Admin',      displayName: 'HDS Library',            url: '/admin/hds-library',             description: 'Design system' },
  Settings:            { module: 'Admin',      displayName: 'Settings',               url: '/admin/settings',                description: 'Application settings' },

  // ── MASTER DATA ──────────────────────────────────────────────────────────
  Formulas:            { module: 'MasterData', displayName: 'Formulas',               url: '/admin/formulas',                description: 'Computation library' },
  ProductivityNorms:   { module: 'MasterData', displayName: 'Productivity Norms',     url: '/admin/productivity-norms',      description: 'Crew & equipment rates' },
  WorkActivities:      { module: 'MasterData', displayName: 'Work Activities',        url: '/admin/work-activities',         description: 'Activity catalogue' },
  RiskLibrary:         { module: 'MasterData', displayName: 'Risk Library',           url: '/admin/risk-library',            description: 'Standard risks' },
  RiskCategories:      { module: 'MasterData', displayName: 'Risk Categories',        url: '/admin/risk-categories',         description: 'Risk taxonomy' },
  EmploymentTypes:     { module: 'MasterData', displayName: 'Employment Types',       url: '/admin/employment-types',        description: 'Contract / direct / SC' },
  SubContractors:      { module: 'MasterData', displayName: 'Sub-contractors',        url: '/admin/sub-contractors',         description: 'Vendor master' },
  Skills:              { module: 'MasterData', displayName: 'Skills',                 url: '/admin/skills',                  description: 'Trade & craft skills' },
  SkillLevels:         { module: 'MasterData', displayName: 'Skill Levels',           url: '/admin/skill-levels',            description: 'Proficiency tiers' },
  Grades:              { module: 'MasterData', displayName: 'Grades',                 url: '/admin/grades',                  description: 'Pay-grade master' },
  MaterialCategories:  { module: 'MasterData', displayName: 'Material Categories',    url: '/admin/material-categories',     description: 'Material taxonomy' },
  ProjectCategories:   { module: 'MasterData', displayName: 'Project Categories',     url: '/admin/project-categories',      description: 'Project taxonomy' },
  ResourceTypes:       { module: 'MasterData', displayName: 'Resource Types',         url: '/admin/resource-types',          description: 'Resource taxonomy' },
  ResourceRoles:       { module: 'MasterData', displayName: 'Resource Roles',         url: '/admin/resource-roles',          description: 'Role assignments' },
};

export const allPageNames = Object.keys(navigationMap);
