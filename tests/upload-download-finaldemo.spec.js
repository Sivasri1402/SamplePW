import { test, expect } from '@playwright/test'

const ExcelJS = require('exceljs')


async function writeExcelTest(searchText, updatePrice, change, filepath) {


    const workbook = new ExcelJS.Workbook()
    await workbook.xlsx.readFile(filepath)
    const worksheet = workbook.getWorksheet('Sheet1')
    const obj = await readExcelTest(worksheet, searchText)
    //write excel test
    const cellname = worksheet.getCell(obj.row, obj.colum + change.columnchange)
    console.log(cellname.value)// proice for kivi 399
    cellname.value = updatePrice//update as 600
    await workbook.xlsx.writeFile(filepath)
}

async function readExcelTest(worksheet, searchText) {
    let obj = { row: 0, colum: 0 }
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            //  console.log(cell.value)
            if (cell.value === searchText) {
                obj.row = rowNumber
                obj.colum = colNumber
                console.log(obj.row)//6
                console.log(obj.colum)//2
            }

        })
    })
    return obj

}


//apple price value changed to 700 and verify it present

test('final', async ({ page }) => {

    const fruitname = "Apple"
    const pricevalue = "700"

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")
    const downloadpromise = page.waitForEvent('download')
    await page.locator("#downloadButton").click()
    await downloadpromise;
    writeExcelTest(fruitname, pricevalue, { rowchange: 0, columnchange: 2 }, "D:/Playwright2/sample.xlsx")
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("D:/Playwright2/sample.xlsx")

    const textlocator = await page.getByText(fruitname)
    const desiredrow = await page.getByRole("row").filter({ has: textlocator })
    console.log(await desiredrow.locator("#cell-4-undefined").textContent())
    await expect(await desiredrow.locator("#cell-4-undefined")).toContainText(pricevalue)



})