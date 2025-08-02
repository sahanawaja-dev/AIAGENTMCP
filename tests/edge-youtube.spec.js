const { test, expect } = require('@playwright/test');

test('Launch Edge and navigate to YouTube', async ({ page }) => {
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

  // Verify that we are on YouTube
  await expect(page).toHaveTitle(/YouTube/);
  
  // Verify that the YouTube logo is visible
  const youtubeLogo = page.getByRole('link', { name: 'YouTube Home' });
  await expect(youtubeLogo).toBeVisible();

  // Take a screenshot of the homepage
  await page.screenshot({ path: 'youtube-homepage.png', fullPage: true });
});
