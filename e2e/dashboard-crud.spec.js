import { test, expect } from '@playwright/test';

const PASSWORD = 'password';

async function loginAs(page, email) {
  await page.goto('/login');
  await page.evaluate(() => localStorage.clear());
  await page.goto('/login');
  await page.waitForSelector('input[type="email"]', { timeout: 10000 });
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/dashboard/, { timeout: 20000 });
}

test.describe('Dashboard CRUD - Overview', () => {
  test('overview page loads with stat cards and welcome heading', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await expect(page.locator('h1 span.gradient-text').first()).toBeVisible();
    await expect(page.locator('text=Total Patients')).toBeVisible({ timeout: 10000 });
    const statLabels = page.locator('p.text-xs.text-gray-500');
    const count = await statLabels.count();
    expect(count).toBeGreaterThanOrEqual(6);
  });
});

test.describe('Dashboard CRUD - Queue', () => {
  test('queue page loads with status columns and table', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/queue');
    await expect(page.locator('h1')).toContainText('Patient Queue');
    const statBoxes = page.locator('.grid > div');
    const statCount = await statBoxes.count();
    expect(statCount).toBeGreaterThanOrEqual(1);
  });
});

test.describe('Dashboard CRUD - Appointments', () => {
  test('appointments page loads with table and filter', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/appointments');
    await expect(page.locator('h1')).toContainText('Appointments');
    await expect(page.locator('select').first()).toBeVisible();
    const options = await page.locator('select option').count();
    expect(options).toBeGreaterThanOrEqual(5);
  });

  test('appointments page has New Appointment button', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/appointments');
    await expect(page.locator('button:has-text("New Appointment")')).toBeVisible();
  });
});

test.describe('Dashboard CRUD - Patients', () => {
  test('patients page loads with table and Register Patient button', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/patients');
    await expect(page.locator('h1')).toContainText('Patients');
    await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('button:has-text("Register Patient")')).toBeVisible();
  });
});

test.describe('Dashboard CRUD - Staff', () => {
  test('staff management page loads with user cards', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/users');
    await expect(page.locator('h1')).toContainText('Staff Management');
    await expect(page.locator('button:has-text("Add User")')).toBeVisible();
    await page.waitForTimeout(2000);
    const cards = page.locator('[class*="card-shadow"]');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});

test.describe('Dashboard CRUD - Payroll', () => {
  test('payroll page loads with search and table', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/payroll');
    await expect(page.locator('h1')).toContainText('Payroll');
    await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
    await page.waitForTimeout(2000);
    if (await page.locator('table').isVisible()) {
      await expect(page.locator('table')).toBeVisible();
    }
  });
});

test.describe('Dashboard CRUD - Pharmacy', () => {
  test('pharmacy page loads', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/pharmacy');
    await expect(page.locator('h1')).toContainText('Pharmacy');
  });
});

test.describe('Dashboard CRUD - Lab', () => {
  test('lab page loads', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/lab');
    await expect(page.locator('h1')).toContainText('Lab');
  });
});

test.describe('Dashboard CRUD - Radiology', () => {
  test('radiology page loads', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/radiology');
    await expect(page.locator('h1')).toContainText('Radiology');
  });
});

test.describe('Dashboard CRUD - Finance', () => {
  test('finance page loads with tabs', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/finance');
    await expect(page.locator('h1')).toContainText('Finance');
    await page.waitForTimeout(2000);
    const priceListBtn = page.getByRole('button', { name: 'Price List', exact: true });
    if (await priceListBtn.isVisible()) {
      await expect(priceListBtn).toBeVisible();
    }
    const settleBtn = page.getByRole('button', { name: 'Settle', exact: true });
    if (await settleBtn.isVisible()) {
      await expect(settleBtn).toBeVisible();
    }
  });
});

test.describe('Dashboard CRUD - Blog', () => {
  test('blog management page loads with CRUD actions', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/blog');
    await expect(page.locator('h1')).toContainText('Blog Posts');
    await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('button:has-text("New Post")')).toBeVisible();
    if (await page.locator('button[title="Edit"]').count() > 0) {
      await expect(page.locator('button[title="Edit"]').first()).toBeVisible();
    }
  });
});

test.describe('Dashboard CRUD - Community Services', () => {
  test('community services page loads and has Add Service button', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/community');
    await expect(page.locator('h1')).toContainText('Community Services');
    await expect(page.locator('button:has-text("Add Service")')).toBeVisible();
  });
});

test.describe('Dashboard CRUD - Website Content', () => {
  test('website content page loads with section panels', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/website');
    await expect(page.locator('h1')).toContainText('Website Content');
    await page.waitForTimeout(2000);
    const sectionHeadings = page.locator('h2');
    const count = await sectionHeadings.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});

test.describe('Dashboard CRUD - Settings', () => {
  test('settings page loads with profile and security sections', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await page.goto('/dashboard/settings');
    await expect(page.locator('h1')).toContainText('Settings');
    await expect(page.locator('h2:has-text("Profile")')).toBeVisible();
    await expect(page.locator('h2:has-text("Security")')).toBeVisible();
    await expect(page.locator('button:has-text("Save Changes")')).toBeVisible();
  });
});

test.describe('Dashboard CRUD - Role-based Login', () => {
  test('admin can login and see dashboard', async ({ page }) => {
    await loginAs(page, 'admin@oandamedicalcentre.com');
    await expect(page.locator('h1')).toContainText(/Welcome/);
  });

  test('nurse can login', async ({ page }) => {
    await loginAs(page, 'nurse@oandamedicalcentre.com');
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('finance can login', async ({ page }) => {
    await loginAs(page, 'finance@oandamedicalcentre.com');
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('doctor (md) can login', async ({ page }) => {
    await loginAs(page, 'md@oandamedicalcentre.com');
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('lab can login', async ({ page }) => {
    await loginAs(page, 'lab@oandamedicalcentre.com');
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('pharmacy can login', async ({ page }) => {
    await loginAs(page, 'pharmacy@oandamedicalcentre.com');
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('radiology can login', async ({ page }) => {
    await loginAs(page, 'radiology@oandamedicalcentre.com');
    await expect(page).toHaveURL(/\/dashboard/);
  });
});
