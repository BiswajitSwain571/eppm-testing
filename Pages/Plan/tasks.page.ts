import { Page } from '@playwright/test';
import { BasePage } from '../base.page';

export class TasksPage extends BasePage {
  readonly pageHeading    = this.page.getByRole('heading', { name: /tasks/i }).first();
  readonly newTaskButton  = this.page.getByRole('button', { name: /new task|add task|create task/i }).first();
  readonly searchInput    = this.page.getByPlaceholder(/search/i).first();
  readonly table          = this.page.getByRole('table').first();
  readonly tableRows      = this.page.getByRole('row').filter({ hasNot: this.page.getByRole('columnheader') });

  // New task form / dialog
  readonly taskTitleInput   = this.page.getByLabel(/title|task name/i).first();
  readonly taskDescInput    = this.page.getByLabel(/description/i).first();
  readonly assigneeSelect   = this.page.getByLabel(/assign(ee)?/i).first();
  readonly dueDateInput     = this.page.getByLabel(/due date/i).first();
  readonly statusSelect     = this.page.getByLabel(/status/i).first();
  readonly saveTaskButton   = this.page.getByRole('button', { name: /save|create|submit/i }).first();
  readonly cancelTaskButton = this.page.getByRole('button', { name: /cancel/i }).first();

  constructor(page: Page) {
    super(page);
  }

  async navigateToTasks(): Promise<void> {
    await this.page.goto('/tasks');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }
}
