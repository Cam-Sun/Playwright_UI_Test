import { test } from "@playwright/test"

// page is a feature, page. has lots of methods

// page.goto is a promise if await not used, promise does not use correctly
// test.beforeEach(async(page) => {

// })

//test.beforeAll() executed once 
test.beforeEach(async ({page})=>{
    await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
    // method click is promise so await is needed
    await page.getByText("Forms").click()
})

test('this is a first test', async ({ page }) => {
    // await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
    // // method click is promise so await is needed
    // await page.getByText("Forms").click()

    await page.getByText("Form Layouts").click()
})

test('this is another test', async ({ page }) => {
    // await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
    // // method click is promise so await is needed
    // await page.getByText("Forms").click()

    await page.getByText("Datepicker").click()
})

// test.afterEach() it is available but not ideal to use 
// 
//test.afterAll- executed at the very end
// using afterEach or afterAll considered not a really good practice in the test automation
// if the execution of the code inside of the afterEach hook failes, it may result in the failure of the next text within the spec file





