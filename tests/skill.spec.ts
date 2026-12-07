import { test } from '../fixtures/pomFixtures';
import testData from '../test-data/gsdData.json';

test('verify Skills tab and Add/Delete Skill end-to-end flow', async ({ dashboardPage, skillsPage }) => {
  await dashboardPage.goto();
  await dashboardPage.goToSkillsTab();

  // 1. Verify Skills tab is loaded or not and verify data table
  await skillsPage.verifySkillsPageLoaded();
  for (const skill of testData.skills) {
    await skillsPage.verifySkillExists(skill.name, skill.proficiency);
  }

  // 2. Add/Edit Skills page
  await skillsPage.clickAddEditSkills();
  await skillsPage.verifyAllSkillsPageLoaded();

  // 3. smart check: Delete 'A/B Testing' if already exists, Otherwise Add -> Verify -> Delete 
  const tempSkill = 'A/B Testing';
  await skillsPage.cleanSkillIfExists(tempSkill);

  await skillsPage.addNewSkill(tempSkill, '2 - Elementary', '1', '6', false);
  await skillsPage.verifySkillExists(tempSkill, '2 - Elementary');
  await skillsPage.deleteSkill(tempSkill);
});



