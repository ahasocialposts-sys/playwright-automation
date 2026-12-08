
import { chromium, expect } from '@playwright/test';

async function amazonTest() {

    // Launch Microsoft Edge
    const browser = await chromium.launch({
        channel: 'msedge',
        headless: false
    });

    const page = await browser.newPage();

    try {

        // Navigate to Amazon
        await page.goto('https://www.amazon.in');

        console.log("Amazon website launched");

        // Verify page title
        await expect(page).toHaveTitle(/Amazon/i);
        console.log("PASS: Amazon page title verified");

        // Verify Amazon logo
        await expect(page.locator('#nav-logo-sprites')).toBeVisible();
        console.log("PASS: Amazon logo is displayed");

        // Verify search textbox
        await expect(page.locator('#twotabsearchtextbox')).toBeVisible();
        console.log("PASS: Search textbox is displayed");

        // Verify search button
        await expect(page.locator('#nav-search-submit-button')).toBeVisible();
        console.log("PASS: Search button is displayed");

        // Verify account section
        await expect(page.locator('#nav-link-accountList')).toBeVisible();
        console.log("PASS: Account section is displayed");

        // Verify shopping cart
        await expect(page.locator('#nav-cart')).toBeVisible();
        console.log("PASS: Shopping cart is displayed");

        console.log("--------------------------------");
        console.log("SUCCESS: ALL ELEMENTS VERIFIED!");
        console.log("--------------------------------");

    } catch (error) {

        console.error("FAIL: Element verification failed", error);
        throw error;

    } finally {

        await browser.close();

    }
}

amazonTest();
