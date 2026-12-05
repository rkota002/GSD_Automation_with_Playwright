import { test } from '../fixtures/pomFixtures';
import testData from '../test-data/gsdData.json';

test('verify GSD dashboard profile and employee details', async ({ dashboardPage }) => {
  await dashboardPage.goto();
  await dashboardPage.verifyDashboardLoaded(testData.user.name);
  await dashboardPage.verifyEmployeeDetails();
});

test('verify downloading Innova Format Template from Dashboard', async ({ dashboardPage }) => {
  await dashboardPage.goto();
  await dashboardPage.downloadInnovaTemplate();
});




