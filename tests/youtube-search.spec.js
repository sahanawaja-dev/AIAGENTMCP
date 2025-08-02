const { test, expect } = require('@playwright/test');

test('Search for AI based test automation on YouTube', async ({ page }) => {
  // Navigate to YouTube
  await page.goto('https://www.youtube.com/');
  
  // Accept cookies if the dialog appears (common in some regions)
  try {
    const acceptButton = page.getByRole('button', { name: /accept|agree|reject all/i });
    if (await acceptButton.isVisible())
      await acceptButton.click();
  } catch (e) {
    // Cookie dialog might not appear in all regions/conditions
    console.log('No cookie consent needed');
  }

  // Wait for the search input to be visible and click it
  await page.getByRole('searchbox', { name: 'Search' }).click();
  
  // Type the search query
  await page.getByRole('searchbox', { name: 'Search' }).fill('ai based test automation');
  
  // Press Enter to perform the search
  await page.getByRole('searchbox', { name: 'Search' }).press('Enter');
  
  // Verify we are on the search results page
  await expect(page.url()).toContain('/results?search_query=ai+based+test+automation');
  
  // Wait for search results to load
  await page.waitForSelector('#contents');
  
  // Verify that search results are displayed
  const searchResults = page.locator('#contents ytd-video-renderer');
  await expect(searchResults).toBeVisible();
  await expect(searchResults).toHaveCount({ minimum: 1 });
});
