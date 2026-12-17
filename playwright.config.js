// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  //reporter: [['json', {outputfile:'report.js'}]],
 // reporter:[['junit',{outputFile:"report1.xml"}]],
  timeout: 30 * 1000, //40seconds test timeout global
  expect: {
    timeout: 5000, //assertion timeout global


  },



  use: {
    trace: 'on',
    browserName: 'webkit',
    headless: false,//--headed
    screenshot: 'on',



    actionTimeout: 30 * 1000,
    navigationTimeout: 30 * 1000,
    //action timeout global


  },



});

