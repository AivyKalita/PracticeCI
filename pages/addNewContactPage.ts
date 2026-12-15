import {Page, Locator} from '@playwright/test';

export class addNewContactPageClass{

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly DOB: Locator;
    readonly email: Locator;
    readonly phoneNumber: Locator;
    readonly Address1: Locator;
    readonly Address2: Locator;
    readonly City: Locator;
    readonly State: Locator;
    readonly postalCode: Locator;
    readonly Country: Locator;
    readonly submitButton: Locator;
    readonly cancelButton: Locator;

    constructor(private conspage: Page){
    this.firstName = conspage.locator('#firstName');
    this.lastName= conspage.locator('#lastName');
    this.DOB= conspage.locator('#birthdate');
    this.email= conspage.getByPlaceholder('example@email.com');
    this.phoneNumber= conspage.getByLabel('Phone:');
    this.Address1= conspage.getByLabel('Street Address 1:');
    this.Address2= conspage.getByPlaceholder('Address 2');
    this.City= conspage.locator('#city');
    this.State= conspage.locator('#stateProvince');
    this.postalCode= conspage.locator('#postalCode');
    this.Country= conspage.locator('#country');
    this.submitButton= conspage.getByRole('button',{name:'Submit'});
    this.cancelButton= conspage.getByRole('button',{name:'Cancel'});  
    }
}