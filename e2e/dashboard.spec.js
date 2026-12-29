import { test, expect } from '@playwright/test';

test.describe('Dashboard - Authenticated', () => {
  test.use({ storageState: undefined });

  test('login form works with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'admin@oandamedicalcentre.com');
    await page.fill('input[type="password"]', 'password');
    await page.click('button[type="submit"]');

    await page.waitForURL(/\/dashboard/, { timeout: 10000 });
    await expect(page.locator('text=Overview')).toBeVisible();
  });

  test('login shows error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'wrong@email.com');
    await page.fill('input[type="password"]', 'wrongpass');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=error').or(page.locator('text=Invalid').or(page.locator('[class*="bg-red"]')))).toBeVisible();
  });
});

test.describe('Dashboard - Sidebar', () => {
  test('sidebar navigation is present', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'admin@oandamedicalcentre.com');
    await page.fill('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await page.waitForURL(/\/dashboard/, { timeout: 10000 });

    const sidebarLinks = ['Overview', 'Queue', 'Appointments', 'Patients', 'Doctors', 'Users', 'Payroll', 'Pharmacy', 'Lab', 'Radiology', 'Finance', 'Blog', 'Settings'];
    for (const name of sidebarLinks) {
      await expect(page.getByRole('link', { name })).toBeVisible();
    }
  });
});

test.describe('Dashboard - Blog Management', () => {
  test('blog management page loads with posts table', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'admin@oandamedicalcentre.com');
    await page.fill('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await page.waitForURL(/\/dashboard/, { timeout: 10000 });

    await page.goto('/dashboard/blog');
    await expect(page.locator('h1')).toContainText('Blog Posts');
    await expect(page.locator('table')).toBeVisible();
  });
});
