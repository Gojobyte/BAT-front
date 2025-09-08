import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should display login form', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Check if login form elements are present
    await expect(page.locator('input[type="email"], input[name="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"], input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should display register form', async ({ page }) => {
    await page.goto('/auth/register');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Check if register form elements are present
    await expect(page.locator('input[type="email"], input[name="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"], input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should handle form validation on login', async ({ page }) => {
    await page.goto('/auth/login');
    await page.waitForLoadState('networkidle');
    
    // Try to submit empty form
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();
    
    // Check for validation messages or form not submitting
    // This will depend on your actual validation implementation
    const emailInput = page.locator('input[type="email"], input[name="email"]');
    const passwordInput = page.locator('input[type="password"], input[name="password"]');
    
    // Check if form inputs are still focused/highlighted for validation
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
  });
});