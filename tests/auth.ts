import {test as setup, expect} from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

const env = (process.env.ENV||'QA').toUpperCase();

const LoginURL:any = process.env[`${env}_BASE_URL`];
const Admin_username:any = process.env[`${env}_USERNAME`];
const Admin_password:any = process.env[`${env}_PASSWORD`];

setup('Authenticate', async({page})=>{
await page.goto(LoginURL);
await page.getByPlaceholder('Email').fill(Admin_username);
await page.getByPlaceholder('Password').fill(Admin_password);
await page.locator('#submit').click();

await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
await page.context().storageState({path: 'storage.json' });
});

