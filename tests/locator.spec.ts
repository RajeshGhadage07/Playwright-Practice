import {test, expect} from "@playwright/test"
test("Check login on playauto web", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    let UserName = page.locator("#name")
    let EmailField = page.locator ("#email")
    let AddressFeild = page.locator("#address")
    let SubmitButton = page.locator("#btn-submit-text-inputs")
    let loginMessage = page.locator("#text-inputs-status")

    await UserName.fill("Raj")
    await EmailField.fill("Raj123@gmail.com")
    await AddressFeild.fill("Thane")
    await SubmitButton.click()
    await expect(loginMessage).toContainText("submitted")

})