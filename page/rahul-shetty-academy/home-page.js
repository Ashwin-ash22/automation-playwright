import { test, expect } from '@playwright/test';
import { Utility } from '../utility/utility-file'
module.exports.RahulShetty = class RahulShetty extends Utility {
    constructor(page) {
        super(page);
        this.page = page;
        this.l1Navigation = (text) => page.getByRole("link", { name: `${text}` }).nth(0);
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