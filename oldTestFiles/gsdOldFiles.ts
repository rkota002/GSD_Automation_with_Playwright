// @ts-nocheck
import { test, expect } from '@playwright/test';
const fs = require('fs');
;

test.beforeEach(async ({ context }) => {
  if (fs.existsSync('playwright/.auth/session.json')) {
    const sessionData = JSON.parse(fs.readFileSync('playwright/.auth/session.json', 'utf-8'));
    await context.addInitScript((storage) => {
      if (window.location.hostname === 'gsd.innovasolutions.com') {
        for (const [key, value] of Object.entries(storage)) {
          window.sessionStorage.setItem(key, value as string);
        }
      }
    }, sessionData);
  }
});

test('open GSD portal with saved authentication state', async ({ page }) => {
  const portalUrl = 'https://gsd.innovasolutions.com';
  await page.goto(portalUrl, { waitUntil: 'domcontentloaded' });

   // Wait for Login with SSO button and click it — saved cookies will log in silently
  const ssoButton = page.getByRole('button', { name: 'Login with SSO' });
  try {
    await ssoButton.waitFor({ state: 'visible', timeout: 8000 });
    await ssoButton.click();
  } catch {
    // Already redirected to dashboard
  }

  await expect(page).not.toHaveURL(/\/login(?:[/?#]|$)/, { timeout: 30000 });
  await expect(page.getByRole('button', { name: 'Login with SSO' })).toHaveCount(0, { timeout: 30000 });
   
  await expect(page.locator('.profile-name')).toHaveText(/Rambabu Kota/i);
  await expect(page.getByText('Employee Details')).toBeVisible();

});
