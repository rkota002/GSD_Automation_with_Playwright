import { test } from '../fixtures/pomFixtures';
import testData from '../test-data/gsdData.json';

test('verify Certifications tab and dropdown selection flow', async ({ dashboardPage, certificationsPage }) => {
  await dashboardPage.goto();
  await dashboardPage.goToCertificationsTab();

  await certificationsPage.verifyCertificationsPageLoaded();
  for (const cert of testData.certifications) {
    await certificationsPage.verifyCertificationExists(
      cert.name,
      cert.organization,
      cert.awardedDate,
      cert.validToDate
    );
  }

  await certificationsPage.clickAddEditCertifications();
  await certificationsPage.verifyAllCertificationsPageLoaded();
  await certificationsPage.selectCertificateFromDropdownAndCancel();
});

