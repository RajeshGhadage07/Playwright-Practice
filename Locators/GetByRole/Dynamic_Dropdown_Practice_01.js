import{test, expect} from "@playwright/test"
test("Check smartwatch in search product", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await page.getByRole("textbox", {name:"Search for Products"}).fill("sma")
    await expect(page.getByRole("option", {name:"Smart Watch", exact: true})).toBeVisible()
    await page.getByRole("option", {name:"Smart Watch", exact: true}).click()
    await page.getByRole("textbox", {name:"Search for Products"}).toHaveValue("Smart Watch")


})