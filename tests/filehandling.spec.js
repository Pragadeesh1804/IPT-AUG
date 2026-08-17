import {test} from '@playwright/test';

test('upload',async({page})=>{
     await page.goto('https://www.file.io/');
     await page.setInputFiles()
})