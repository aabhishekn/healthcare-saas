import { expect, test } from '@playwright/test';

test('core healthcare SaaS workflow works', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await page.getByRole('button', { name: 'Open demo workspace' }).click();

  await expect(page.getByRole('heading', { name: 'Operational Dashboard' })).toBeVisible();
  await expect(page.getByText('Ops Pulse')).toBeVisible();

  await page.getByRole('button', { name: 'Analytics' }).click();
  await expect(page.getByRole('heading', { name: 'Care Delivery Trends' })).toBeVisible();
  await expect(page.getByText('Cohort Mix')).toBeVisible();

  await page.getByRole('button', { name: 'Patients' }).click();
  await expect(page.getByRole('heading', { name: 'Patient Details' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Neel Rao/i })).toBeVisible();

  await page.getByLabel('Filter by risk').selectOption('High');
  await expect(page.getByText('PT-1091')).toBeVisible();

  await page.getByRole('button', { name: /Neel Rao/i }).click();
  await page.getByRole('button', { name: 'Mark action complete' }).click();
  await expect(page.getByRole('button', { name: 'Action completed' })).toBeDisabled();
  await expect(page.getByText('Completed action: Pulmonary consult')).toBeVisible();

  await page.getByPlaceholder('Document outreach, escalation, or care update').fill('Called pulmonology and confirmed same-day review.');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Called pulmonology and confirmed same-day review.')).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export CSV' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('clinicaops-patients.csv');
});
