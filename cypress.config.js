const fs = require('fs');
const XLSX = require('xlsx');

module.exports = {
  e2e: {
    setupNodeEvents(on, config) {

      on('task', {
        writeToExcel({ data, sheetName, filePath }) {

          let workbook;

          // 1️⃣ If file exists → read it
          if (fs.existsSync(filePath)) {
            workbook = XLSX.readFile(filePath);
          } else {
            workbook = XLSX.utils.book_new();
          }

          // 2️⃣ Get or create sheet
          let worksheet = workbook.Sheets[sheetName];
          let existingData = [];

          if (worksheet) {
            existingData = XLSX.utils.sheet_to_json(worksheet);
          }

          // 3️⃣ Append new row
          existingData.push(data);

          const newWorksheet = XLSX.utils.json_to_sheet(existingData);
          workbook.Sheets[sheetName] = newWorksheet;

          // 4️⃣ Add sheet name if new
          if (!workbook.SheetNames.includes(sheetName)) {
            workbook.SheetNames.push(sheetName);
          }

          // 5️⃣ Write back to file
          XLSX.writeFile(workbook, filePath);

          return null;
        }
      });

      return config;
    },
    baseUrl: 'https://www.panhomestores.com',
    viewportWidth: 1920,
    viewportHeight: 1080,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 120000,
    retries: {
      runMode: 2,
      openMode: 0
    },
    env: {
      // Add any environment variables here
    },
    // Directories
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    downloadsFolder: 'cypress/downloads',
    fixturesFolder: 'cypress/fixtures',
  }
};

