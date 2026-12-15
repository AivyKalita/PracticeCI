import {test as base, expect} from '@playwright/test';
import { tableContactStep } from './steps/tableContactStep';
import { addNewContactStepClass } from './steps/addNewContactStep';

type AllFixtures = {
    selectedFixture1: tableContactStep;
    selectedFixture2: addNewContactStepClass;
}

const Aivytest = base.extend<AllFixtures>({
    storageState: 'storage.json',
    selectedFixture1: async ({ page }, use) => {
        await page.goto('https://thinking-tester-contact-list.herokuapp.com/contactList');
        await use(new tableContactStep(page));
    },

    selectedFixture2: async({ page }, use)=>{
        await page.goto('https://thinking-tester-contact-list.herokuapp.com/addContact');
        await use(new addNewContactStepClass(page));
    }

});



export {Aivytest, expect};

