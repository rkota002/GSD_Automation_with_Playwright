import { test } from '@playwright/test';
import { injectSessionStorage } from '../utils/authHelper';
import { DashboardPage } from '../pages/DashboardPage';

test.beforeEach(async ({ context }) => {
  await injectSessionStorage(context);
});

test('verify GSD dashboard profile and employee details', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);

  await dashboardPage.goto();
  await dashboardPage.verifyDashboardLoaded('Rambabu Kota');
  await dashboardPage.verifyEmployeeDetails();
});

test('verify Download Innova Template works', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);

  await dashboardPage.goto();
  await dashboardPage.downloadInnovaTemplate();
});


