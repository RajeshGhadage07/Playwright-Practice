import {test, expect} from "@playwright/test"
test("Check login on DemoBlaze", async({page})=>{
    await page.goto("https://www.demoblaze.com")
    await page.getByRole("button", {name:"log in"}).click()
    await expect (page.getByRole("heading",{name: "Log in", exact: true})).toBeVisible()
    await expect (page.getByRole("input", {name: "Username", exact: true})).toBeVisible()
    await expect (page.getByRole("input", {name: "Password", exact: true})).toBeVisible()

})

//--------------------------------------------------------------------------------------------------
