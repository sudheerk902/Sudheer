import { test, expect } from '@playwright/test';
test.beforeAll(async()=>{
console.log('this is executed before all test method');
})
test.afterAll(async()=>{
console.log('this is executed after test method');
})
test.beforeEach(async()=>{
          console.log('before every test method');
})
test.afterEach(async()=>{
          console.log('after every test method will exeecute');
})
test.describe('group1',()=>{

test('test1', async ({ page }) => {
          console.log('test1 is executed...');
});

test('test2', async ({ page }) => {
          console.log('test2 is executed...');
});
});
test.describe.skip('group2',()=>{
test('test3', async ({ page }) => {
          console.log('test3 is executed...');
});

test('test4', async ({ page }) => {
          console.log('test4 is executed...');
});
});
