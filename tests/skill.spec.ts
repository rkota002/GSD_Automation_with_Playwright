import { test } from '@playwright/test';
import { injectSessionStorage } from '../utils/authHelper';
import { DashboardPage } from '../pages/DashboardPage';
import { SkillsPage } from '../pages/SkillsPage';

test.beforeEach(async ({ context }) => {
  await injectSessionStorage(context);
});

test('verify Skills tab table and Playwright skill details using POM', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const skillsPage = new SkillsPage(page);

  await dashboardPage.goto();
  await dashboardPage.goToSkillsTab();

  await skillsPage.verifySkillsPageLoaded();
  await skillsPage.verifySkillExists('Playwright', '2 - Elementary');
  await skillsPage.verifySkillExists('API Testing', '3 - Intermediate');

  // Click on Add/Edit Skills link and verify the navigation to the Add/Edit Skills page
  await skillsPage.clickAddEditSkills();
});

