import {test, expect} from "@playwright/test"
test("Has title", async({page})=>{
    await page.goto("https://www.playwright.dev/")
    await expect(page).toHaveTitle(/playwright/)
})

// skipped test
test.skip("Skipped test", async({page})=>{
    // this test will be skipped
})

// focused test
test.only("focused test", async({page})=>{
    // only this test will be run
})

// Mark as failing
test.fail("expected to fail", async({page})=>{
    // this test is expected to fail
})