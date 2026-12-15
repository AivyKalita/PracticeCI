import {Page, Locator} from '@playwright/test';

export class contactTablePage
{
    readonly addContactButton: Locator;
    readonly logOutButton: Locator;

constructor (private conspage: Page){

this.addContactButton = conspage.getByRole('button',{name:'Add a New Contact'});
this.logOutButton = conspage.getByRole('button',{name:'Logout'});

}}