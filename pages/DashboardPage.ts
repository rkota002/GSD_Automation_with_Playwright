import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly ssoButton: Locator;
  readonly profileName: Locator;
  readonly employeeDetailsTab: Locator;
  readonly certificationsTab: Locator;
  readonly downloadTemplateLink: Locator;
  readonly projectAllocationHeading: Locator;
  readonly skillsTabLocator: Locator;
  readonly viewProjectAllocationLink: Locator;


  constructor(page: Page) {
    this.page = page;
    this.ssoButton = page.getByRole('button', { name: 'Login with SSO' });
    this.profileName = page.locator('.profile-name');
    this.employeeDetailsTab = page.getByText('Employee Details');
    this.certificationsTab = page.getByRole('tab', { name: 'Certifications' }).or(page.locator('[role="tab"]').filter({ hasText: 'Certifications' }));
    this.downloadTemplateLink = page.getByText('Download Innova Template');
    this.projectAllocationHeading = page.getByText('Current Project Allocation');
    this.skillsTabLocator = page.getByRole('tab', { name: 'Skills' }).or(page.locator('[role="tab"]').filter({ hasText: 'Skills' }));
    this.viewProjectAllocationLink = page.getByText('View Project Allocation(s)');

  }

  async goto() {
    await this.page.goto('https://gsd.innovasolutions.com', { waitUntil: 'domcontentloaded' });

    try {
      await this.ssoButton.waitFor({ state: 'visible', timeout: 8000 });
      await this.ssoButton.click();
    } catch {
      // Already logged in
    }
  }

  async verifyDashboardLoaded(expectedName: string) {
    await expect(this.page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 30000 });
    await expect(this.profileName).toHaveText(new RegExp(expectedName, 'i'));
    await expect(this.employeeDetailsTab).toBeVisible();

    const actualName = await this.profileName.innerText();
    console.log('\n--- Dashboard Profile Verified ---');
    console.log('Logged-in User:', actualName.trim());
  }

    async verifyEmployeeDetails() {
    const empId = this.page.getByText('Emp ID: 1019426');
    const practice = this.page.getByText('Digital Assurance');
    const subPractice = this.page.getByText('Functional Testing');
    const location = this.page.getByText('HYD-KOKAPET');

    await expect(empId).toBeVisible();
    await expect(practice).toBeVisible();
    await expect(subPractice).toBeVisible();
    await expect(location).toBeVisible();
    await expect(this.projectAllocationHeading).toBeVisible();

    console.log('Employee Details:', [
      await empId.innerText(),
      await practice.innerText(),
      await subPractice.innerText(),
      await location.innerText()
    ].join(' | '));
  }


  async downloadInnovaTemplate() {
    // wait for the download link to be visible and clickable
    const [download] = await Promise.all([
      this.page.waitForEvent('download', { timeout: 15000 }),
      this.downloadTemplateLink.click()
    ]);

    const fileName = download.suggestedFilename();
    const savePath = `downloads/${fileName}`;
    await download.saveAs(savePath);

    console.log('\n--- Template Download Verified ---');
    console.log('Downloaded File:', fileName);
    console.log('Saved Location:', savePath);
    expect(fileName.length).toBeGreaterThan(0);
  }

      async goToSkillsTab() {
    await expect(this.page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 30000 });
    await this.skillsTabLocator.waitFor({ state: 'visible', timeout: 15000 });
    await this.skillsTabLocator.click();
  }

    async goToCertificationsTab() {
    await expect(this.page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 30000 });
    await this.certificationsTab.waitFor({ state: 'visible', timeout: 15000 });
    await this.certificationsTab.click();

  }

    async clickViewProjectAllocation() {
    await this.viewProjectAllocationLink.click();
    await expect(this.page).toHaveURL(/.*\/Dashboard\/project-allocation.*/i, { timeout: 15000 });
  }

  async verifyProjectAllocationsPage(project: string, role: string, manager: string) {
    await expect(this.page.getByText('Project Allocations', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Current Projects' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Future Projects' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Allocation History' })).toBeVisible();

    const projectRow = this.page.locator('table tbody tr').filter({ hasText: project });
    await expect(projectRow).toBeVisible();
    await expect(projectRow).toContainText(role);
    await expect(projectRow).toContainText(manager);
  }

       async verifyFutureProjectsAndHistoryTabs() {
    // 1. Future Projects tab click and verify it is selected
    const futureTab = this.page.getByRole('tab', { name: 'Future Projects' });
    await futureTab.click();
    await expect(futureTab).toHaveAttribute('aria-selected', 'true');
    await expect(this.page.getByRole('heading', { name: 'No Result Found' }).or(this.page.locator('table tbody tr')).first()).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(3000); // wait for 1 second to ensure the tab content is fully loaded

    // 2. Allocation History tab click and verify it is selected
    const historyTab = this.page.getByRole('tab', { name: 'Allocation History' });
    await historyTab.click();
    await expect(historyTab).toHaveAttribute('aria-selected', 'true');
    await expect(this.page.locator('table tbody tr').or(this.page.getByRole('heading', { name: 'No Result Found' })).first()).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(3000); // wait for 1 second to ensure the tab content is fully loaded
  }

    async printAllocationHistoryTable() {
    const historyTab = this.page.getByRole('tab', { name: 'Allocation History' });
    await historyTab.click();
    await expect(historyTab).toHaveAttribute('aria-selected', 'true');

    const rows = this.page.locator('table tbody tr');
    await expect(rows.first()).toBeVisible({ timeout: 10000 });

    const rowCount = await rows.count();
    console.log(`\n--- Allocation History Table (${rowCount} rows) ---`);

    for (let i = 0; i < rowCount; i++) {
      const cells = await rows.nth(i).locator('td').allInnerTexts();
      console.log(`Row ${i + 1}:`, cells.map(text => text.trim()).join(' | '));
    }
  }

}




