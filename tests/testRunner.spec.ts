import {Aivytest, expect} from '../fixture';
import data from '../data.json';

//Aivytest.describe.configure({mode: 'serial'});

Aivytest.describe('Tests',()=>{

Aivytest ('Add contact button', async({selectedFixture1})=>{
    
   
    await selectedFixture1.ContactAdd();
    await selectedFixture1.ValidateNextPage();
});



Aivytest('Fill and submit contact details', async({selectedFixture2})=>{
    await selectedFixture2.Fill_Contact_Details(data.Contact1.First_Name, data.Contact1.Last_Name, data.Contact1.DateOfBirth, data.Contact1.Email, data.Contact1.phoneNumber, data.Contact1.Address1, data.Contact1.Address2, data.Contact1.City, data.Contact1.State, data.Contact1.postalCode, data.Contact1.Country);
    await selectedFixture2.SubmitContactDetails();
    await selectedFixture2.ValidateAfterSubmitContactDetails();
});

Aivytest ('Fill and cancel contact details', async({selectedFixture2})=>{
    await selectedFixture2.Fill_Contact_Details(data.Contact1.First_Name, data.Contact1.Last_Name, data.Contact1.DateOfBirth, data.Contact1.Email, data.Contact1.phoneNumber, data.Contact1.Address1, data.Contact1.Address2, data.Contact1.City, data.Contact1.State, data.Contact1.postalCode, data.Contact1.Country);
    await selectedFixture2.CancelContactDetails();
    await selectedFixture2.ValidateAfterCancel();
});

Aivytest ('Log out after login', async({selectedFixture1})=>{
    await selectedFixture1.LogOut();
    await selectedFixture1.ValidateLoginPage();
});

})