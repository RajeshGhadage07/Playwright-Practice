import {test,expect} from "@playwright/test"
test("Static Dropdown Practice", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await expect(page.getByRole("combobox", {name: "Dropdowns"})).toBeVisible()
    await page.getByRole("combobox", {name:"select Country"}).selectOption("India")
    await expect(page.getByRole("combobox", {name:"select Country"})).toHaveValue("India")
})
test("Select Sorted Animal", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await expect(page.getByRole("combobox", {name:"Sorted Animals"})).toBeVisible()
    await page.getByRole("combobox", {name:"Sorted Animals"}).selectOption("cat")
    await expect(page.getByRole("combobox", {name:"Sorted Animals"})).toHaveValue("cat")
})
test("Change sorted animal to dog", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await expect(page.getByRole("combobox", {name:"Sorted Animals"})).toBeVisible()
    await page.getByRole("combobox", {name: "Sorted Animals"}).selectOption({label:"Dog"})
    await expect(page.getByRole("combobox", {name:"Sorted Animals"})).toHaveValue("Dog")
})