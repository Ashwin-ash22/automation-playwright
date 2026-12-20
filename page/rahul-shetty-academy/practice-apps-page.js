import { test, expect } from '@playwright/test';
import { Utility } from '../utility/utility-file'
module.exports.PracticeApps = class PracticeApps extends Utility {
    constructor(page) {
        super(page);
        this.page = page;
        this.startPracticingButton = page.locator('//h3[text()="Client Dashboard"]//parent::div//parent::div//button')
        this.nameInput = page.getByRole('textbox', { name: 'Your Name*' });
        this.emailInput = page.getByRole('textbox', { name: 'Your Email*' });
        this.verifyButton = page.getByRole('button', { name: 'Verify & Continue' });
    }

    async clickStartPracticingButton() {
        try {
            console.log('Click Start Practicing Button');
            await this.click(this.startPracticingButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Start Practicing Button');
        }
    }

    async insertName(name) {
        try {
            console.log('Insert Name');
            await this.fill(this.nameInput, name);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Name');
        }
    }

    async insertEmail(email) {
        try {
            console.log('Insert Email');
            await this.fill(this.emailInput, email);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Email');
        }
    }

    async clickVerifyButton() {
        try {
            console.log('Click Verify Button');
            await this.click(this.verifyButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Verify Button');
        }
    }

};