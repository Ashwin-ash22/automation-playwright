import { test, expect } from '@playwright/test';
module.exports.Yopmail = class Yopmail {
    constructor(newPage) {
        this.newPage = newPage;
        this.emailInput = newPage.locator("//input[@id='yp-name']");
        this.openInboxButton = newPage.locator("//button[@class='yp-primary']");
        this.refresh = newPage.locator("//button[@id='refresh']");
        this.otp = newPage.locator('iframe[name="ifmail"]').contentFrame().locator("(//td[@valign='top']//p)[3]");
    }

    async insertEmailInYopmail(mail) {
        console.log('Insert Email in Yopmail');
        await this.emailInput.fill(mail);
    }

    async clickOpenInboxButton() {
        console.log('Click Open Inbox Button');
        await this.openInboxButton.click();
        let maxAttempts = 3; // prevent infinite loops
        let attempts = 0;
        while (attempts <= maxAttempts) {
            try {
                await this.otp.waitFor({ state: 'visible', timeout: 5000 });
                console.log("OTP Received");
                break;
            } catch {
                console.log("Mail is still empty, refreshing and retrying...");
                // await this.refresh.click();
                await this.newPage.reload()
                attempts++;
            }
        }
        if (attempts === maxAttempts) {
            console.error("Failed to add product to cart after multiple attempts.");
        }
    }

    async closeYopmailPage() {
        console.log('Close Yopmail');
        await this.newPage.close();
    }
};