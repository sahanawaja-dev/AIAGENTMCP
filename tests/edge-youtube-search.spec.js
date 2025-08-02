const { test, expect } = require('@playwright/test');

test('Search for agentic ai test automation on YouTube - Microsoft Edge', async ({ page }) => {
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
  const searchBox = page.getByRole('searchbox', { name: 'Search' });
  await expect(searchBox).toBeVisible();
  await searchBox.click();
  
  // Type the search query
  await searchBox.fill('agentic ai test automation');
  
  // Click the search button (more reliable than pressing Enter)
  await page.getByRole('button', { name: 'Search' }).click();
  
  // Verify we are on the search results page
  await expect(page.url()).toContain('/results?search_query=agentic+ai+test+automation');
  
  // Wait for search results to load
  await page.waitForSelector('#contents');
  
  // Verify that search results are displayed
  const searchResults = page.locator('#contents ytd-video-renderer');
  await expect(searchResults).toBeVisible();
  await expect(searchResults).toHaveCount({ minimum: 1 });

  // Optional: Take a screenshot of the search results
  await page.screenshot({ path: 'search-results.png', fullPage: true });
});
