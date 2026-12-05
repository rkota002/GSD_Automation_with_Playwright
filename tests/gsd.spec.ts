import { test as setup, expect } from '@playwright/test';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);
const authFile = path.join(__dirname, '../playwright/.auth/user.json');

async function closeWindowsSecurityPopup() {
  const psCommand = `
    $wshell = New-Object -ComObject wscript.shell;
    if ($wshell.AppActivate('Windows Security')) {
      Start-Sleep -Milliseconds 300;
      $wshell.SendKeys('{ESC}');
    }
  `.replace(/\n/g, ' ');

  await execAsync(`powershell -NoProfile -Command "${psCommand}"`);
}

setup('authenticate with Microsoft SSO', async ({ page }) => {
  // Only set timeout once to 120 seconds
  setup.setTimeout(180000);

  // 1. Go to GSD login and click SSO
  await page.goto('https://gsd.innovasolutions.com/login');
  await page.getByRole('button', { name: 'Login with SSO' }).click();

  // 2. Enter email and click Next
  await page.getByPlaceholder('Email, phone, or Skype').fill(process.env.GSD_EMAIL!);
  await page.getByRole('button', { name: 'Next' }).click();

  // 3. Dismiss the Windows Security passkey dialog
  await page.waitForTimeout(5000);
  await closeWindowsSecurityPopup();
  await page.waitForTimeout(2000);

  // 4. Click "Use my password" if prompted
  const usePassword = page.getByText('Use my password');
  if (await usePassword.isVisible({ timeout: 5000 })) {
    await usePassword.click();
  }

  // 5. Enter password and click Sign in
  await page.locator('input[name="passwd"]').fill(process.env.GSD_PASSWORD!);
  await page.getByRole('button', { name: 'Sign in' }).click();

  // 6. Click "Approve a request on my Microsoft Authenticator app" if shown
  const approveApp = page.getByText('Approve a request on my Microsoft Authenticator app');
   try {
    await approveApp.waitFor({ state: 'visible', timeout: 10000 });
    await approveApp.click();
  } catch {
    // Skips safely if Microsoft went straight to the 2-digit number screen
  }

  // 7. Approve on your phone, then click "Not now" or "Yes" on "Stay signed in?" whichever appears first
  const notNowLink = page.locator('a, button, div, span').filter({ hasText: /^Not now$/i }).first();
  const staySignedInBtn = page.getByRole('button', { name: 'Yes' });

  // wait for either "Not now" or "Stay signed in?" to appear, whichever comes first
  await Promise.race([
    notNowLink.waitFor({ state: 'visible', timeout: 45000 }).catch(() => {}),
    staySignedInBtn.waitFor({ state: 'visible', timeout: 45000 }).catch(() => {})
  ]);

  // if "Not now" link is visible, click it and wait for "Stay signed in?" button to appear
  if (await notNowLink.isVisible()) {
    await notNowLink.click({ force: true });
    await staySignedInBtn.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
  }

  // now click "Stay signed in?" button if it is visible
  if (await staySignedInBtn.isVisible()) {
    await staySignedInBtn.click();
  }

  // 8. Wait for redirect back to GSD and save storageState
  await expect(page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 60000 });
  await page.context().storageState({ path: authFile });
  
  // Save sessionStorage right after storageState in gsd.spec.ts
    const sessionData = await page.evaluate(() => JSON.stringify(sessionStorage));
    fs.writeFileSync('playwright/.auth/session.json', sessionData);
});
