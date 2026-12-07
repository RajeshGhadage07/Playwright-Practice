//------------------Simplyfy version-------------------------------------------------
import {test, expect } from "playwright/test"
test("Check headphone in dynamic dropdown", async ({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    const searchprod = page.getByRole("textbox", {name: "Search for Products"})
    await searchprod.fill("head")
    const prodsearch = page.getByRole("option", {name:"Headphones", exact:true})
    await prodsearch.toBeVisible()
    await prodsearch.click()
    await expect(searchprod).toHaveValue("Headphones")
})
// -----------------------------------------------------------------
// ---------------------------Non simplyfied version----------------------
test("Check headphones in dynamic dropdown", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html")
    await page.getByRole("textbox", {name:"Search for Products"}).fill("head")
    await expect (page.getByRole("option", {name:"Headphone", exact:true})).toBeVisible()
    await page.getByRole("option", {name: "Headphone", exact:true}).click()
    await page.getByRole("textbox", {name:"Search for Products"}).toHaveValue("Headphone")

    
})