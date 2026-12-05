import { test } from '../fixtures/pomFixtures';
import testData from '../test-data/gsdData.json';

test('verify Skills tab and Add/Delete Skill end-to-end flow', async ({ dashboardPage, skillsPage }) => {
  await dashboardPage.goto();
  await dashboardPage.goToSkillsTab();

  // 1. Skills ట్యాబ్ లోడ్ అయిందో లేదో మరియు డేటా టేబుల్ స్కిల్స్ వెరిఫై చేయడం
  await skillsPage.verifySkillsPageLoaded();
  for (const skill of testData.skills) {
    await skillsPage.verifySkillExists(skill.name, skill.proficiency);
  }

  // 2. Add/Edit Skills పేజీలోకి వెళ్లడం
  await skillsPage.clickAddEditSkills();
  await skillsPage.verifyAllSkillsPageLoaded();

  // 3. స్మార్ట్ చెక్: 'A/B Testing' ఇప్పటికే ఉంటే ముందు డిలీట్ చేసి, లేకపోతే నేరుగా Add -> Verify -> Delete చేయడం
  const tempSkill = 'A/B Testing';
  await skillsPage.cleanSkillIfExists(tempSkill);

  await skillsPage.addNewSkill(tempSkill, '2 - Elementary', '1', '6', false);
  await skillsPage.verifySkillExists(tempSkill, '2 - Elementary');
  await skillsPage.deleteSkill(tempSkill);
});



