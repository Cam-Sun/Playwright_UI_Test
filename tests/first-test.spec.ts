import { test } from "@playwright/test"

// page is a feature, page. has lots of methods

// page.goto is a promise if await not used, promise does not use correctly
// test.beforeEach(async(page) => {

// })

//test.beforeAll() executed once 
test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard')
})

test.describe('suit1', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText("Forms").click()
    })

    test('this is a first test', async ({ page }) => {
        await page.getByText("Form Layouts").click()
    })

    test('this is another test', async ({ page }) => {

        await page.getByText("Datepicker").click()
    })
})

test.describe('suit 2', () => {

    test.beforeEach(async ({ page }) => {
        //find by Tag
        page.locator('input')

        //find by ID
        page.locator('exampleInputEmail1')

        //find by CLASS
        page.locator('.status-basic')

        //find by Atrribute
        page.locator('[placeholder="email"]')

        //find by FULL CLASS value
        page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

        //find by several selectors
        page.locator('input[placeholder="email"][nbinput]')

        //find by xpath (Not recommended)
        page.locator('//*[@id="exampleInputEmail1"]')

        //find by partial match Text
        page.locator(':text("Using")')


        //find by Exact match Text
        page.locator(':text-is("Using the Grid")')
    })
})


// test.afterEach() it is available but not ideal to use 
// 
//test.afterAll- executed at the very end
// using afterEach or afterAll considered not a really good practice in the test automation
// if the execution of the code inside of the afterEach hook failes, it may result in the failure of the next text within the spec file

// find by ID




