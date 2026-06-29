import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    // Assuming the dev server is running on the default port
    // Modify this if the port is different
    await page.goto('http://localhost:5173/');
  });

  test('Home page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Paper Trading/);
  });

  test('Navigation is visible', async ({ page }) => {
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
    
    // Check for specific links
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Features' })).toBeVisible();
  });

  test('Hero section is visible', async ({ page }) => {
    const heroHeading = page.locator('h1');
    await expect(heroHeading).toContainText('Trade Smarter');
  });

  test('CTA buttons are visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Get Started' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Learn More' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Register Now' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Contact Us' })).toBeVisible();
  });

  test('Footer is visible', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer).toContainText('All rights reserved');
  });
});
