import { test, expect } from '@playwright/test';
import { navigateToUrl } from '../utility/utility-file'
import { data } from '../../data/data.json'
import { Yopmail } from '../utility/yopmail'
import { Utility } from '../utility/utility-file'
module.exports.Login = class Login extends Utility {
    constructor(page) {
        super(page);
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'email@example.com' });
        this.passwordInput = page.getByRole('textbox', { name: 'enter your passsword' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.signOutButton = page.getByRole('button', { name: 'Sign Out' });
        this.dontHaveAccountText = page.getByText('Don\'t have an account?');
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.registerHeading = page.getByRole('heading', { name: 'Register' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.phoneNumberInput = page.getByRole('textbox', { name: 'enter your number' });
        this.maleRadio = page.getByRole('radio', { name: 'Male', exact: true });
        this.doctorCombobox = page.getByRole('combobox');
        this.registrationPasswordInput = page.getByRole('textbox', { name: 'Passsword' });
        this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password' });
        this.registerButton = page.getByRole('button', { name: 'Register' });
        this.checkAboveCheckboxText = page.getByText('*Please check above checkbox');
        this.passwordMismatchText = page.getByText('Password and Confirm Password');
        this.registrationCheckbox = page.getByRole('checkbox');
        this.firstNameRequiredText = page.getByText('*First Name is required');
        this.emailRequiredText = page.getByText('*Email is required');
        this.phoneNumberRequiredText = page.getByText('*Phone Number is required');
        this.passwordRequiredText = page.getByText('*Password is required');
        this.confirmPasswordRequiredText = page.getByText('Confirm Password is required');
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

    async insertPassword(password) {
        try {
            console.log('Insert Password');
            await this.fill(this.passwordInput, password);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Password');
        }
    }

    async clickLoginButton() {
        try {
            console.log('Click Login Button');
            await this.click(this.loginButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Login Button');
        }
    }

    async clickSignOutButton() {
        try {
            console.log('Click Sign Out Button');
            await this.click(this.signOutButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Sign Out Button');
        }
    }

    async clickDontHaveAccountText() {
        try {
            console.log('Click Do Not Have an Account Text');
            await this.click(this.dontHaveAccountText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Do Not Have an Account Text');
        }
    }

    async clickFirstNameInput() {
        try {
            console.log('Click First Name Input');
            await this.click(this.firstNameInput);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click First Name Input');
        }
    }

    async clickRegisterHeading() {
        try {
            console.log('Click Register Heading');
            await this.click(this.registerHeading);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Register Heading');
        }
    }

    async insertFirstName(firstName) {
        try {
            console.log('Insert First Name');
            await this.fill(this.firstNameInput, firstName);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert First Name');
        }
    }

    async insertLastName(lastName) {
        try {
            console.log('Insert Last Name');
            await this.fill(this.lastNameInput, lastName);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Last Name');
        }
    }

    async insertPhoneNumber(phoneNumber) {
        try {
            console.log('Insert Phone Number');
            await this.fill(this.phoneNumberInput, phoneNumber);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Phone Number');
        }
    }

    async checkMaleRadio() {
        try {
            console.log('Check Male Radio');
            await this.checkRadioBtn(this.maleRadio);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Check Male Radio');
        }
    }

    async selectDoctorOption() {
        try {
            console.log('Select Doctor Option');
            await this.selectDropDown(this.doctorCombobox, '1: Doctor');
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Select Doctor Option');
        }
    }

    async insertRegistrationPassword(password) {
        try {
            console.log('Insert Registration Password');
            await this.fill(this.registrationPasswordInput, password);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Registration Password');
        }
    }

    async insertConfirmPassword(password) {
        try {
            console.log('Insert Confirm Password');
            await this.fill(this.confirmPasswordInput, password);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Insert Confirm Password');
        }
    }

    async clickRegisterButton() {
        try {
            console.log('Click Register Button');
            await this.click(this.registerButton);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Register Button');
        }
    }

    async clickCheckAboveCheckboxText() {
        try {
            console.log('Click Check Above Checkbox Text');
            await this.click(this.checkAboveCheckboxText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Check Above Checkbox Text');
        }
    }

    async clickPasswordMismatchText() {
        try {
            console.log('Click Password Mismatch Text');
            await this.click(this.passwordMismatchText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Password Mismatch Text');
        }
    }

    async checkRegistrationCheckbox() {
        try {
            console.log('Check Registration Checkbox');
            await this.registrationCheckbox.check();
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Check Registration Checkbox');
        }
    }

    async clickFirstNameRequiredText() {
        try {
            console.log('Click First Name Required Text');
            await this.click(this.firstNameRequiredText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click First Name Required Text');
        }
    }

    async clickEmailRequiredText() {
        try {
            console.log('Click Email Required Text');
            await this.click(this.emailRequiredText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Email Required Text');
        }
    }

    async clickPhoneNumberRequiredText() {
        try {
            console.log('Click Phone Number Required Text');
            await this.click(this.phoneNumberRequiredText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Phone Number Required Text');
        }
    }

    async clickPasswordRequiredText() {
        try {
            console.log('Click Password Required Text');
            await this.click(this.passwordRequiredText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Password Required Text');
        }
    }

    async clickConfirmPasswordRequiredText() {
        try {
            console.log('Click Confirm Password Required Text');
            await this.click(this.confirmPasswordRequiredText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Confirm Password Required Text');
        }
    }

    async clickCheckAboveCheckboxAfterValidation() {
        try {
            console.log('Click Check Above Checkbox After Validation');
            await this.click(this.checkAboveCheckboxText);
        } catch (error) {
            console.error('An error occurred', error);
            throw new Error('Failed to Click Check Above Checkbox After Validation');
        }
    }
};