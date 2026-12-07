import {test, expect} from "@playwright/test"
test("Verify saucedemo website", async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await expect(page.getByRole("heading", {name: "Swag Labs"})).toBeVisible()
    await expect(page.getByRole("button", {name: "Login"})).toBeVisible()
    await expect(page.getByRole("textbox", {name: "Username"})).toBeVisible()

})