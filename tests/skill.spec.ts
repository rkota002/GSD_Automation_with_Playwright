import { test } from '../fixtures/pomFixtures';
import testData from '../test-data/gsdData.json';

test('verify Skills tab table and Add/Edit Skills navigation', async ({ dashboardPage, skillsPage }) => {
  await dashboardPage.goto();
  await dashboardPage.goToSkillsTab();

  await skillsPage.verifySkillsPageLoaded();
  for (const skill of testData.skills) {
    await skillsPage.verifySkillExists(skill.name, skill.proficiency);
  }

  await skillsPage.clickAddEditSkills();
});


