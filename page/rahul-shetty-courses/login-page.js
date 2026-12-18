import { test, expect } from '@playwright/test';
import { navigateToUrl } from '../utility/utility-file'
import { data } from '../../data/data.json'
import { Yopmail } from '../utility/yopmail'
import { Utility } from '../utility/utility-file'
module.exports.Login = class Login extends Utility {
    constructor(page) {
        super(page);
        this.page = page;
        this.loginLink = page.getByRole("link", { name: "Log in" });
        this.loginWithIdAndPasswordLink = page.getByRole("link", { name: "log in with a password" });
        this.emailAddress = page.getByRole("textbox", { name: "Email" });
        this.password = page.locator("//input[@id='password']");
        this.signInButton = page.locator("//input[@value='Log in']");
        this.name = page.locator("//input[@id='name']");
        this.sendCodeButton = page.getByTestId("btn-signup");
        this.otpBox = (index) => page.getByTestId(`otp-input-${index}`);
        this.verifyButton = page.locator("//span[text()='Verify']")
    }

    async clickLoginLink() {
        try {
            console.log('Click Login Link');
            await this.click(this.loginLink);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Login Link');
        }
    }

    async clickLoginWithIdAndPasswordLink() {
        try {
            console.log('Click Login With ID and Password Link');
            await this.click(this.loginWithIdAndPasswordLink);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Login With ID and Password Link');
        }
    }

    async insertEmailId(email) {
        try {
            console.log('Insert Email ID');
            await this.fill(this.emailAddress, email)
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Email ID');
        }
    }

    async insertPassword(password) {
        try {
            console.log('Insert Password');
            await this.fill(this.password, password)
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Password');
        }
    }

    async clickSignInButton() {
        try {
            console.log('Click Signin Button');
            await this.click(this.signInButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Signin Button');
        }
    }

    async insertName(name) {
        try {
            console.log('Insert Name');
            await this.fill(this.name, name)
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Name');
        }
    }

    async clickSendCodeButton() {
        try {
            console.log('Click Send Code Button');
            await this.click(this.sendCodeButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Send Code Button');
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

    async getOtp(newPage) {
        try {
            console.log('Get OTP');
            await newPage.locator('iframe[id="wm-mail-body"]').contentFrame().locator("(//td[@valign='top']//p)[3]").waitFor({ state: 'visible', timeout: 75000 });
            const otp = await newPage.locator('iframe[id="wm-mail-body"]').contentFrame().locator("(//td[@valign='top']//p)[3]").innerText();
            console.log(otp);
            const otpDigits = otp.split("");
            this.digit1 = otpDigits[0];
            this.digit2 = otpDigits[1];
            this.digit3 = otpDigits[2];
            this.digit4 = otpDigits[3];
            this.digit5 = otpDigits[4];
            this.digit6 = otpDigits[5];
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Get OTP');
        }
    }

    async insertOtp() {
        try {
            console.log('Insert OTP');
            await this.fill(this.otpBox(0), this.digit1)
            await this.fill(this.otpBox(1), this.digit2)
            await this.fill(this.otpBox(2), this.digit3)
            await this.fill(this.otpBox(3), this.digit4)
            await this.fill(this.otpBox(4), this.digit5)
            await this.fill(this.otpBox(5), this.digit6)
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert OTP');
        }
    }

    async createAccountWithUniqueEmail(context) {
        // Standalone function to generate a unique email ID
        function generateUniqueEmail() {
            const timestamp = Date.now();
            const randomNum = Math.floor(Math.random() * 1000);
            return `zoro${timestamp}${randomNum}@yopmail.com`;
        }
        console.log("Insert Email id");
        // Generate a unique email ID
        const uniqueEmail = generateUniqueEmail();
        console.log(`Generated unique email: ${uniqueEmail}`);
        // Use the unique email ID in the fill method
        await this.insertEmailId(uniqueEmail);
        await this.clickSendCodeButton();
        const newPage = await context.newPage();
        const yopmailpage = new Yopmail(newPage);
        await navigateToUrl(newPage, data.url.urlMessages.yopMail, data.url.yopMailUrl);
        await yopmailpage.insertEmailInYopmail(uniqueEmail);
        await yopmailpage.clickOpenInboxButton();
        await this.getOtp(newPage);
        await yopmailpage.closeYopmailPage();
        await this.insertOtp();
        await this.clickVerifyButton();
    }
};