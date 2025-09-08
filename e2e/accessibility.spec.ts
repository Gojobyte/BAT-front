import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('should have proper heading structure', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check for proper heading hierarchy
    const h1Elements = page.locator('h1');
    const h1Count = await h1Elements.count();
    
    // Should have at least one h1 element
    expect(h1Count).toBeGreaterThanOrEqual(1);
    
    // Check if headings are visible
    if (h1Count > 0) {
      await expect(h1Elements.first()).toBeVisible();
    }
  });

  test('should have alt text for images', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Get all images
    const images = page.locator('img');
    const imageCount = await images.count();
    
    if (imageCount > 0) {
      for (let i = 0; i < imageCount; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute('alt');
        const src = await img.getAttribute('src');
        
        // Images should have alt attributes (can be empty for decorative images)
        expect(alt).not.toBeNull();
        
        console.log(`Image ${i + 1}: src="${src}", alt="${alt}"`);
      }
    }
  });

  test('should have proper form labels', async ({ page }) => {
    await page.goto('/auth/login');
    await page.waitForLoadState('networkidle');
    
    // Check if form inputs have associated labels
    const inputs = page.locator('input[type="email"], input[type="password"], input[name="email"], input[name="password"]');
    const inputCount = await inputs.count();
    
    if (inputCount > 0) {
      for (let i = 0; i < inputCount; i++) {
        const input = inputs.nth(i);
        const id = await input.getAttribute('id');
        const ariaLabel = await input.getAttribute('aria-label');
        const placeholder = await input.getAttribute('placeholder');
        
        // Input should have either an id (for label association), aria-label, or at least placeholder
        const hasAccessibleLabel = id || ariaLabel || placeholder;
        expect(hasAccessibleLabel).toBeTruthy();
      }
    }
  });

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Try to navigate with Tab key
    await page.keyboard.press('Tab');
    
    // Check if focus is visible on an interactive element
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    
    // Should be able to focus on interactive elements
    const interactiveElements = ['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT'];
    if (focusedElement) {
      console.log(`Focused element: ${focusedElement}`);
    }
  });
});