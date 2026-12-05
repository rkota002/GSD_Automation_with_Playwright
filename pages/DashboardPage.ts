import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly ssoButton: Locator;
  readonly profileName: Locator;
  readonly employeeDetailsTab: Locator;
  readonly certificationsTab: Locator;
  readonly downloadTemplateLink: Locator;
  readonly projectAllocationHeading: Locator;
  readonly skillsTabLocator: Locator;
  readonly viewProjectAllocationLink: Locator;
  readonly priorExpSection: Locator;
  readonly priorExpEditButton: Locator;
  readonly priorExpYearsInput: Locator;
  readonly priorExpMonthsInput: Locator;
  readonly priorExpSaveButton: Locator;
  readonly profileCameraButton: Locator;
 readonly profileDocSection: Locator;


  constructor(page: Page) {
    this.page = page;
    this.ssoButton = page.getByRole('button', { name: 'Login with SSO' });
    this.profileName = page.locator('.profile-name');
    this.employeeDetailsTab = page.getByText('Employee Details');
    this.certificationsTab = page.getByRole('tab', { name: 'Certifications' }).or(page.locator('[role="tab"]').filter({ hasText: 'Certifications' }));
    this.downloadTemplateLink = page.getByText('Download Innova Template');
    this.projectAllocationHeading = page.getByText('Current Project Allocation');
    this.skillsTabLocator = page.getByRole('tab', { name: 'Skills' }).or(page.locator('[role="tab"]').filter({ hasText: 'Skills' }));
    this.viewProjectAllocationLink = page.getByText('View Project Allocation(s)');
    this.priorExpSection = page.locator('div').filter({ hasText: /^Experience in IT Prior to Innova/ });
    this.priorExpEditButton = this.priorExpSection.locator('button, mat-icon, svg').last();
    this.priorExpYearsInput = this.priorExpSection.locator('input').nth(0);
    this.priorExpMonthsInput = this.priorExpSection.locator('input').nth(1);
    this.priorExpSaveButton = this.priorExpSection.locator('button, mat-icon, svg').first();
    this.profileCameraButton = page
      .locator('.camera-icon, .photo-overlay, [class*="camera"]')
      .or(page.getByText('Update Photo'))
      .first();


    this.profileDocSection = page.locator('div').filter({ hasText: /\.docx/ }).last();

  }

  async goto() {
    await this.page.goto('https://gsd.innovasolutions.com', { waitUntil: 'domcontentloaded' });

    try {
      await this.ssoButton.waitFor({ state: 'visible', timeout: 8000 });
      await this.ssoButton.click();
    } catch {
      // Already logged in
    }
  }

  async verifyDashboardLoaded(expectedName: string) {
    await expect(this.page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 30000 });
    await expect(this.profileName).toHaveText(new RegExp(expectedName, 'i'));
    await expect(this.employeeDetailsTab).toBeVisible();

    const actualName = await this.profileName.innerText();
    console.log('\n--- Dashboard Profile Verified ---');
    console.log('Logged-in User:', actualName.trim());
  }

    async verifyEmployeeDetails() {
    const empId = this.page.getByText('Emp ID: 1019426');
    const practice = this.page.getByText('Digital Assurance');
    const subPractice = this.page.getByText('Functional Testing');
    const location = this.page.getByText('HYD-KOKAPET');

    await expect(empId).toBeVisible();
    await expect(practice).toBeVisible();
    await expect(subPractice).toBeVisible();
    await expect(location).toBeVisible();
    await expect(this.projectAllocationHeading).toBeVisible();

    console.log('Employee Details:', [
      await empId.innerText(),
      await practice.innerText(),
      await subPractice.innerText(),
      await location.innerText()
    ].join(' | '));
  }

  async downloadInnovaTemplate() {
    // wait for the download link to be visible and clickable
    const [download] = await Promise.all([
      this.page.waitForEvent('download', { timeout: 15000 }),
      this.downloadTemplateLink.click()
    ]);

    const fileName = download.suggestedFilename();
    const savePath = `downloads/${fileName}`;
    await download.saveAs(savePath);

    console.log('\n--- Template Download Verified ---');
    console.log('Downloaded File:', fileName);
    console.log('Saved Location:', savePath);
    expect(fileName.length).toBeGreaterThan(0);
  }

      async goToSkillsTab() {
    await expect(this.page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 30000 });
    await this.skillsTabLocator.waitFor({ state: 'visible', timeout: 15000 });
    await this.skillsTabLocator.click();
  }

    async goToCertificationsTab() {
    await expect(this.page).toHaveURL(/https:\/\/gsd\.innovasolutions\.com\/(?!login).*/, { timeout: 30000 });
    await this.certificationsTab.waitFor({ state: 'visible', timeout: 15000 });
    await this.certificationsTab.click();

  }

    async clickViewProjectAllocation() {
    await this.viewProjectAllocationLink.click();
    await expect(this.page).toHaveURL(/.*\/Dashboard\/project-allocation.*/i, { timeout: 15000 });
  }

  async verifyProjectAllocationsPage(project: string, role: string, manager: string) {
    await expect(this.page.getByText('Project Allocations', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Current Projects' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Future Projects' })).toBeVisible();
    await expect(this.page.getByRole('tab', { name: 'Allocation History' })).toBeVisible();

    const projectRow = this.page.locator('table tbody tr').filter({ hasText: project });
    await expect(projectRow).toBeVisible();
    await expect(projectRow).toContainText(role);
    await expect(projectRow).toContainText(manager);
  }

       async verifyFutureProjectsAndHistoryTabs() {
    // 1. Future Projects tab click and verify it is selected
    const futureTab = this.page.getByRole('tab', { name: 'Future Projects' });
    await futureTab.click();
    await expect(futureTab).toHaveAttribute('aria-selected', 'true');
    await expect(this.page.getByRole('heading', { name: 'No Result Found' }).or(this.page.locator('table tbody tr')).first()).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(3000); // wait for 1 second to ensure the tab content is fully loaded

    // 2. Allocation History tab click and verify it is selected
    const historyTab = this.page.getByRole('tab', { name: 'Allocation History' });
    await historyTab.click();
    await expect(historyTab).toHaveAttribute('aria-selected', 'true');
    await expect(this.page.locator('table tbody tr').or(this.page.getByRole('heading', { name: 'No Result Found' })).first()).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(3000); // wait for 1 second to ensure the tab content is fully loaded
  }

    async printAllocationHistoryTable() {
    const historyTab = this.page.getByRole('tab', { name: 'Allocation History' });
    await historyTab.click();
    await expect(historyTab).toHaveAttribute('aria-selected', 'true');

    const rows = this.page.locator('table tbody tr');
    await expect(rows.first()).toBeVisible({ timeout: 10000 });

    const rowCount = await rows.count();
    console.log(`\n--- Allocation History Table (${rowCount} rows) ---`);

    for (let i = 0; i < rowCount; i++) {
      const cells = await rows.nth(i).locator('td').allInnerTexts();
      console.log(`Row ${i + 1}:`, cells.map(text => text.trim()).join(' | '));
    }
  }

    async updateAndVerifyPriorExperience(years: string, months: string, expectedTotalExp: string) {
    await this.priorExpEditButton.click();
    await this.priorExpYearsInput.fill(years);
    await this.priorExpMonthsInput.fill(months);
    await this.priorExpSaveButton.click();

    // 1. HTML లో '1Year(s)' మరియు '2Month(s)' అని స్పేస్ లేకుండా ఉంటాయి కాబట్టి వాటిని చెక్ చేయడం
    const totalExpLocator = this.page.getByText(`Total Exp: ${expectedTotalExp}`);
    await expect(this.priorExpSection).toContainText(`${years}Year(s)`, { timeout: 10000 });
    await expect(this.priorExpSection).toContainText(`${months}Month(s)`, { timeout: 10000 });
    await expect(totalExpLocator).toBeVisible({ timeout: 10000 });

    // 2. కన్సోల్‌లో ప్రింట్ చేయడం
    console.log('\n--- Prior Experience & Total Exp Verified ---');
    console.log('Prior IT Experience:', `${years} Year(s) ${months} Month(s)`);
    console.log('Calculated Total Exp:', (await totalExpLocator.innerText()).trim());
  }

       async uploadOrUpdateProfilePhoto(filePath: string) {
    const profileCard = this.page.locator('div').filter({ hasText: /Emp ID:\s*1019426/ }).first();
    const existingPhoto = profileCard.locator('img.profile-image');

    // 1. నిజమైన ఫోటో (src లో 'data:image/' ఉన్నది) ఉంటే ఫోటో మీద, లేకపోతే కెమెరా ఐకాన్ మీద క్లిక్ చేయడం
    const imgSrc = (await existingPhoto.getAttribute('src')) || '';
    const hasCustomPhoto = imgSrc.startsWith('data:image/');

    if (hasCustomPhoto) {
      await existingPhoto.click({ force: true });
    } else {
      await profileCard.locator('button, mat-icon, svg').first().click({ force: true });
    }

    // 2. "Profile Photo Upload" పాప్-అప్ ఓపెన్ అయ్యే వరకు వెయిట్ చేయడం
    const modal = this.page.getByRole('dialog').filter({ hasText: 'Profile Photo Upload' });
    await expect(modal).toBeVisible({ timeout: 10000 });

    // 3. OS File Explorer విండో రాకుండా నేరుగా input[type="file"] ద్వారా ram.jpg సెట్ చేయడం
    await modal.locator('input[type="file"]').setInputFiles(filePath);

    // 4. పాప్-అప్ క్లోజ్ అయ్యి ప్రొఫైల్ ఫోటో కనిపిస్తోందని వెరిఫై చేయడం
    await expect(modal).toBeHidden({ timeout: 15000 });
    await expect(existingPhoto).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(1000);
    console.log(hasCustomPhoto ? '--- Profile Photo Updated Successfully ---' : '--- Profile Photo Uploaded Successfully ---');
  }


