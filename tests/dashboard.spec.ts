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

test('verify Prior IT Experience update matches Total Exp', async ({ dashboardPage }) => {
  await dashboardPage.goto();

  // 1. 1 Year 2 Months యాడ్ చేసి Total Exp 8 Year(s) 8 Month(s) అయిందో చెక్ చేయడం
  await dashboardPage.updateAndVerifyPriorExperience('1', '2', '8 Year(s) 8 Month(s)');

  // 2. రియల్ ప్రొఫైల్ డేటా మారకుండా తిరిగి 0 Years 0 Months కి రీసెట్ చేయడం
  await dashboardPage.updateAndVerifyPriorExperience('0', '0', '7 Year(s) 6 Month(s)');
});

test('verify uploading or updating Profile Photo from Downloads', async ({ dashboardPage }) => {
  await dashboardPage.goto();
  await dashboardPage.uploadOrUpdateProfilePhoto('C:\\Users\\rkota\\Downloads\\ram.jpg');
});

test('verify Upload, Update, and Delete Profile Photo end-to-end flow', async ({ dashboardPage }) => {
  const photoPath = 'C:\\Users\\rkota\\Downloads\\ram.jpg';
  await dashboardPage.goto();

  // 1. Upload (లేదా Update)
  await dashboardPage.uploadOrUpdateProfilePhoto(photoPath);

  // 2. మళ్ళీ రెండోసారి Update చేయడం
  await dashboardPage.uploadOrUpdateProfilePhoto(photoPath);

  // 3. చివరగా Delete Photo చేసి క్లీన్ చేయడం
  await dashboardPage.deleteProfilePhoto();
});












