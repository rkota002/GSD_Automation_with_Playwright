import { Page, Locator, expect } from '@playwright/test';

export class CertificationsPage {
  readonly page: Page;
  readonly addEditCertificationsLink: Locator;
  readonly certificationsTableRows: Locator;
  readonly completedCertificationsHeading: Locator;
  readonly addCompletedCertButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addEditCertificationsLink = page.getByText('Add/Edit Certifications');
    this.certificationsTableRows = page.locator('table tbody tr');
    this.completedCertificationsHeading = page.getByText('Completed Certifications', { exact: true });
    this.addCompletedCertButton = page.locator('button.add-btn').filter({ hasText: 'Add Completed Certification' });
  }

  async verifyCertificationsPageLoaded() {
    await expect(this.addEditCertificationsLink).toBeVisible({ timeout: 15000 });
    await expect(this.page.getByText('Certification Name', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Organization Awarding the Certificate', { exact: true })).toBeVisible();
  }

  async verifyCertificationExists(certName: string, organization: string, awardedDate: string, validToDate: string) {
    const certRow = this.certificationsTableRows.filter({ hasText: certName });
    await expect(certRow).toBeVisible();
    await expect(certRow).toContainText(organization);
    await expect(certRow).toContainText(awardedDate);
    await expect(certRow).toContainText(validToDate);
    await expect(certRow.getByRole('button', { name: 'View' })).toBeVisible();
  }

  async clickAddEditCertifications() {
    await this.addEditCertificationsLink.click();
    await expect(this.page).toHaveURL(/.*\/Dashboard\/.*certification.*/i, { timeout: 15000 });
  }

  async verifyAllCertificationsPageLoaded() {
    await expect(this.completedCertificationsHeading).toBeVisible({ timeout: 15000 });
    await expect(this.addCompletedCertButton).toBeVisible();
  }

  async selectCertificateFromDropdownAndCancel() {
    await this.addCompletedCertButton.click();

    const modal = this.page.getByRole('dialog');
    await expect(modal).toBeVisible({ timeout: 10000 });

    await modal.getByText('Select Certificate').click();

    const certName = 'AgilePM Foundation - APMG';
    await modal.getByPlaceholder('Search Certificate...').fill(certName);
    await modal.getByText(certName, { exact: true }).click();

    await modal.getByRole('button', { name: 'Cancel' }).click();
    await expect(modal).toBeHidden({ timeout: 10000 });
  }
}
