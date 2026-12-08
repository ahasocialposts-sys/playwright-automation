
 import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.beforeEach(async({page})=>{
    const loginpage=new LoginPage(page);
  await loginpage.goto();
  await loginpage.login("standard_user","secret_sauce")
 
});
 
 
test('Login and verify product',async({page})=>{
        const loginpage=new LoginPage(page);
        loginpage.loginverification();
})