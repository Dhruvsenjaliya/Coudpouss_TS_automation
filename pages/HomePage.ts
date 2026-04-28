// pages/HomePage.ts

import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class HomePage extends BasePage {

  // Header
  searchBox = 'input[placeholder="What are you looking for?"]';
  searchBtn = 'button[aria-label="Search"], button:has(svg)';
  exploreServicesMenu = 'text=Explore Services';
  myRequestsMenu = 'text=My Requests';
  bookServiceBtn = 'button:has-text("Book a Service")';
  notificationIcon = 'button:has(img[alt="notification"])';
  messageIcon = 'a[href*="chat"]';
  profileMenu = 'button[aria-label="Profile Menu"], img[alt*="tester"]';

  // Banner
  bannerTitle = 'text=Home Services At Your Doorstep';
  professionalCard = 'text=Professionals Connected Today';
  homeAssistance = 'button:has-text("Home Assistance")';

  // Explore Services Section
  exploreSection = 'text=Explore All Services';
  allBtn = 'button:has-text("All")';
  bookNowBtn = 'button:has-text("Book Now")';

  // Favorite Professionals
  favoriteSection = 'text=Favorite Professionals';
  viewAllBtn = 'button:has-text("View All")';

  async verifyHomePageLoaded() {
    await expect(this.page.locator(this.bannerTitle)).toBeVisible();
  }

  async searchService(service: string) {
    await this.fill(this.searchBox, service);
    await this.click(this.searchBtn);
  }

  async clickExploreServicesMenu() {
    await this.click(this.exploreServicesMenu);
  }

  async clickMyRequests() {
    await this.click(this.myRequestsMenu);
  }

  async clickBookService() {
    await this.click(this.bookServiceBtn);
  }

  async clickHomeAssistance() {
    await this.click(this.homeAssistance);
  }

  async scrollToExploreSection() {
    await this.page.locator(this.exploreSection).scrollIntoViewIfNeeded();
  }

  async clickBookNow() {
    await this.click(this.bookNowBtn);
  }

  async scrollToFavoriteSection() {
    await this.page.locator(this.favoriteSection).scrollIntoViewIfNeeded();
  }

  async clickViewAll() {
    await this.click(this.viewAllBtn);
  }

}