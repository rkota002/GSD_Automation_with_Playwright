import { test as base } from '@playwright/test';
import { injectSessionStorage } from '../utils/authHelper';
import { DashboardPage } from '../pages/DashboardPage';
import { SkillsPage } from '../pages/SkillsPage';

type MyFixtures = {
  dashboardPage: DashboardPage;
  skillsPage: SkillsPage;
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
});

export { expect } from '@playwright/test';
