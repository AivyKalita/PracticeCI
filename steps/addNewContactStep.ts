import {Page, expect} from '@playwright/test';
import {addNewContactPageClass} from '../pages/addNewContactPage';

export class addNewContactStepClass{

    readonly addContactStep: addNewContactPageClass;
    

constructor (private constep: Page){
    this.addContactStep = new addNewContactPageClass(constep);
   
}

async Fill_Contact_Details(FN: string, LN: string, DOB: string, email: string, phone: string, address1: string, address2: string, city: string, state: string, postalCode: string, country: string){
    await this.addContactStep.firstName.fill(FN);
    await this.addContactStep.lastName.fill(LN);
    await this.addContactStep.DOB.fill(DOB);
    await this.addContactStep.email.fill(email);
    await this.addContactStep.phoneNumber.fill(phone);
    await this.addContactStep.Address1.fill(address1);
    await this.addContactStep.Address2.fill(address2);
    await this.addContactStep.City.fill(city);
    await this.addContactStep.State.fill(state);
    await this.addContactStep.postalCode.fill(postalCode);
    await this.addContactStep.Country.fill(country);
};

async SubmitContactDetails(){
    await this.addContactStep.submitButton.click();

};

async CancelContactDetails(){
    await this.addContactStep.cancelButton.click();

};

async ValidateAfterCancel(){
    await expect(this.constep).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
}

async ValidateAfterSubmitContactDetails(){
    await expect(this.constep).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
}
}