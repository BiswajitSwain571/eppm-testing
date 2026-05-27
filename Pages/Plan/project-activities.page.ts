import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectActivitiesPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Tab navigation
  readonly activitiesTab: Locator;

  // ── Activities list header
  readonly activitiesHeading: Locator;
  readonly activitiesSubtitle: Locator;

  // ── Toolbar
  readonly assignSupervisorButton: Locator;
  readonly generateWithAiButton: Locator;
  readonly newActivityButton: Locator;

  // ── Filter / view bar
  readonly runScheduleButton: Locator;
  readonly allActivitiesFilter: Locator;
  readonly fourWeekLookAheadFilter: Locator;
  readonly thirteenWeekLookAheadFilter: Locator;
  readonly listViewButton: Locator;
  readonly wbsTreeViewButton: Locator;

  // ── Activities table
  readonly activitiesTable: Locator;
  readonly activitiesTableRows: Locator;
  readonly startActivityButtons: Locator;
  readonly completeActivityButtons: Locator;
  readonly viewActivityLinks: Locator;

  // ── Aliases (backward compatibility)
  readonly addActivityButton: Locator;
  readonly importButton: Locator;
  readonly searchInput: Locator;

  // ── Generate Activities with AI dialog
  readonly generateActivitiesAiDialog: Locator;
  readonly generateActivitiesAiHeading: Locator;
  readonly generateActivitiesAiCloseButton: Locator;
  readonly activitiesAiFromScratchButton: Locator;
  readonly activitiesAiFromDocumentButton: Locator;
  readonly activitiesAiDescriptionTextarea: Locator;
  readonly activitiesAiAdditionalContextTextarea: Locator;
  readonly aiTargetActivityCountInput: Locator;
  readonly aiDefaultDurationInput: Locator;
  readonly aiCancelButton: Locator;
  readonly aiGenerateButton: Locator;
  readonly aiGenerateFromDocumentButton: Locator;

  // ── Assign Supervisor dialog
  readonly assignSupervisorDialog: Locator;
  readonly assignSupervisorDialogHeading: Locator;
  readonly assignAllTab: Locator;
  readonly assignUnassignedTab: Locator;
  readonly assignHasSupervisorTab: Locator;
  readonly selectAllShownButton: Locator;
  readonly saveAssignSupervisorButton: Locator;
  readonly cancelAssignSupervisorButton: Locator;

  // ── Activity detail page (full-page view: /projects/{id}/activities/{activityId})
  readonly activityCodeHeading: Locator;
  readonly activityNameSubtitle: Locator;
  readonly lockedBannerText: Locator;
  readonly createDprButton: Locator;
  readonly unlockButton: Locator;
  readonly editActivityButton: Locator;
  readonly activityDatesSection: Locator;
  readonly resourceDemandSection: Locator;
  readonly recomputeResourceButton: Locator;
  readonly stepsSection: Locator;
  readonly addStepButton: Locator;
  readonly dependenciesSection: Locator;

  // ── New Activity form  (URL: /projects/{id}/activities/new)
  readonly newActivityHeading: Locator;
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
  readonly createActivityButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Tab navigation
    this.activitiesTab = page.getByRole('button', { name: 'Activities', exact: true });

    // Activities list header
    this.activitiesHeading = page.getByRole('heading', { name: 'Activities', level: 1 });
    this.activitiesSubtitle = page.locator('p').filter({ hasText: 'View and manage project activities' });

    // Toolbar
    this.assignSupervisorButton = page.getByRole('button', { name: 'Assign Supervisor' });
    this.generateWithAiButton = page.getByRole('button', { name: 'Generate with AI' });
    this.newActivityButton = page.getByRole('button', { name: 'New Activity' });

    // Filter / view bar
    this.runScheduleButton = page.getByRole('button', { name: 'Run Schedule' });
    this.allActivitiesFilter = page.getByRole('button', { name: 'All Activities' });
    this.fourWeekLookAheadFilter = page.getByRole('button', { name: '4-Week Look-Ahead' });
    this.thirteenWeekLookAheadFilter = page.getByRole('button', { name: '13-Week Look-Ahead' });
    this.listViewButton = page.getByRole('button', { name: 'List' });
    this.wbsTreeViewButton = page.getByRole('button', { name: 'WBS Tree' });

    // Activities table
    this.activitiesTable = page.getByRole('table');
    this.activitiesTableRows = page.locator('table tbody tr').filter({ has: page.getByRole('button', { name: 'Start' }) });
    this.startActivityButtons = page.getByRole('button', { name: 'Start' });
    this.completeActivityButtons = page.getByRole('button', { name: 'Complete' });
    this.viewActivityLinks = page.getByRole('link', { name: 'View' });

    // New Activity form fields
    this.newActivityHeading = page.getByRole('heading', { name: 'New Activity', level: 1 });
    this.activityCodeInput = page.getByRole('textbox', { name: 'e.g., ACT-001' });
    this.activityNameInput = page.getByRole('textbox', { name: 'e.g., Design Phase' });
    this.activityTypeSelect = page.getByText('Activity Type').locator('xpath=..').getByRole('combobox');
    this.durationTypeSelect = page.getByText('Duration Type').locator('xpath=..').getByRole('combobox');
    this.percentCompleteTypeSelect = page.getByText('% Complete Type').locator('xpath=..').getByRole('combobox');
    this.durationInput = page.getByRole('spinbutton');
    this.wbsNodePicker = page.getByRole('button', { name: 'Search WBS nodes...' });
    this.supervisorPicker = page.getByText('Supervisor').locator('xpath=..').getByRole('button', { name: '— none —' });
    this.plannedStartDateInput = page.getByText('Planned Start Date').locator('xpath=..').getByRole('textbox');
    this.plannedFinishDateInput = page.getByText('Planned Finish Date').locator('xpath=..').getByRole('textbox');
    this.workActivityMasterPicker = page.getByText('Work Activity (master)').locator('xpath=..').getByRole('button', { name: '— none —' });
    this.createNewWorkActivityMasterButton = page.getByRole('button', { name: 'Create new master' });
    this.calendarSelect = page.getByText('Calendar').locator('xpath=..').getByRole('combobox');
    this.createActivityButton = page.getByRole('button', { name: 'Create Activity' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });

    // Aliases
    this.addActivityButton = this.newActivityButton;
    this.importButton = this.generateWithAiButton;
    this.searchInput = page.locator('input[placeholder*="Search" i], input[placeholder*="filter" i], input[type="search"]').first();

    // Generate Activities with AI dialog
    this.generateActivitiesAiDialog = page.getByRole('dialog', { name: 'Generate Activities with AI' });
    this.generateActivitiesAiHeading = this.generateActivitiesAiDialog.getByRole('heading', { name: 'Generate Activities with AI' });
    this.generateActivitiesAiCloseButton = this.generateActivitiesAiDialog.getByRole('button', { name: 'Close' });
    this.activitiesAiFromScratchButton = this.generateActivitiesAiDialog.getByRole('button', { name: 'From scratch' });
    this.activitiesAiFromDocumentButton = this.generateActivitiesAiDialog.getByRole('button', { name: 'From document' });
    this.activitiesAiDescriptionTextarea = this.generateActivitiesAiDialog.getByText('Description').locator('xpath=..').getByRole('textbox');
    this.activitiesAiAdditionalContextTextarea = this.generateActivitiesAiDialog.getByText('Additional context').locator('xpath=..').getByRole('textbox');
    this.aiTargetActivityCountInput = this.generateActivitiesAiDialog.getByText('Target Activity Count').locator('xpath=..').getByRole('spinbutton');
    this.aiDefaultDurationInput = this.generateActivitiesAiDialog.getByText('Default Duration').locator('xpath=..').getByRole('spinbutton');
    this.aiCancelButton = this.generateActivitiesAiDialog.getByRole('button', { name: 'Cancel' });
    this.aiGenerateButton = this.generateActivitiesAiDialog.getByRole('button', { name: 'Generate', exact: true });
    this.aiGenerateFromDocumentButton = this.generateActivitiesAiDialog.getByRole('button', { name: 'Generate from document' });

    // Assign Supervisor dialog
    this.assignSupervisorDialog = page.getByRole('dialog', { name: 'Assign Supervisor' });
    this.assignSupervisorDialogHeading = this.assignSupervisorDialog.getByRole('heading', { name: 'Assign Supervisor' });
    this.assignAllTab = this.assignSupervisorDialog.getByRole('button', { name: 'All', exact: true });
    this.assignUnassignedTab = this.assignSupervisorDialog.getByRole('button', { name: 'Unassigned', exact: true });
    this.assignHasSupervisorTab = this.assignSupervisorDialog.getByRole('button', { name: 'Has supervisor', exact: true });
    this.selectAllShownButton = this.assignSupervisorDialog.getByRole('button', { name: 'Select all shown' });
    this.saveAssignSupervisorButton = this.assignSupervisorDialog.getByRole('button', { name: 'Save' });
    this.cancelAssignSupervisorButton = this.assignSupervisorDialog.getByRole('button', { name: 'Cancel' });

    // Activity detail page
    this.activityCodeHeading = page.locator('h1').nth(1);
    this.activityNameSubtitle = page.locator('h1').nth(1).locator('xpath=following-sibling::p').first();
    this.lockedBannerText = page.locator('p').filter({ hasText: /locked/i }).first();
    this.createDprButton = page.getByRole('button', { name: 'Create DPR' });
    this.unlockButton = page.getByRole('button', { name: 'Unlock' });
    this.editActivityButton = page.getByRole('button', { name: 'Edit', exact: true });
    this.activityDatesSection = page.getByRole('heading', { name: 'Dates', level: 3 });
    this.resourceDemandSection = page.getByRole('heading', { name: 'Resource Demand', level: 3 });
    this.recomputeResourceButton = page.getByRole('button', { name: 'Recompute' });
    this.stepsSection = page.getByRole('heading', { name: 'Steps', level: 3 });
    this.addStepButton = page.getByRole('button', { name: 'Add step' });
    this.dependenciesSection = page.getByRole('heading', { name: 'Dependencies', level: 3 });
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/activities`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async navigateToNewActivity(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/activities/new`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Toolbar actions

  async clickNewActivity(): Promise<void> {
    await this.click(this.newActivityButton);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async clickRunSchedule(): Promise<void> {
    await this.click(this.runScheduleButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickAssignSupervisor(): Promise<void> {
    await this.click(this.assignSupervisorButton);
  }

  async clickGenerateWithAi(): Promise<void> {
    await this.click(this.generateWithAiButton);
  }

  // ── Filter / view actions

  async filterAllActivities(): Promise<void> {
    await this.click(this.allActivitiesFilter);
  }

  async filterFourWeekLookAhead(): Promise<void> {
    await this.click(this.fourWeekLookAheadFilter);
  }

  async filterThirteenWeekLookAhead(): Promise<void> {
    await this.click(this.thirteenWeekLookAheadFilter);
  }

  async switchToListView(): Promise<void> {
    await this.click(this.listViewButton);
  }

  async switchToWbsTreeView(): Promise<void> {
    await this.click(this.wbsTreeViewButton);
  }

  // ── Row actions

  async getActivityRowCount(): Promise<number> {
    return await this.activitiesTableRows.count();
  }

  async startActivityByIndex(index: number = 0): Promise<void> {
    await this.startActivityButtons.nth(index).click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async completeActivityByIndex(index: number = 0): Promise<void> {
    await this.completeActivityButtons.nth(index).click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async viewActivityByIndex(index: number = 0): Promise<void> {
    await this.viewActivityLinks.nth(index).click();
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── New Activity form actions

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
    if (data.activityType) {
      await this.selectOption(this.activityTypeSelect, data.activityType);
    }
    if (data.durationType) {
      await this.selectOption(this.durationTypeSelect, data.durationType);
    }
    if (data.percentCompleteType) {
      await this.selectOption(this.percentCompleteTypeSelect, data.percentCompleteType);
    }
    if (data.duration !== undefined) {
      await this.durationInput.fill(String(data.duration));
    }
    if (data.plannedStart) {
      await this.fill(this.plannedStartDateInput, data.plannedStart);
    }
    if (data.plannedFinish) {
      await this.fill(this.plannedFinishDateInput, data.plannedFinish);
    }
    if (data.calendar) {
      await this.selectOption(this.calendarSelect, data.calendar);
    }
  }

  async selectWbsNode(): Promise<void> {
    await this.click(this.wbsNodePicker);
  }

  async submitNewActivityForm(): Promise<void> {
    await this.click(this.createActivityButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelNewActivityForm(): Promise<void> {
    await this.click(this.cancelButton);
  }

  // ── Verifications

  async verifyActivitiesTabActive(): Promise<void> {
    await this.verifyElementVisible(this.activitiesTab);
  }

  async verifyActivitiesPageElements(): Promise<void> {
    await this.verifyElementVisible(this.activitiesHeading);
    await this.verifyElementVisible(this.newActivityButton);
    await this.verifyElementVisible(this.runScheduleButton);
    await this.verifyElementVisible(this.activitiesTable);
  }

  async verifyNewActivityFormElements(): Promise<void> {
    await this.verifyElementVisible(this.newActivityHeading);
    await this.verifyElementVisible(this.activityCodeInput);
    await this.verifyElementVisible(this.activityNameInput);
    await this.verifyElementVisible(this.activityTypeSelect);
    await this.verifyElementVisible(this.durationTypeSelect);
    await this.verifyElementVisible(this.percentCompleteTypeSelect);
    await this.verifyElementVisible(this.durationInput);
    await this.verifyElementVisible(this.wbsNodePicker);
    await this.verifyElementVisible(this.createActivityButton);
  }

  // ── Generate Activities with AI dialog actions

  async openGenerateActivitiesAiDialog(): Promise<void> {
    await this.click(this.generateWithAiButton);
    await this.generateActivitiesAiDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async closeGenerateActivitiesAiDialog(): Promise<void> {
    await this.click(this.generateActivitiesAiCloseButton);
    await this.generateActivitiesAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async cancelGenerateActivitiesAiDialog(): Promise<void> {
    await this.click(this.aiCancelButton);
    await this.generateActivitiesAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async verifyGenerateActivitiesAiDialogOpen(): Promise<void> {
    await this.verifyElementVisible(this.generateActivitiesAiDialog);
    await this.verifyElementVisible(this.generateActivitiesAiHeading);
    await this.verifyElementVisible(this.activitiesAiFromScratchButton);
    await this.verifyElementVisible(this.activitiesAiFromDocumentButton);
  }

  async verifyActivitiesAiFromScratchElements(): Promise<void> {
    await this.verifyElementVisible(this.activitiesAiDescriptionTextarea);
    await this.verifyElementVisible(this.activitiesAiAdditionalContextTextarea);
    await this.verifyElementVisible(this.aiTargetActivityCountInput);
    await this.verifyElementVisible(this.aiDefaultDurationInput);
    await this.verifyElementVisible(this.aiCancelButton);
    await this.verifyElementVisible(this.aiGenerateButton);
  }

  // ── Assign Supervisor dialog actions

  async openAssignSupervisorDialog(): Promise<void> {
    await this.click(this.assignSupervisorButton);
    await this.assignSupervisorDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async cancelAssignSupervisor(): Promise<void> {
    await this.click(this.cancelAssignSupervisorButton);
    await this.assignSupervisorDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async saveAssignSupervisor(): Promise<void> {
    await this.click(this.saveAssignSupervisorButton);
    await this.assignSupervisorDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async verifyAssignSupervisorDialogOpen(): Promise<void> {
    await this.verifyElementVisible(this.assignSupervisorDialog);
    await this.verifyElementVisible(this.assignSupervisorDialogHeading);
    await this.verifyElementVisible(this.assignAllTab);
    await this.verifyElementVisible(this.assignUnassignedTab);
    await this.verifyElementVisible(this.assignHasSupervisorTab);
    await this.verifyElementVisible(this.saveAssignSupervisorButton);
    await this.verifyElementVisible(this.cancelAssignSupervisorButton);
  }

  // ── Activity detail page verifications

  async verifyActivityDetailPage(): Promise<void> {
    await this.verifyElementVisible(this.activityCodeHeading);
    await this.verifyElementVisible(this.activityDatesSection);
    await this.verifyElementVisible(this.resourceDemandSection);
    await this.verifyElementVisible(this.stepsSection);
    await this.verifyElementVisible(this.dependenciesSection);
  }
}
