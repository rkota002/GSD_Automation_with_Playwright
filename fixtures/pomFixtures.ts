import { test as base } from '@playwright/test';
import { injectSessionStorage } from '../utils/authHelper';
import { DashboardPage } from '../pages/DashboardPage';
import { SkillsPage } from '../pages/SkillsPage';
import { CertificationsPage } from '../pages/CertificationsPage';

type MyFixtures = {
  dashboardPage: DashboardPage;
  skillsPage: SkillsPage;
  certificationsPage: CertificationsPage;
};

export const test = base.extend<MyFixtures>({
  context: async ({ context }, use) => {
    await injectSessionStorage(context);
    await use(context);
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  skillsPage: async ({ page }, use) => {
    await use(new SkillsPage(page));
  },
   certificationsPage: async ({ page }, use) => {
    await use(new CertificationsPage(page));
  }
});

export { expect } from '@playwright/test';
