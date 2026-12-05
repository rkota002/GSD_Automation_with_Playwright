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

  constructor(page: Page) {
    this.page = page;
    this.ssoButton = page.getByRole('button', { name: 'Login with SSO' });
    this.profileName = page.locator('.profile-name');
    this.employeeDetailsTab = page.getByText('Employee Details');
    this.certificationsTab = page.getByRole('tab', { name: 'Certifications' }).or(page.locator('[role="tab"]').filter({ hasText: 'Certifications' }));
    this.downloadTemplateLink = page.getByText('Download Innova Template');
    this.projectAllocationHeading = page.getByText('Current Project Allocation');
    this.skillsTabLocator = page.getByRole('tab', { name: 'Skills' }).or(page.locator('[role="tab"]').filter({ hasText: 'Skills' }));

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
  }

  async verifyEmployeeDetails() {
    await expect(this.page.getByText('Emp ID: 1019426')).toBeVisible();
    await expect(this.page.getByText('Digital Assurance')).toBeVisible();
    await expect(this.page.getByText('Functional Testing')).toBeVisible();
    await expect(this.page.getByText('HYD-KOKAPET')).toBeVisible();
    await expect(this.projectAllocationHeading).toBeVisible();
  }

  async downloadInnovaTemplate() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadTemplateLink.click();
    const download = await downloadPromise;

    // download the file name is not an empty
    const fileName = download.suggestedFilename();
    console.log('Downloaded Template File:', fileName);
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
}




