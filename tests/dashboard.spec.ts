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

test('verify View Project Allocation(s) page and details', async ({ dashboardPage }) => {
  await dashboardPage.goto();
  await dashboardPage.clickViewProjectAllocation();
  await dashboardPage.verifyProjectAllocationsPage(
    testData.projectAllocation.project,
    testData.projectAllocation.role,
    testData.projectAllocation.manager
  );

  await dashboardPage.verifyFutureProjectsAndHistoryTabs();
  await dashboardPage.printAllocationHistoryTable();
});






