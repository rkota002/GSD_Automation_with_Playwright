import { Page, Locator, expect } from '@playwright/test';

export class SkillsPage {
  readonly page: Page;
  readonly addEditSkillsLink: Locator;
  readonly skillsTableRows: Locator;
  // All Skills (/Dashboard/all-skills) page locators
  readonly allSkillsHeading: Locator;
  readonly addSkillButton: Locator;
  readonly addSkillByCategoryButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addEditSkillsLink = page.getByText('Add/Edit Skills');
    this.skillsTableRows = page.locator('table tbody tr');
    this.allSkillsHeading = page.locator('app-all-skills').getByText('All Skills', { exact: true });
    this.addSkillButton = page.getByRole('button', { name: '+ Add Skill', exact: true });
    this.addSkillByCategoryButton = page.getByRole('button', { name: '+ Add Skill by Category' });
  }

  async verifySkillsPageLoaded() {
    await expect(this.addEditSkillsLink).toBeVisible({ timeout: 15000 });
    await expect(this.page.getByText('Category', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Proficiency Level', { exact: true })).toBeVisible();
  }

  async verifySkillExists(skillName: string, proficiencyLevel: string) {
  const skillRow = this.skillsTableRows.filter({ hasText: skillName }).first();
  await expect(skillRow).toBeVisible();
  await expect(skillRow).toContainText(proficiencyLevel);
}


  async clickAddEditSkills() {
    await this.addEditSkillsLink.click();
    await expect(this.page).toHaveURL(/.*\/Dashboard\/all-skills.*/i, { timeout: 15000 });
  }

  async verifyAllSkillsPageLoaded() {
    await expect(this.allSkillsHeading).toBeVisible({ timeout: 15000 });
    await expect(this.addSkillButton).toBeVisible();
    await expect(this.addSkillByCategoryButton).toBeVisible();
  }

  async verifySkillRowActions(skillName: string) {
    const skillRow = this.skillsTableRows.filter({ hasText: skillName });
    await expect(skillRow.getByRole('button', { name: 'Edit' })).toBeVisible();
    await expect(skillRow.getByRole('button', { name: 'Delete' })).toBeVisible();
  }

    async clickAddSkill() {
    await this.addSkillButton.click();
    //await this.page.pause(); // pop-up modal for adding a new skill should appear
  }

    async addNewSkill(skillName: string, proficiency: string, years: string, months: string, isCoreSkill = false) {
    // 1. + Add Skill button click to open the pop-up modal
    await this.addSkillButton.click();

    // 2. Skill dropdown to select the skill name (if not visible, click "Select Skill" to open the dropdown)
    const searchSkillInput = this.page.getByPlaceholder('Search Skill...');
    if (!(await searchSkillInput.isVisible())) {
      await this.page.getByText('Select Skill').click();
    }

    await searchSkillInput.fill(skillName);
    await this.page.locator('.cdk-overlay-pane').getByText(skillName, { exact: true }).click();



    // 3. Proficiency Level selector to choose the proficiency level (if not visible, click "Select Proficiency Level" to open the dropdown)
    await this.page.getByText('Select Proficiency Level').click();
    await this.page.getByRole('option', { name: proficiency }).click();

    // 4. Skill Experience (Years & Months) enter the years and months of experience in the respective input fields
    const firstRow = this.skillsTableRows.first();
    const numberInputs = firstRow.locator('input');
    await numberInputs.nth(0).fill(years);
    await numberInputs.nth(1).fill(months);

    // 5. Is Core Skill checkbox (if applicable) check the checkbox if the skill is a core skill
    if (isCoreSkill) {
      await firstRow.locator('input[type="checkbox"]').check();
    }

    // 6. Save button click
    await firstRow.getByRole('button', { name: 'Save' }).click();
  }

    async deleteSkill(skillName: string) {
    await this.page.locator('#load').waitFor({ state: 'hidden', timeout: 15000 });
    const skillRow = this.skillsTableRows.filter({ hasText: skillName }).first();
    await skillRow.getByRole('button', { name: 'Delete' }).click();

    // "Confirm Action" for deleting the skill should appear, click "Delete" button to confirm
    const confirmDialog = this.page.getByRole('dialog');
    await expect(confirmDialog).toBeVisible();
    await confirmDialog.getByRole('button', { name: 'Delete' }).click();

    // verify the skill row is no longer visible in the skills table
    await expect(confirmDialog).toBeHidden({ timeout: 10000 });
  }

  async cleanSkillIfExists(skillName: string) {
    // 1. టేబుల్ లోడర్ ఆగిపోయి, కనీసం మొదటి రో కనిపించే వరకు వెయిట్ చేయడం
    await this.page.locator('#load').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await expect(this.skillsTableRows.first()).toBeVisible({ timeout: 15000 });

    // 2. స్కిల్ ఇప్పటికే టేబుల్‌లో ఉందో లేదో చెక్ చేయడం
    const matchingRows = this.skillsTableRows.filter({ hasText: skillName });
    const count = await matchingRows.count();

    if (count > 0) {
      console.log(`Skill "${skillName}" already exists (${count}) -> Deleting it first...`);
      for (let i = 0; i < count; i++) {
        await this.deleteSkill(skillName);
      }
    } else {
      console.log(`Skill "${skillName}" does not exist -> Proceeding directly to Add...`);
    }
  }



}


