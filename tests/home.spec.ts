import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load the home page and display blog posts', async ({ page }) => {
    await page.goto('/');

    // Check that the page loaded
    await expect(page).toHaveTitle(/Lite Tech Blog/i);

    // Wait for posts to load
    await page.waitForSelector('[data-testid="blog-card"]', { timeout: 10000 });

    // Verify that blog posts are displayed
    const blogCards = await page.locator('[data-testid="blog-card"]').count();
    expect(blogCards).toBeGreaterThan(0);
  });

  test('should navigate to a blog post detail page', async ({ page }) => {
    await page.goto('/');

    // Wait for posts to load
    await page.waitForSelector('[data-testid="blog-card"]', { timeout: 10000 });

    // Click on the first blog post
    const firstPost = page.locator('[data-testid="blog-card"]').first();
    await firstPost.click();

    // Wait for navigation to complete
    await page.waitForURL(/\/posts\/\d+/);

    // Verify we're on a post detail page
    expect(page.url()).toMatch(/\/posts\/\d+/);
  });

  test('should load more posts when clicking load more button', async ({ page }) => {
    await page.goto('/');

    // Wait for initial posts to load
    await page.waitForSelector('[data-testid="blog-card"]', { timeout: 10000 });

    // Count initial posts
    const initialPostCount = await page.locator('[data-testid="blog-card"]').count();

    // Click load more button if it exists
    const loadMoreButton = page.getByRole('button', { name: /load more/i });
    if (await loadMoreButton.isVisible()) {
      await loadMoreButton.click();

      // Wait for new posts to load
      await page.waitForTimeout(1000);

      // Verify more posts are loaded
      const newPostCount = await page.locator('[data-testid="blog-card"]').count();
      expect(newPostCount).toBeGreaterThan(initialPostCount);
    }
  });
});
