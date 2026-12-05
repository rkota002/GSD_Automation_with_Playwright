import { test } from '../fixtures/pomFixtures';
import testData from '../test-data/gsdData.json';

test('verify Skills tab and Add/Delete Skill end-to-end flow', async ({ dashboardPage, skillsPage }) => {
  await dashboardPage.goto();
  await dashboardPage.goToSkillsTab();

  // verify Skills tab loaded and existing skills are displayed
  await skillsPage.verifySkillsPageLoaded();
  for (const skill of testData.skills) {
    await skillsPage.verifySkillExists(skill.name, skill.proficiency);
  }

  // Add/Edit Skills link should navigate to All Skills management page
  await skillsPage.clickAddEditSkills();
  await skillsPage.verifyAllSkillsPageLoaded();
  //await skillsPage.verifySkillRowActions('Playwright');

  // adding and deleting a skill (Clean-up)
  const tempSkill = 'A/B Testing';
  while (await skillsPage.skillsTableRows.filter({ hasText: tempSkill }).count() > 0) {
  await skillsPage.deleteSkill(tempSkill);
  }
  await skillsPage.addNewSkill(tempSkill, '2 - Elementary', '1', '6', false);
  await skillsPage.verifySkillExists(tempSkill, '2 - Elementary');
  await skillsPage.deleteSkill(tempSkill);
  
});


