// tests/HomePage.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test.describe('CoudPouss Home Page Tests', () => {

  // Runs before every test case
  // Login first and navigate to Home page
  test.beforeEach(async ({ page,context }) => {

    // Browser location permission allow
    await context.grantPermissions(['geolocation']);

    // Dummy location set
    await context.setGeolocation({
      latitude: 23.0225,
      longitude: 72.5714
    });

    const login = new LoginPage(page);

    // Open login page
    await page.goto('https://coudpouss.prometteur.in/login');

    // Login with valid credentials
    await login.login('e38@yopmail.com', 'Test@123');

    // Verify user redirected to Home page
    await expect(page).toHaveURL(/home/);

  });


  // Verify Home page loads successfully and page scrolls till bottom

test.only('Verify Home Page Open And Scroll Till End', async ({ page }) => {

 
  const home = new HomePage(page);

  // Verify Home page loaded
    await home.verifyHomePageLoaded();

    // Wait popup load
    await page.waitForTimeout(2000);

    // If popup visible then click allow button
    const allowBtn = page.getByText('Allow while visiting the site');

    if (await allowBtn.isVisible().catch(() => false)) {
      await allowBtn.click();
    }

    // Scroll to page bottom
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });

    // Wait after scroll
    await page.waitForTimeout(3000);;

});

//   // Verify all important UI elements visible on Home page
//   test('Verify Home Page UI Elements', async ({ page }) => {

//     const home = new HomePage(page);

//     // Verify page loaded successfully
//     await home.verifyHomePageLoaded();

//     // Verify search box visible
//     await expect(page.locator(home.searchBox)).toBeVisible();

//     // Verify Book a Service button visible
//     await expect(page.locator(home.bookServiceBtn)).toBeVisible();

//     // Verify Explore Services menu visible
//     await expect(page.locator(home.exploreServicesMenu)).toBeVisible();

//     // Verify My Requests menu visible
//     await expect(page.locator(home.myRequestsMenu)).toBeVisible();

//   });

//   // Verify search functionality with valid service name
//   test('Verify Search Functionality', async ({ page }) => {

//     const home = new HomePage(page);

//     // Search Cleaning service
//     await home.searchService('Cleaning');

//     // Wait for results page
//     await page.waitForTimeout(2000);

//   });

//   // Verify Explore Services navigation works
//   test('Verify Explore Services Navigation', async ({ page }) => {

//     const home = new HomePage(page);

//     // Click Explore Services menu
//     await home.clickExploreServicesMenu();

//     // Wait after click
//     await page.waitForTimeout(2000);

//   });

//   // Verify My Requests page opens correctly
//   test('Verify My Requests Navigation', async ({ page }) => {

//     const home = new HomePage(page);

//     // Click My Requests
//     await home.clickMyRequests();

//     // Verify URL changed to My Requests page
//     await expect(page).toHaveURL(/my-requests/);

//   });

//   // Verify Book a Service button opens booking flow
//   test('Verify Book a Service Button', async ({ page }) => {

//     const home = new HomePage(page);

//     // Click Book a Service
//     await home.clickBookService();

//     // Wait for next page/modal
//     await page.waitForTimeout(2000);

//   });

//   // Verify Home Assistance category click works
//   test('Verify Home Assistance Category', async ({ page }) => {

//     const home = new HomePage(page);

//     // Click Home Assistance card
//     await home.clickHomeAssistance();

//     // Wait after click
//     await page.waitForTimeout(2000);

//   });

//   // Verify Explore All Services section visible after scroll
//   test('Verify Explore All Services Section', async ({ page }) => {

//     const home = new HomePage(page);

//     // Scroll to Explore section
//     await home.scrollToExploreSection();

//     // Verify section visible
//     await expect(page.locator(home.exploreSection)).toBeVisible();

//   });

//   // Verify Book Now button works in services section
//   test('Verify Book Now Button', async ({ page }) => {

//     const home = new HomePage(page);

//     // Scroll to service section
//     await home.scrollToExploreSection();

//     // Click Book Now
//     await home.clickBookNow();

//     // Wait after click
//     await page.waitForTimeout(2000);

//   });

//   // Verify Favorite Professionals section visible
//   test('Verify Favorite Professionals Section', async ({ page }) => {

//     const home = new HomePage(page);

//     // Scroll to Favorite Professionals
//     await home.scrollToFavoriteSection();

//     // Verify section visible
//     await expect(page.locator(home.favoriteSection)).toBeVisible();

//   });

//   // Verify View All button opens full professional list
//   test('Verify View All Button', async ({ page }) => {

//     const home = new HomePage(page);

//     // Scroll to Favorite Professionals section
//     await home.scrollToFavoriteSection();

//     // Click View All
//     await home.clickViewAll();

//     // Wait after click
//     await page.waitForTimeout(2000);

//   });

});