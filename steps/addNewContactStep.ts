import {Page, expect} from '@playwright/test';
import {addNewContactPageClass} from '../pages/addNewContactPage';
import { tableContactStep } from '../steps/tableContactStep';



export interface ContactDetails {//An interface is a contract or blueprint for TypeScript. Because your step file does not import data.json, TypeScript has no idea what properties exist inside the contactsData variable yet. Class can also be used but it adds extra code to your compiled bundle which increases runtime but interface completely is completely erased when compiled
  First_Name: string;
  Last_Name: string;
  DateOfBirth: string;
  Email: string;
  phoneNumber: string;
  Address1: string;
  Address2: string;
  City: string;
  State: string;
  postalCode: string;
  Country: string;
}
export class addNewContactStepClass{

    readonly addContactStep: addNewContactPageClass;
    readonly addNewButton: tableContactStep;

constructor (private constep: Page){
    this.addContactStep = new addNewContactPageClass(constep);
    this.addNewButton = new tableContactStep(constep);
}

async ValidateAfterCancel(){
    await expect(this.constep).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
}

async ValidateAfterSubmitContactDetails(){
    await expect(this.constep).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
}

async Fill_Contact_Details(contactsData: Record<string, ContactDetails>){//A for...of loop only works on lists (arrays), not on plain { } objects. Because data.json starts with { instead of [, looping directly over contactsData would cause an error.
//1. Object.values(contactsData) strips away the outer labels ("Contact1", "Contact2", "Contact3") and packs the inner objects into a temporary array:
   // for (const contactdata of Object.values(contactsData))
   const contactList =  Object.values(contactsData);
   for (let i=0; i< contactList.length; i++)
   {
    const contactdata = contactList[i];
    await this.addContactStep.firstName.fill(contactdata.First_Name);
    await this.addContactStep.lastName.fill(contactdata.Last_Name);
    await this.addContactStep.DOB.fill(contactdata.DateOfBirth);
    await this.addContactStep.email.fill(contactdata.Email);
    await this.addContactStep.phoneNumber.fill(contactdata.phoneNumber);
    await this.addContactStep.Address1.fill(contactdata.Address1);
    await this.addContactStep.Address2.fill(contactdata.Address2);
    await this.addContactStep.City.fill(contactdata.City);
    await this.addContactStep.State.fill(contactdata.State);
    await this.addContactStep.postalCode.fill(contactdata.postalCode);
    await this.addContactStep.Country.fill(contactdata.Country);
    await this.addContactStep.submitButton.click();
    await this.ValidateAfterSubmitContactDetails();
    if (i < contactList.length - 1) {
      await this.addNewButton.ContactAdd();
    }
    
}};

async SubmitContactDetails(){
    await this.addContactStep.submitButton.click();}



async CancelContactDetails(){
    await this.addContactStep.cancelButton.click();

}




}
