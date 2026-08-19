import { test, expect } from '@playwright/test';
import fs from 'fs';

test('Deserialization', async () => {

    const jsonData = fs.readFileSync('employee.json', 'utf-8');

    const employee = JSON.parse(jsonData);

    console.log("Second Mobile Number:", employee.phone.mobile2);

    expect(employee.skills).toContain('api_testing');

});