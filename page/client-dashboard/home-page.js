import { test, expect } from '@playwright/test';
import { Utility } from '../utility/utility-file'
module.exports.Home = class Home extends Utility {
    constructor(page) {
        super(page);
        this.page = page;
        this.loginButton = page.getByRole("link", { name: "Sign Up" });
        this.registerButton = page.locator("//a[text()='Register']")
        this.profileIcon = page.locator("//img[contains(@alt, 'Profile image for')]");
        this.l1Navigation = (text) => page.getByRole("link", { name: `${text}` }).nth(0);
    }

    async launchUrl() {
        await this.page.goto('/');
    }

    async clickLoginButton() {
        try {
            console.log('Click Login Button');
            await this.waitFor(this.loginButton, 5000);
            await this.click(this.loginButton);
        } catch (error) {
            console.error('An error occurred', error)
            throw new Error('Failed to click Login Button')
        }
    }

    async verifyProfileIcon() {
        try {
            console.log('Verify Profile Icon');
            await this.waitFor(this.profileIcon, 10000);
            await this.verifyVisible(this.profileIcon);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Verify Profile Icon');
        }
    }

    async clickRegisterButton() {
        try {
            console.log('Click Rgister Button');
            await this.waitFor(this.registerButton, 5000);
            await this.click(this.registerButton);
        } catch (error) {
            console.error('An error occurred', error)
            throw new Error('Failed to click Rgister Button')
        }
    }

    async clickL1NavigationButton(text) {
        try {
            console.log('Click L1 Navigation ' + text + ' Button');
            await this.waitFor(this.l1Navigation(text), 5000);
            await this.click(this.l1Navigation(text));
        } catch (error) {
            console.error('An error occurred', error)
            throw new Error('Failed to click L1 Navigation Button')
        }
    }
};