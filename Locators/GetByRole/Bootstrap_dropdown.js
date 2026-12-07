import {test, expect} from "@playwright/test"
test("Check bootstrap dropdown", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await page.getByRole("combobox", {name:"Select Job TItle"}).click()
    await expect(page.getByRole("option", {name: "Automation Tester", exact:true})).toBeVisible()
    await page.getByRole("option", {name:"Automation Tester", exact:true}).click()
    await page.getByRole("combobox", {name:"Select Job Title"}).toHaveValue("Automation Tester")
})
test("Select QA Lead from Job title dropdown", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await page.getByRole("combobox", {name:"Select Job Title"}).click()
    await page.getByRole("option", {name:"QA Lead", exact: true}).click()
    await expect(page.getByRole("combobox", {name: "Select Job Title"})).toHaveValue("QA Lead")
})