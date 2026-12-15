import {Page, expect} from '@playwright/test';
import {contactTablePage} from '../pages/tableContactPage';


export class tableContactStep{

    readonly tableContactStep: contactTablePage;
    

constructor (private consteppage: Page)
{
   this.tableContactStep = new contactTablePage(consteppage);
}  
  

async ContactAdd() {
    await this.tableContactStep.addContactButton.click();
  }

async LogOut()
{

    await this.tableContactStep.logOutButton.click();
    
}

async ValidateNextPage(){
     
    await expect(this.consteppage).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/addContact');
}

async ValidateLoginPage(){
    await expect(this.consteppage).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
}

}
