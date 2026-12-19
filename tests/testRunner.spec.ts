import {Aivytest, expect} from '../fixture';
import data from '../data.json';

//Aivytest.describe.configure({mode: 'serial'});

Aivytest.describe('Tests',()=>{

Aivytest ('Add contact button', async({selectedFixture1})=>{
    
   
    await selectedFixture1.ContactAdd();
    await selectedFixture1.ValidateNextPage();
});



Aivytest('Fill and submit contact details', async({selectedFixture2})=>{
    await selectedFixture2.Fill_Contact_Details(data);
  //  await selectedFixture2.ValidateAfterSubmitContactDetails();--here we have to enter the method to check the table data
});

/*Aivytest ('Fill and cancel contact details', async({selectedFixture2})=>{
    await selectedFixture2.Fill_Contact_Details(data);
    await selectedFixture2.CancelContactDetails();
    await selectedFixture2.ValidateAfterCancel();
});*/

Aivytest ('Log out after login', async({selectedFixture1})=>{
    await selectedFixture1.LogOut();
    await selectedFixture1.ValidateLoginPage();
});

})