import { Page, Locator, expect } from '@playwright/test';

export class SkillsPage {
  readonly page: Page;
  readonly skillsHeading: Locator;
  readonly addEditSkillsLink: Locator;
  readonly skillsTableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.skillsHeading = page.locator('h1, h2, h3, h4, h5, div, span').filter({ hasText: /^Skills$/ }).nth(1);
    this.addEditSkillsLink = page.getByText('Add/Edit Skills');
    this.skillsTableRows = page.locator('table tbody tr');
  }

    async verifySkillsPageLoaded() {
    await expect(this.addEditSkillsLink).toBeVisible({ timeout: 15000 });
    await expect(this.page.getByText('Category', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Proficiency Level', { exact: true })).toBeVisible();
  }


  async verifySkillExists(skillName: string, proficiencyLevel: string) {
    // skill row is visible and contains the expected proficiency level
    const skillRow = this.skillsTableRows.filter({ hasText: skillName });
    await expect(skillRow).toBeVisible();
    await expect(skillRow).toContainText(proficiencyLevel);
  }

  async clickAddEditSkills() {
    await this.addEditSkillsLink.click();
    //await this.page.pause(); // Pause for debugging
    await expect(this.page).toHaveURL(/.*\/Dashboard\/all-skills.*/, { timeout: 15000 });
  }
}

