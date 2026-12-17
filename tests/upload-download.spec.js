import{test,expect} from '@playwright/test'
const Exceljs = require('exceljs')

//let obj = { row: 0, column: 0 }

async function writeExcelTest(searchText,searchReplace,change,excelurl) {

    
    const workbook = new Exceljs.Workbook()
    await workbook.xlsx.readFile(excelurl)
    const worksheet = workbook.getWorksheet('Sheet1')
    const obj=await readExcelTest(worksheet,searchText)

    let cellname = worksheet.getCell(obj.row, obj.column+change.colchange)//
    console.log(change.colchange)
    console.log(cellname.value)
    cellname.value = searchReplace
    await workbook.xlsx.writeFile(excelurl)


}

async function readExcelTest(worksheet,searchText) {
    let obj = { row: 0, column: 0 }

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {

            //  console.log(cell.value)
            if (cell.value === searchText) {
                obj.row = rowNumber
                obj.column = colNumber
                console.log(obj.row)
                console.log(obj.column)
            }


        })
    })
    return obj;


}

test('pload and downlaoad', async({page})=>{

    const textsearch="Papaya"
    const updateprice="500"
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")

const downloadpromise=page.waitForEvent('download')
await page.locator("#downloadButton").click();
await downloadpromise;
writeExcelTest(textsearch,updateprice,{rowchange:0,colchange:2},"D:/Playwright2/download.xlsx")
await page.locator("#fileinput").click()
await page.locator("#fileinput").setInputFiles("D:/Playwright2/download.xlsx")

const textlocator=await page.getByText(textsearch)
const desiredrow=await page.getByRole('row').filter({has:textlocator})
const val=desiredrow.locator("#cell-4-undefined").textContent()
console.log(val)
await expect(desiredrow.locator("#cell-4-undefined")).toContainText(updateprice)

await page.waitForTimeout(5000)
})
//i want to chnage price value of papaya to 300 from 187
