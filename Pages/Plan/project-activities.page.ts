import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectActivitiesPage extends BasePage {
  // ── Project header ─────────────────────────────────────────────────────────
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbActivities: Locator;

  // ── Tab navigation ─────────────────────────────────────────────────────────
  readonly activitiesTab: Locator;

  // ── Activities list header ─────────────────────────────────────────────────
  readonly activitiesHeading: Locator;
  readonly activitiesSubtitle: Locator;

  // ── Main toolbar ───────────────────────────────────────────────────────────
  readonly assignSupervisorButton: Locator;
  readonly generateWithAiButton: Locator;
  readonly newActivityButton: Locator;

  // ── Filter / view bar ─────────────────────────────────────────────────────
  readonly runScheduleButton: Locator;
  readonly allActivitiesFilter: Locator;
  readonly fourWeekLookAheadFilter: Locator;
  readonly thirteenWeekLookAheadFilter: Locator;
  readonly listViewButton: Locator;
  readonly wbsTreeViewButton: Locator;
  readonly ganttViewButton: Locator;
  readonly networkViewButton: Locator;

  // ── Activities table (List / WBS Tree views) ───────────────────────────────
  readonly activitiesTable: Locator;
  readonly activitiesTableHeaders: Locator;
  readonly activitiesTableRows: Locator;
  readonly startActivityButtons: Locator;
  readonly completeActivityButtons: Locator;
  readonly viewActivityLinks: Locator;

  // ── Gantt view ─────────────────────────────────────────────────────────────
  readonly ganttProgressSpotlightStartInput: Locator;
  readonly ganttProgressSpotlightEndInput: Locator;
  readonly ganttZoomSlider: Locator;

  // ── Network view ───────────────────────────────────────────────────────────
  readonly manageRelationshipsButton: Locator;

  // ── Generate Activities with AI dialog ────────────────────────────────────
  readonly generateActivitiesAiDialog: Locator;
  readonly generateActivitiesAiHeading: Locator;
  readonly generateActivitiesAiCloseButton: Locator;
  readonly activitiesAiFromScratchButton: Locator;
  readonly activitiesAiFromDocumentButton: Locator;
  // From-scratch fields
  readonly activitiesAiDescriptionTextarea: Locator;
  readonly activitiesAiAdditionalContextTextarea: Locator;
  readonly aiTargetActivityCountInput: Locator;
  readonly aiDefaultDurationInput: Locator;
  readonly aiCancelButton: Locator;
  readonly aiGenerateButton: Locator;
  // From-document fields
  readonly aiDocumentUploadInput: Locator;
  readonly aiGenerateFromDocumentButton: Locator;

  // ── Assign Supervisor dialog ───────────────────────────────────────────────
  readonly assignSupervisorDialog: Locator;
  readonly assignSupervisorDialogHeading: Locator;
  readonly closeDrawerButton: Locator;
  readonly supervisorFilterInput: Locator;
  readonly activitySearchInSupervisorDialog: Locator;
  readonly selectAllShownButton: Locator;
  // Tabs include counts ("All 1") — match by prefix with regex
  readonly assignAllTab: Locator;
  readonly assignUnassignedTab: Locator;
  readonly assignHasSupervisorTab: Locator;
  readonly saveAssignSupervisorButton: Locator;
  readonly cancelAssignSupervisorButton: Locator;

  // ── New Activity form (URL: /projects/{id}/activities/new) ─────────────────
  readonly newActivityHeading: Locator;
  readonly newActivitySubtitle: Locator;
  readonly activityCodeInput: Locator;
  readonly activityNameInput: Locator;
  readonly activityTypeSelect: Locator;
  readonly durationTypeSelect: Locator;
  readonly percentCompleteTypeSelect: Locator;
  readonly durationInput: Locator;
  readonly wbsNodePicker: Locator;
  readonly supervisorPicker: Locator;
  readonly plannedStartDateInput: Locator;
  readonly plannedFinishDateInput: Locator;
  readonly workActivityMasterPicker: Locator;
  readonly createNewWorkActivityMasterButton: Locator;
  readonly calendarSelect: Locator;
  readonly preliminaryItemCheckbox: Locator;
  readonly createActivityButton: Locator;
  readonly cancelButton: Locator;

  // ── Activity detail page — header ──────────────────────────────────────────
  readonly activityDetailCode: Locator;
  readonly activityDetailName: Locator;
  readonly draftBadge: Locator;
  readonly lockButton: Locator;
  readonly editActivityButton: Locator;
  // Draft banner
  readonly draftBannerText: Locator;

  // ── Activity detail page — stats cards ────────────────────────────────────
  readonly statusLabel: Locator;
  readonly activityStatusValue: Locator;
  readonly activityPercentComplete: Locator;
  readonly activityDuration: Locator;
  readonly remainingLabel: Locator;
  readonly totalFloatLabel: Locator;
  readonly slackLabel: Locator;
  readonly freeFloatLabel: Locator;
  readonly criticalLabel: Locator;

  // ── Activity detail page — supervisor ─────────────────────────────────────
  readonly supervisorLabel: Locator;
  readonly supervisorChangeButton: Locator;

  // ── Activity detail page — Dates section ──────────────────────────────────
  readonly datesHeading: Locator;
  readonly plannedStartLabel: Locator;
  readonly plannedFinishLabel: Locator;
  readonly earlyStartLabel: Locator;
  readonly earlyFinishLabel: Locator;
  readonly lateStartLabel: Locator;
  readonly lateFinishLabel: Locator;
  readonly actualStartLabel: Locator;
  readonly actualFinishLabel: Locator;

  // ── Activity detail page — Resource Demand section ────────────────────────
  readonly resourceDemandHeading: Locator;
  readonly recomputeResourceButton: Locator;
  readonly manpowerRequirementsHeading: Locator;
  readonly manpowerRoleSelect: Locator;
  readonly equipmentRequirementsHeading: Locator;
  readonly equipmentTypeSelect: Locator;
  readonly materialRequirementsHeading: Locator;
  readonly materialTypeSelect: Locator;
  readonly subContractorRequirementsHeading: Locator;
  readonly subContractorPicker: Locator;
  readonly resourcePlanHeading: Locator;

  // ── Activity detail page — other sections ─────────────────────────────────
  readonly costAccountHeading: Locator;
  readonly costAndEarnedValueHeading: Locator;
  readonly stepsHeading: Locator;
  readonly addStepButton: Locator;
  readonly workActivityMasterHeading: Locator;
  readonly calendarHeading: Locator;

  // ── Activity detail page — Dependencies section ───────────────────────────
  readonly dependenciesHeading: Locator;
  readonly predecessorsHeading: Locator;
  readonly successorsHeading: Locator;
  readonly addPredecessorButton: Locator;
  readonly addSuccessorButton: Locator;

  // ── Backward-compat aliases ────────────────────────────────────────────────
  readonly addActivityButton: Locator;
  readonly importButton: Locator;
  readonly searchInput: Locator;
  readonly activityCodeHeading: Locator;
  readonly activityNameSubtitle: Locator;
  readonly lockedBannerText: Locator;
  readonly createDprButton: Locator;
  readonly unlockButton: Locator;
  // Legacy section aliases
  readonly activityDatesSection: Locator;
  readonly resourceDemandSection: Locator;
  readonly stepsSection: Locator;
  readonly dependenciesSection: Locator;
  // draftButton was incorrectly typed as a button — kept as alias to draftBadge
  readonly draftButton: Locator;

  constructor(page: Page) {
    super(page);

    // Project header
    this.projectName          = page.locator('h1').first();
    this.projectCode          = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs
    this.breadcrumbProjects   = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbActivities = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('Activities');

    // Tab navigation
    this.activitiesTab = page.getByRole('button', { name: 'Activities', exact: true });

    // Activities list header
    this.activitiesHeading  = page.getByRole('heading', { name: 'Activities', level: 1 });
    this.activitiesSubtitle = page.locator('p').filter({ hasText: 'View and manage project activities' });

    // Main toolbar
    this.assignSupervisorButton = page.getByRole('button', { name: 'Assign Supervisor' });
    this.generateWithAiButton   = page.getByRole('button', { name: 'Generate with AI' });
    this.newActivityButton      = page.getByRole('button', { name: 'New Activity' });

    // Filter / view bar
    this.runScheduleButton            = page.getByRole('button', { name: 'Run Schedule' });
    this.allActivitiesFilter          = page.getByRole('button', { name: 'All Activities' });
    this.fourWeekLookAheadFilter      = page.getByRole('button', { name: '4-Week Look-Ahead' });
    this.thirteenWeekLookAheadFilter  = page.getByRole('button', { name: '13-Week Look-Ahead' });
    this.listViewButton               = page.getByRole('button', { name: 'List', exact: true });
    this.wbsTreeViewButton            = page.getByRole('button', { name: 'WBS Tree' });
    this.ganttViewButton              = page.getByRole('button', { name: 'Gantt', exact: true });
    this.networkViewButton            = page.getByRole('button', { name: 'Network', exact: true });

    // Activities table
    this.activitiesTable        = page.getByRole('table');
    this.activitiesTableHeaders = page.locator('table thead th');
    this.activitiesTableRows    = page.locator('table tbody tr').filter({ has: page.getByRole('button', { name: 'Start' }) });
    this.startActivityButtons   = page.getByRole('button', { name: 'Start' });
    this.completeActivityButtons = page.getByRole('button', { name: 'Complete' });
    this.viewActivityLinks      = page.getByRole('link', { name: 'View' });

    // Gantt view
    this.ganttProgressSpotlightStartInput = page.locator('input[type="date"][placeholder="Start"]');
    this.ganttProgressSpotlightEndInput   = page.locator('input[type="date"][placeholder="End"]');
    this.ganttZoomSlider                  = page.locator('input[type="range"]');

    // Network view
    this.manageRelationshipsButton = page.getByRole('button', { name: 'Manage Relationships' });

    // Generate Activities with AI dialog
    this.generateActivitiesAiDialog        = page.locator('[role="dialog"]').filter({
      has: page.getByRole('heading', { name: 'Generate Activities with AI' }),
    });
    this.generateActivitiesAiHeading       = this.generateActivitiesAiDialog.getByRole('heading', { name: 'Generate Activities with AI' });
    this.generateActivitiesAiCloseButton   = this.generateActivitiesAiDialog.getByRole('button', { name: 'Close' });
    this.activitiesAiFromScratchButton     = this.generateActivitiesAiDialog.getByRole('button', { name: 'From scratch' });
    this.activitiesAiFromDocumentButton    = this.generateActivitiesAiDialog.getByRole('button', { name: 'From document', exact: true });
    this.activitiesAiDescriptionTextarea   = this.generateActivitiesAiDialog.getByRole('textbox').first();
    this.activitiesAiAdditionalContextTextarea = this.generateActivitiesAiDialog.getByRole('textbox').last();
    this.aiTargetActivityCountInput        = this.generateActivitiesAiDialog.getByRole('spinbutton').first();
    this.aiDefaultDurationInput            = this.generateActivitiesAiDialog.getByRole('spinbutton').last();
    this.aiCancelButton                    = this.generateActivitiesAiDialog.getByRole('button', { name: 'Cancel' });
    this.aiGenerateButton                  = this.generateActivitiesAiDialog.getByRole('button', { name: 'Generate', exact: true });
    this.aiDocumentUploadInput             = this.generateActivitiesAiDialog.locator('input[type="file"]');
    this.aiGenerateFromDocumentButton      = this.generateActivitiesAiDialog.getByRole('button', { name: 'Generate from document' });

    // Assign Supervisor dialog — role="dialog" name is "Bulk assign supervisor"
    this.assignSupervisorDialog         = page.getByRole('dialog', { name: 'Bulk assign supervisor' });
    this.assignSupervisorDialogHeading  = this.assignSupervisorDialog.getByRole('heading', { name: 'Assign Supervisor' });
    this.closeDrawerButton              = this.assignSupervisorDialog.getByRole('button', { name: 'Close drawer' });
    this.supervisorFilterInput          = this.assignSupervisorDialog.getByPlaceholder('Filter by name, code, role…');
    this.activitySearchInSupervisorDialog = this.assignSupervisorDialog.getByPlaceholder('Search activity by code or name…');
    this.selectAllShownButton           = this.assignSupervisorDialog.getByRole('button', { name: 'Select all shown' });
    this.assignAllTab                   = this.assignSupervisorDialog.getByRole('button', { name: /^All/ });
    this.assignUnassignedTab            = this.assignSupervisorDialog.getByRole('button', { name: /^Unassigned/ });
    this.assignHasSupervisorTab         = this.assignSupervisorDialog.getByRole('button', { name: /^Has supervisor/ });
    this.saveAssignSupervisorButton     = this.assignSupervisorDialog.getByRole('button', { name: 'Save' });
    this.cancelAssignSupervisorButton   = this.assignSupervisorDialog.getByRole('button', { name: 'Cancel' });

    // New Activity form
    this.newActivityHeading              = page.getByRole('heading', { name: 'New Activity', level: 1 });
    this.newActivitySubtitle             = page.locator('p').filter({ hasText: 'Create a new activity for this project' });
    this.activityCodeInput               = page.getByPlaceholder('e.g., ACT-001');
    this.activityNameInput               = page.getByPlaceholder('e.g., Design Phase');
    this.activityTypeSelect              = page.locator('*').filter({ hasText: /^Activity Type$/ }).first().locator('xpath=..').getByRole('combobox');
    this.durationTypeSelect              = page.locator('*').filter({ hasText: /^Duration Type$/ }).first().locator('xpath=..').getByRole('combobox');
    this.percentCompleteTypeSelect       = page.locator('*').filter({ hasText: /^% Complete Type$/ }).first().locator('xpath=..').getByRole('combobox');
    this.durationInput                   = page.getByRole('spinbutton');
    this.wbsNodePicker                   = page.getByRole('button', { name: 'Search WBS nodes...' });
    this.supervisorPicker                = page.locator('*').filter({ hasText: /^Supervisor$/ }).first().locator('xpath=..').getByRole('button', { name: '— none —' });
    this.plannedStartDateInput           = page.locator('input[name="plannedStartDate"]');
    this.plannedFinishDateInput          = page.locator('input[name="plannedFinishDate"]');
    this.workActivityMasterPicker        = page.locator('*').filter({ hasText: /^Work Activity \(master\)$/ }).first().locator('xpath=..').getByRole('button', { name: '— none —' });
    this.createNewWorkActivityMasterButton = page.getByRole('button', { name: 'Create new master' });
    this.calendarSelect                  = page.locator('div').filter({ hasText: /^Calendar$/ }).first().locator('xpath=..').getByRole('combobox');
    this.preliminaryItemCheckbox         = page.getByRole('checkbox', { name: /Preliminary item/ });
    this.createActivityButton            = page.getByRole('button', { name: 'Create Activity' });
    this.cancelButton                    = page.getByRole('button', { name: 'Cancel' });

    // Activity detail — header
    // The detail page has a single h1 which is the activity code
    this.activityDetailCode  = page.locator('h1').first();
    this.activityDetailName  = page.locator('h1').first().locator('xpath=following-sibling::p').first();
    // Draft badge (status indicator next to Lock/Edit buttons — NOT a button)
    this.draftBadge          = page.locator('*').filter({ hasText: /📝/ }).filter({ hasText: /Draft/ }).first();
    this.lockButton          = page.getByRole('button', { name: 'Lock' });
    this.editActivityButton  = page.getByRole('button', { name: 'Edit', exact: true });
    // Draft banner (the warning bar below header)
    this.draftBannerText     = page.getByText(/inputs are editable but DPRs can't be submitted/).first();

    // Activity detail — stats labels (paragraph labels for the stat cards)
    this.statusLabel          = page.locator('p').filter({ hasText: /^Status$/ }).first();
    this.activityStatusValue  = page.locator('p').filter({ hasText: /^Status$/ }).first().locator('xpath=following-sibling::p').first();
    this.activityPercentComplete = page.locator('p').filter({ hasText: /^% Complete$/ }).first();
    this.activityDuration     = page.locator('p').filter({ hasText: /^Duration$/ }).first();
    this.remainingLabel       = page.locator('p').filter({ hasText: /^Remaining$/ }).first();
    this.totalFloatLabel      = page.locator('p').filter({ hasText: /^Total Float$/ }).first();
    this.slackLabel           = page.locator('p').filter({ hasText: /^Slack$/ }).first();
    this.freeFloatLabel       = page.locator('p').filter({ hasText: /^Free Float$/ }).first();
    this.criticalLabel        = page.locator('p').filter({ hasText: /^Critical$/ }).first();

    // Activity detail — supervisor
    this.supervisorLabel        = page.locator('p').filter({ hasText: /^Supervisor$/ }).first();
    this.supervisorChangeButton = page.getByRole('button', { name: 'Change' });

    // Activity detail — Dates section headings and field labels
    this.datesHeading        = page.getByRole('heading', { name: 'Dates', level: 3 });
    this.plannedStartLabel   = page.locator('*').filter({ hasText: /^Planned Start$/ }).first();
    this.plannedFinishLabel  = page.locator('*').filter({ hasText: /^Planned Finish$/ }).first();
    this.earlyStartLabel     = page.locator('*').filter({ hasText: /^Early Start$/ }).first();
    this.earlyFinishLabel    = page.locator('*').filter({ hasText: /^Early Finish$/ }).first();
    this.lateStartLabel      = page.locator('*').filter({ hasText: /^Late Start$/ }).first();
    this.lateFinishLabel     = page.locator('*').filter({ hasText: /^Late Finish$/ }).first();
    this.actualStartLabel    = page.locator('*').filter({ hasText: /^Actual Start$/ }).first();
    this.actualFinishLabel   = page.locator('*').filter({ hasText: /^Actual Finish$/ }).first();

    // Activity detail — Resource Demand section
    this.resourceDemandHeading           = page.getByRole('heading', { name: 'Resource Demand', level: 3 });
    this.recomputeResourceButton         = page.getByRole('button', { name: 'Recompute' });
    this.manpowerRequirementsHeading     = page.getByRole('heading', { name: 'Manpower Requirements', level: 4 });
    this.manpowerRoleSelect              = page.getByRole('combobox', { name: 'Role' });
    this.equipmentRequirementsHeading    = page.getByRole('heading', { name: 'Equipment Requirements', level: 4 });
    this.equipmentTypeSelect             = page.getByRole('combobox', { name: 'Equipment' });
    this.materialRequirementsHeading     = page.getByRole('heading', { name: 'Material Requirements', level: 4 });
    this.materialTypeSelect              = page.getByRole('combobox', { name: 'Material' });
    this.subContractorRequirementsHeading = page.getByRole('heading', { name: 'Sub-Contractor Requirements', level: 4 });
    this.subContractorPicker             = page.getByRole('button', { name: 'Sub-Contractor' });
    this.resourcePlanHeading             = page.getByRole('heading', { name: 'Resource Plan', level: 3 });

    // Activity detail — remaining sections
    this.costAccountHeading          = page.getByRole('heading', { name: 'Cost Account', level: 3 });
    this.costAndEarnedValueHeading   = page.getByRole('heading', { name: 'Cost & Earned Value', level: 3 });
    this.stepsHeading                = page.getByRole('heading', { name: 'Steps', level: 3 });
    this.addStepButton               = page.getByRole('button', { name: '+ Add Step' });
    this.workActivityMasterHeading   = page.getByRole('heading', { name: 'Work Activity (master)', level: 3 });
    this.calendarHeading             = page.getByRole('heading', { name: 'Calendar', level: 3 });

    // Activity detail — Dependencies section
    this.dependenciesHeading   = page.getByRole('heading', { name: 'Dependencies', level: 3 });
    this.predecessorsHeading   = page.getByRole('heading', { name: /^Predecessors/, level: 4 });
    this.successorsHeading     = page.getByRole('heading', { name: /^Successors/, level: 4 });
    this.addPredecessorButton  = page.locator('div').filter({ hasText: /Predecessors/ }).getByRole('button', { name: 'Add' }).first();
    this.addSuccessorButton    = page.locator('div').filter({ hasText: /Successors/ }).getByRole('button', { name: 'Add' }).first();

    // Backward-compat aliases
    this.addActivityButton     = this.newActivityButton;
    this.importButton          = this.generateWithAiButton;
    this.searchInput           = page.locator('input[placeholder*="Search" i], input[placeholder*="filter" i], input[type="search"]').first();
    this.activityCodeHeading   = this.activityDetailCode;
    this.activityNameSubtitle  = this.activityDetailName;
    this.lockedBannerText      = page.locator('p').filter({ hasText: /locked/i }).first();
    this.createDprButton       = page.getByRole('button', { name: 'Create DPR' });
    this.unlockButton          = page.getByRole('button', { name: 'Unlock' });
    // Legacy section aliases (now use heading locators)
    this.activityDatesSection  = this.datesHeading;
    this.resourceDemandSection = this.resourceDemandHeading;
    this.stepsSection          = this.stepsHeading;
    this.dependenciesSection   = this.dependenciesHeading;
    // draftButton was wrong (not a button) — alias to draftBadge
    this.draftButton           = this.draftBadge;
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/activities`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.activitiesTable.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToNewActivity(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/activities/new`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.newActivityHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToActivityDetail(projectId: string, activityId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/activities/${activityId}`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.editActivityButton.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Page element verifications ─────────────────────────────────────────────

  async verifyActivitiesTabActive(): Promise<void> {
    await this.verifyElementVisible(this.activitiesTab);
  }

  async verifyActivitiesPageElements(): Promise<void> {
    await this.verifyElementVisible(this.activitiesHeading);
    await this.verifyElementVisible(this.activitiesSubtitle);
    await this.verifyElementVisible(this.assignSupervisorButton);
    await this.verifyElementVisible(this.generateWithAiButton);
    await this.verifyElementVisible(this.newActivityButton);
  }

  async verifyFilterBar(): Promise<void> {
    await this.verifyElementVisible(this.runScheduleButton);
    await this.verifyElementVisible(this.allActivitiesFilter);
    await this.verifyElementVisible(this.fourWeekLookAheadFilter);
    await this.verifyElementVisible(this.thirteenWeekLookAheadFilter);
  }

  async verifyViewToggleButtons(): Promise<void> {
    await this.verifyElementVisible(this.listViewButton);
    await this.verifyElementVisible(this.wbsTreeViewButton);
    await this.verifyElementVisible(this.ganttViewButton);
    await this.verifyElementVisible(this.networkViewButton);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  // ── View switching ─────────────────────────────────────────────────────────

  async switchToListView(): Promise<void> {
    await this.listViewButton.dispatchEvent('click');
    await this.activitiesTable.waitFor({ state: 'visible', timeout: 10000 });
  }

  async switchToWbsTreeView(): Promise<void> {
    await this.wbsTreeViewButton.dispatchEvent('click');
    await this.activitiesTable.waitFor({ state: 'visible', timeout: 10000 });
  }

  async switchToGanttView(): Promise<void> {
    await this.ganttViewButton.dispatchEvent('click');
    await this.ganttZoomSlider.waitFor({ state: 'visible', timeout: 10000 });
  }

  async switchToNetworkView(): Promise<void> {
    await this.networkViewButton.dispatchEvent('click');
    await this.manageRelationshipsButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async filterAllActivities(): Promise<void> {
    await this.allActivitiesFilter.dispatchEvent('click');
  }

  async filterFourWeekLookAhead(): Promise<void> {
    await this.fourWeekLookAheadFilter.dispatchEvent('click');
  }

  async filterThirteenWeekLookAhead(): Promise<void> {
    await this.thirteenWeekLookAheadFilter.dispatchEvent('click');
  }

  // ── Table helpers ──────────────────────────────────────────────────────────

  getActivityRowByCode(code: string): Locator {
    return this.page.locator('table tbody tr').filter({ hasText: code });
  }

  async getActivityRowCount(): Promise<number> {
    return await this.activitiesTableRows.count();
  }

  async verifyActivityInTable(code: string): Promise<void> {
    await expect(this.getActivityRowByCode(code)).toBeVisible({ timeout: 10000 });
  }

  async verifyActivityNotInTable(code: string): Promise<void> {
    await expect(this.getActivityRowByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  async clickStartActivityByCode(code: string): Promise<void> {
    await this.getActivityRowByCode(code).getByRole('button', { name: 'Start' }).dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickCompleteActivityByCode(code: string): Promise<void> {
    await this.getActivityRowByCode(code).getByRole('button', { name: 'Complete' }).dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickViewActivityByCode(code: string): Promise<void> {
    await this.getActivityRowByCode(code).getByRole('link', { name: 'View' }).click();
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async startActivityByIndex(index: number = 0): Promise<void> {
    await this.startActivityButtons.nth(index).dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async completeActivityByIndex(index: number = 0): Promise<void> {
    await this.completeActivityButtons.nth(index).dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async viewActivityByIndex(index: number = 0): Promise<void> {
    await this.viewActivityLinks.nth(index).click();
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Main toolbar actions ───────────────────────────────────────────────────

  async clickNewActivity(): Promise<void> {
    await this.newActivityButton.dispatchEvent('click');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async clickRunSchedule(): Promise<void> {
    await this.runScheduleButton.dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── New Activity form ──────────────────────────────────────────────────────

  async verifyNewActivityFormElements(): Promise<void> {
    await this.verifyElementVisible(this.newActivityHeading);
    await this.verifyElementVisible(this.newActivitySubtitle);
    await this.verifyElementVisible(this.activityCodeInput);
    await this.verifyElementVisible(this.activityNameInput);
    await this.verifyElementVisible(this.activityTypeSelect);
    await this.verifyElementVisible(this.durationTypeSelect);
    await this.verifyElementVisible(this.percentCompleteTypeSelect);
    await this.verifyElementVisible(this.durationInput);
    await this.verifyElementVisible(this.wbsNodePicker);
    await this.verifyElementVisible(this.createActivityButton);
    await this.verifyElementVisible(this.cancelButton);
  }

  async fillNewActivityForm(data: {
    code: string;
    name: string;
    activityType?: string;
    durationType?: string;
    percentCompleteType?: string;
    duration?: number;
    plannedStart?: string;
    plannedFinish?: string;
    calendar?: string;
  }): Promise<void> {
    await this.fill(this.activityCodeInput, data.code);
    await this.fill(this.activityNameInput, data.name);
    if (data.activityType)         await this.selectOption(this.activityTypeSelect, data.activityType);
    if (data.durationType)         await this.selectOption(this.durationTypeSelect, data.durationType);
    if (data.percentCompleteType)  await this.selectOption(this.percentCompleteTypeSelect, data.percentCompleteType);
    if (data.duration !== undefined) await this.durationInput.fill(String(data.duration));
    if (data.plannedStart)         await this.fill(this.plannedStartDateInput, data.plannedStart);
    if (data.plannedFinish)        await this.fill(this.plannedFinishDateInput, data.plannedFinish);
    if (data.calendar)             await this.selectOption(this.calendarSelect, data.calendar);
  }

  async selectWbsNode(): Promise<void> {
    await this.wbsNodePicker.dispatchEvent('click');
  }

  async selectFirstAvailableWbsNode(): Promise<void> {
    await this.wbsNodePicker.dispatchEvent('click');
    await this.page.waitForTimeout(600);
    // Dropdown items render as plain divs/li with no consistent ARIA role —
    // keyboard navigation is the most reliable way to select the first option.
    await this.page.keyboard.press('ArrowDown');
    await this.page.waitForTimeout(200);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(400);
  }

  async submitNewActivityForm(): Promise<void> {
    await this.createActivityButton.dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelNewActivityForm(): Promise<void> {
    await this.cancelButton.dispatchEvent('click');
  }

  // ── Generate Activities with AI dialog ────────────────────────────────────

  async openGenerateActivitiesAiDialog(): Promise<void> {
    await this.generateWithAiButton.dispatchEvent('click');
    await this.generateActivitiesAiDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyGenerateActivitiesAiDialogOpen(): Promise<void> {
    await this.verifyElementVisible(this.generateActivitiesAiHeading);
    await this.verifyElementVisible(this.activitiesAiFromScratchButton);
    await this.verifyElementVisible(this.activitiesAiFromDocumentButton);
  }

  async switchToAiFromScratchTab(): Promise<void> {
    await this.activitiesAiFromScratchButton.dispatchEvent('click');
    await this.activitiesAiDescriptionTextarea.waitFor({ state: 'visible', timeout: 5000 });
  }

  async switchToAiFromDocumentTab(): Promise<void> {
    await this.activitiesAiFromDocumentButton.dispatchEvent('click');
    await this.aiDocumentUploadInput.waitFor({ state: 'attached', timeout: 5000 });
  }

  async verifyActivitiesAiFromScratchElements(): Promise<void> {
    await this.verifyElementVisible(this.activitiesAiDescriptionTextarea);
    await this.verifyElementVisible(this.activitiesAiAdditionalContextTextarea);
    await this.verifyElementVisible(this.aiTargetActivityCountInput);
    await this.verifyElementVisible(this.aiDefaultDurationInput);
    await this.verifyElementVisible(this.aiCancelButton);
    await this.verifyElementVisible(this.aiGenerateButton);
  }

  async verifyActivitiesAiFromDocumentElements(): Promise<void> {
    await this.verifyElementVisible(this.aiGenerateFromDocumentButton);
    await this.verifyElementVisible(this.aiCancelButton);
  }

  async cancelGenerateActivitiesAiDialog(): Promise<void> {
    await this.aiCancelButton.dispatchEvent('click');
    await this.generateActivitiesAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async closeGenerateActivitiesAiDialog(): Promise<void> {
    await this.generateActivitiesAiCloseButton.dispatchEvent('click');
    await this.generateActivitiesAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  // ── Assign Supervisor dialog ───────────────────────────────────────────────

  async openAssignSupervisorDialog(): Promise<void> {
    await this.assignSupervisorButton.dispatchEvent('click');
    await this.assignSupervisorDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAssignSupervisorDialogOpen(): Promise<void> {
    await this.verifyElementVisible(this.assignSupervisorDialogHeading);
    await this.verifyElementVisible(this.supervisorFilterInput);
    await this.verifyElementVisible(this.activitySearchInSupervisorDialog);
    await this.verifyElementVisible(this.assignAllTab);
    await this.verifyElementVisible(this.assignUnassignedTab);
    await this.verifyElementVisible(this.assignHasSupervisorTab);
    await this.verifyElementVisible(this.selectAllShownButton);
    await this.verifyElementVisible(this.saveAssignSupervisorButton);
    await this.verifyElementVisible(this.cancelAssignSupervisorButton);
  }

  async closeAssignSupervisorDialog(): Promise<void> {
    await this.closeDrawerButton.dispatchEvent('click');
    await this.assignSupervisorDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async cancelAssignSupervisor(): Promise<void> {
    await this.cancelAssignSupervisorButton.dispatchEvent('click');
    await this.assignSupervisorDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async saveAssignSupervisor(): Promise<void> {
    await this.saveAssignSupervisorButton.dispatchEvent('click');
    await this.assignSupervisorDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  // ── Activity detail page ───────────────────────────────────────────────────

  async verifyActivityDetailHeader(): Promise<void> {
    await this.verifyElementVisible(this.activityDetailCode);
    await this.verifyElementVisible(this.activityDetailName);
    await this.verifyElementVisible(this.draftBadge);
    await this.verifyElementVisible(this.lockButton);
    await this.verifyElementVisible(this.editActivityButton);
    await this.verifyElementVisible(this.draftBannerText);
  }

  async verifyActivityStatsCards(): Promise<void> {
    await this.verifyElementVisible(this.statusLabel);
    await this.verifyElementVisible(this.activityPercentComplete);
    await this.verifyElementVisible(this.activityDuration);
    await this.verifyElementVisible(this.remainingLabel);
    await this.verifyElementVisible(this.totalFloatLabel);
    await this.verifyElementVisible(this.slackLabel);
    await this.verifyElementVisible(this.freeFloatLabel);
    await this.verifyElementVisible(this.criticalLabel);
  }

  async verifyActivityDatesSection(): Promise<void> {
    await this.verifyElementVisible(this.datesHeading);
    await this.verifyElementVisible(this.plannedStartLabel);
    await this.verifyElementVisible(this.plannedFinishLabel);
    await this.verifyElementVisible(this.earlyStartLabel);
    await this.verifyElementVisible(this.earlyFinishLabel);
    await this.verifyElementVisible(this.lateStartLabel);
    await this.verifyElementVisible(this.lateFinishLabel);
    await this.verifyElementVisible(this.actualStartLabel);
    await this.verifyElementVisible(this.actualFinishLabel);
  }

  async verifyResourceDemandSection(): Promise<void> {
    await this.verifyElementVisible(this.resourceDemandHeading);
    await this.verifyElementVisible(this.recomputeResourceButton);
    await this.verifyElementVisible(this.manpowerRequirementsHeading);
    await this.verifyElementVisible(this.manpowerRoleSelect);
    await this.verifyElementVisible(this.equipmentRequirementsHeading);
    await this.verifyElementVisible(this.equipmentTypeSelect);
    await this.verifyElementVisible(this.materialRequirementsHeading);
    await this.verifyElementVisible(this.materialTypeSelect);
    await this.verifyElementVisible(this.subContractorRequirementsHeading);
    await this.verifyElementVisible(this.subContractorPicker);
    await this.verifyElementVisible(this.resourcePlanHeading);
  }

  async verifyActivityDependenciesSection(): Promise<void> {
    await this.verifyElementVisible(this.dependenciesHeading);
    await this.verifyElementVisible(this.predecessorsHeading);
    await this.verifyElementVisible(this.addPredecessorButton);
    await this.verifyElementVisible(this.successorsHeading);
    await this.verifyElementVisible(this.addSuccessorButton);
  }

  async verifyActivityDetailPage(): Promise<void> {
    await this.verifyElementVisible(this.editActivityButton);
    await this.verifyElementVisible(this.datesHeading);
    await this.verifyElementVisible(this.resourceDemandHeading);
    await this.verifyElementVisible(this.stepsHeading);
    await this.verifyElementVisible(this.dependenciesHeading);
  }

  async verifyActivityDetailElements(): Promise<void> {
    await this.verifyElementVisible(this.editActivityButton);
    await this.verifyElementVisible(this.datesHeading);
    await this.verifyElementVisible(this.resourceDemandHeading);
    await this.verifyElementVisible(this.recomputeResourceButton);
    await this.verifyElementVisible(this.stepsHeading);
    await this.verifyElementVisible(this.addStepButton);
    await this.verifyElementVisible(this.dependenciesHeading);
    await this.verifyElementVisible(this.addPredecessorButton);
    await this.verifyElementVisible(this.addSuccessorButton);
  }

  async clickLockActivity(): Promise<void> {
    await this.lockButton.dispatchEvent('click');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickEditActivity(): Promise<void> {
    await this.editActivityButton.dispatchEvent('click');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }
}