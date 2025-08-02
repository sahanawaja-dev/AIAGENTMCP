const { test, expect } = require('@playwright/test');

test('Search and play first video about agentic ai test automation on YouTube', async ({ page }) => {
  // Navigate to YouTube
  await page.goto('https://www.youtube.com/');
  
  // Accept cookies if the dialog appears (common in some regions)
  try {
    const acceptButton = page.getByRole('button', { name: /accept|agree|reject all/i });
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }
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
  
  // Click the search button
  await page.getByRole('button', { name: 'Search' }).click();
  
  // Verify we are on the search results page
  await expect(page.url()).toContain('/results?search_query=agentic+ai+test+automation');
  
  // Wait for search results to load
  await page.waitForSelector('#contents');
  
  // Take a screenshot of search results
  await page.screenshot({ path: 'search-results.png' });

  // Find and click the first video in search results
  const firstVideo = page.locator('#contents ytd-video-renderer').first();
  await expect(firstVideo).toBeVisible();
  
  // Get the title of the video before clicking (for verification)
  const videoTitle = await firstVideo.locator('#video-title').textContent();
  console.log(`Playing video: ${videoTitle}`);
  
  // Click the video title to play
  await firstVideo.locator('#video-title').click();
  
  // Wait for the video player page to load
  await page.waitForSelector('video');
  
  // Verify we're on a video page
  await expect(page.url()).toContain('watch?v=');
  
  // Take a screenshot of the video page
  await page.screenshot({ path: 'video-playing.png' });

  // Wait a few seconds to ensure video starts playing
  await page.waitForTimeout(5000);
});