async verifyProfileDocumentActions() {
  // 1. RambabuKota_1019426.docx పక్కన ఉన్న 3 ఐకాన్లు (View, Download, Delete) కనిపిస్తున్నాయో చెక్ చేయడం
  const docIcons = this.profileDocSection.locator('button, mat-icon, svg');
  const iconCount = await docIcons.count();
  expect(iconCount).toBeGreaterThanOrEqual(3);

  // 2. మధ్యలో ఉన్న Download ఐకాన్ క్లిక్ చేసి ఫైల్ డౌన్‌లోడ్ చేసి downloads/ లో సేవ్ చేయడం
  const downloadIcon = docIcons.nth(iconCount - 2);
  const [download] = await Promise.all([
    this.page.waitForEvent('download', { timeout: 15000 }),
    downloadIcon.click()
  ]);

  const docFileName = download.suggestedFilename();
  await download.saveAs(`downloads/${docFileName}`);
  console.log('\n--- Profile Document Download Verified ---');
  console.log('Downloaded Profile Doc:', docFileName);

  // 3. చివరిలో ఉన్న Delete (డస్ట్‌బిన్) ఐకాన్ క్లిక్ చేసి, వచ్చే Confirm పాప్-అప్ లో Cancel క్లిక్ చేయడం (డాక్యుమెంట్ సేఫ్‌గా ఉంచడానికి)
  const deleteIcon = docIcons.last();
  await deleteIcon.click();

  const confirmDialog = this.page.getByRole('dialog');
  if (await confirmDialog.isVisible({ timeout: 5000 }).catch(() => false)) {
    await confirmDialog.getByRole('button', { name: /Cancel|No/i }).click();
    await expect(confirmDialog).toBeHidden({ timeout: 10000 });
    console.log('Profile Document Delete Confirmation Cancelled Safely');
  }
}

         async deleteProfilePhoto() {
    const profileCard = this.page.locator('div').filter({ hasText: /Emp ID:\s*1019426/ }).first();
    const existingPhoto = profileCard.locator('img.profile-image');

    // 1. ఫోటో మీద క్లిక్ చేసి "Profile Photo Upload" పాప్-అప్ ఓపెన్ చేయడం
    await existingPhoto.click({ force: true });

    const uploadModal = this.page.getByRole('dialog').filter({ hasText: 'Profile Photo Upload' });
    await expect(uploadModal).toBeVisible({ timeout: 10000 });

    // 2. HTML లో ఉన్న ఖచ్చితమైన mat-icon.delete-icon (Delete Photo) క్లిక్ చేయడం
    const redDeleteBtn = uploadModal.locator('mat-icon.delete-icon');
    await redDeleteBtn.click();

    // 3. కొత్తగా వచ్చే "Confirm Action" పాప్-అప్ లో ఎర్రటి "Delete" బటన్ క్లిక్ చేయడం
    const confirmDialog = this.page.getByRole('dialog').filter({ hasText: 'Confirm Action' });
    await expect(confirmDialog).toBeVisible({ timeout: 10000 });
    await confirmDialog.getByRole('button', { name: 'Delete' }).click();

    // 4. Confirm పాప్-అప్ మరియు Upload మోడల్ క్లోజ్ అయ్యి, డిఫాల్ట్ అవతార్ తిరిగి వచ్చిందని వెరిఫై చేయడం
    await expect(confirmDialog).toBeHidden({ timeout: 10000 });
    await expect(uploadModal).toBeHidden({ timeout: 10000 });
    await expect(existingPhoto).not.toHaveAttribute('src', /^data:image\//, { timeout: 10000 });
    console.log('--- Profile Photo Deleted Successfully ---');
  }

    async cleanSkillIfExists(skillName: string) {
    // 1. టేబుల్ లోడర్ ఆగిపోయి, కనీసం మొదటి రో కనిపించే వరకు వెయిట్ చేయడం
    await this.page.locator('#load').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await expect(this.skillsTableRows.first()).toBeVisible({ timeout: 15000 });

    // 2. స్కిల్ ఇప్పటికే టేబుల్‌లో ఉందో లేదో చెక్ చేయడం
    const matchingRows = this.skillsTableRows.filter({ hasText: skillName });
    const count = await matchingRows.count();

    if (count > 0) {
      console.log(`Skill "${skillName}" already exists (${count}) -> Deleting it first...`);
      for (let i = 0; i < count; i++) {
        await this.deleteSkill(skillName);
      }
    } else {
      console.log(`Skill "${skillName}" does not exist -> Proceeding directly to Add...`);
    }
  }

}