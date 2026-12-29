import { test, expect } from '@playwright/test';

test.describe('Public Website - Page Loads', () => {
  test('homepage loads with all sections', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/O & A Medical Centre/);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('navigation links are present and clickable', async ({ page, isMobile }) => {
    await page.goto('/');
    if (isMobile) {
      await page.locator('button:has(svg.lucide-menu)').click();
      await page.waitForTimeout(600);
    }
    const links = ['Home', 'Services', 'Departments', 'Doctors', 'About', 'Accreditations', 'Blog', 'Contact'];
    for (const name of links) {
      await expect(page.getByRole('link', { name, exact: true }).first()).toBeVisible();
    }
  });

  test('hero section has call-to-action buttons', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /learn more/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /08033460998/ }).first()).toBeVisible();
  });
});

test.describe('Public Website - Navigation', () => {
  const pages = [
    { path: '/services', title: /comprehensive services/i },
    { path: '/departments', title: /Our Departments/i },
    { path: '/doctors', title: /medical team/i },
    { path: '/about', title: /About/i },
    { path: '/accreditations', title: /Accreditations/i },
    { path: '/contact', title: /Contact/i },
    { path: '/community-services', title: /Community Services/i },
    { path: '/privacy-policy', title: /Privacy/i },
    { path: '/terms-of-service', title: /Terms/i },
    { path: '/blog', title: /Blog/i },
  ];

  for (const { path, title } of pages) {
    test(`${path} loads successfully`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response.status()).toBe(200);
      await expect(page.locator('h1').last()).toBeVisible();
      await expect(page.locator('h1').last()).toContainText(title);
    });
  }
});

test.describe('Blog', () => {
  test('blog page shows article list', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.locator('h1').last()).toBeVisible();
    const articles = page.locator('a[href^="/blog/"]');
    await expect(articles.first()).toBeVisible({ timeout: 10000 });
    const count = await articles.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('blog post page loads with content and share buttons', async ({ page }) => {
    await page.goto('/blog');
    const firstArticle = page.locator('a[href^="/blog/"]');
    await expect(firstArticle.first()).toBeVisible({ timeout: 10000 });
    await firstArticle.first().click();
    await expect(page).toHaveURL(/\/blog\//);
    await expect(page.locator('h1').last()).toBeVisible();
    await expect(page.locator('span:has-text("Share")')).toBeVisible();
  });

  test('category filter works on blog page', async ({ page }) => {
    await page.goto('/blog');
    const categoryBtns = page.locator('button', { hasText: /Maternal Health|Child Health|General Health/ });
    await expect(categoryBtns.first()).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Community Services', () => {
  test('list page shows programmes and opens a detail page', async ({ page }) => {
    await page.goto('/community-services');
    await expect(page.locator('h1').last()).toBeVisible();

    const cards = page.locator('a[href^="/community-services/"]');
    await expect(cards.first()).toBeVisible({ timeout: 10000 });
    await cards.first().click();

    await expect(page).toHaveURL(/\/community-services\/\d+/);
    await expect(page.locator('h1').last()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'About this programme' })).toBeVisible();
  });
});

test.describe('Login Page', () => {
  test('login page loads with form and role selection', async ({ page, isMobile }) => {
    await page.goto('/login');
    if (isMobile) {
      await expect(page.locator('h1')).toBeVisible();
    } else {
      await expect(page.locator('h2').first()).toBeVisible();
    }
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });
});

test.describe('Doctor Profiles', () => {
  test('doctor list page shows doctors', async ({ page }) => {
    await page.goto('/doctors');
    await expect(page.locator('h1').last()).toBeVisible();
    const doctorLinks = page.locator('a[href^="/doctors/"]');
    await expect(doctorLinks.first()).toBeVisible();
    const count = await doctorLinks.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('doctor profile page loads', async ({ page }) => {
    await page.goto('/doctors');
    const firstLink = page.locator('a[href^="/doctors/"]');
    await expect(firstLink.first()).toBeVisible();
    await firstLink.first().click();
    await expect(page).toHaveURL(/\/doctors\//);
  });
});

test.describe('404 Page', () => {
  test('unknown route shows 404 page', async ({ page }) => {
    const response = await page.goto('/nonexistent-page');
    expect(response.status()).toBe(200);
    await expect(page.locator('text=404').or(page.locator('text=Page Not Found')).first()).toBeVisible();
  });
});
