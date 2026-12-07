import {test, expect} from"@playwright/test"
test("Multi Select DropDown check", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await expect(page.getByRole("combobox", {name:"Multi Select"}) ). toBeVisible()
    await page.getByRole("combobox", {name: "Multi Select"}).selectOption(["Nike", "Zara", "Puma"])
    await (page.getByRole("combobox", {name:"Multi Select"})).toHaveValues(["Nike", "Zara", "Puma"])
})
test("Multi Select option Simplify code", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    const Dropdown = page.getByRole("combobox", {name:"Multi Select"})
    await expect(Dropdown).toBeVisible()
    await (Dropdown).selectOption(["Nike", "Zara", "Puma"])
    await expect (Dropdown).toHaveValues(["Nike", "Zara", "Puma"])
    
})