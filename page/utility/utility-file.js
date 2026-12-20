const { test, expect } = require('@playwright/test');
import { data } from '../../data/data.json'
module.exports.Utility = class Utility {

    async click(locator) {
        await locator.click();
    }

    async fill(locator, value) {
        await locator.fill(value);
    }

    async waitFor(locator, timeout = 10000) {
        await locator.waitFor({ state: 'visible', timeout });
    }

    async verifyVisible(locator) {
        await expect(locator).toBeVisible();
    }

    async checkRadioBtn(locator) {
        await locator.check();
    }

    async selectDropDown(locator, value) {
        await locator.selectOption(value);
    }

    async getCurrentUrl() {
        return this.page.url();
    }

    async verifyUrl(pageUrl, pageName) {
        try {
            console.log("verifying" + pageName + " url");
            // await this.page.waitForLoadState('networkidle');
            // const urlPattern = new RegExp(pageUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            // await this.page.waitForURL(urlPattern, { timeout: 30000 });
            const currentUrl = await this.getCurrentUrl();
            expect(currentUrl).toContain(pageUrl);
            console.log(currentUrl);
        } catch (error) {
            console.error('An error occurred: ', error);
            throw new Error('Failed to verifying' + pageName + 'url '); // This will fail the test case
        }
    }

     async launchUrl(launchUrl) {
        await this.page.goto(launchUrl);
    }
};

export async function navigateToUrl(page, launchedSite, url) {
    try {
        console.log('Navigate to URL ' + launchedSite);
        page.once('load', () => { console.log('page fully loaded'); })
        await page.goto(url);
    } catch (error) {
        console.error('An error occurred: ', error);
        throw new Error(' Failed to launch site/landing'); // This will fail the test case
    }
}

test.beforeEach(async ({ page }) => {
    await navigateToUrl(page, "RahulShetty_LaunchSite", data.url.baseUrl)
});