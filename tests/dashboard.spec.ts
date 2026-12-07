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

test('verify Profile Document View, Download, Delete, and Re-Upload flow', async ({ dashboardPage }) => {
  await dashboardPage.goto();
  await dashboardPage.verifyProfileDocumentActions();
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

test('verify Prior IT Experience update matches Total Exp', async ({ dashboardPage }) => {
  await dashboardPage.goto();

  // 1. Adding 1 Year 2 Months > Verify Total Exp 8 Year(s) 8 Month(s) 
  await dashboardPage.updateAndVerifyPriorExperience('1', '2', '8 Year(s) 8 Month(s)');

  // 2. Changing the previous exp as (0Y and 0M)
  await dashboardPage.updateAndVerifyPriorExperience('0', '0', '7 Year(s) 6 Month(s)');
});

test('verify Upload, Update, and Delete Profile Photo end-to-end flow', async ({ dashboardPage }) => {
  const photoPath = 'C:\\Users\\rkota\\Downloads\\ram.jpg';
  await dashboardPage.goto();

  // 1. Upload (or Update)
  await dashboardPage.uploadOrUpdateProfilePhoto(photoPath);

  // 2. 2nd time Update
  await dashboardPage.uploadOrUpdateProfilePhoto(photoPath);

  // 3. finally Delete Photo and cleaning
  await dashboardPage.deleteProfilePhoto();
});












