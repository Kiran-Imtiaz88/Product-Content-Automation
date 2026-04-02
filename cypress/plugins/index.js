const xlsx = require('xlsx');
const fs = require('fs');

/**
 * @type {import('cypress').PluginConfig}
 */
module.exports = (on, config) => {
  on('task', {
    writeToExcel({ data, filePath }) {
      let ws, wb;
      if (fs.existsSync(filePath)) {
        wb = xlsx.readFile(filePath);
        ws = wb.Sheets[wb.SheetNames[0]];
        const json = xlsx.utils.sheet_to_json(ws);
        json.push(data);
        ws = xlsx.utils.json_to_sheet(json);
        wb.Sheets[wb.SheetNames[0]] = ws;
      } else {
        ws = xlsx.utils.json_to_sheet([data]);
        wb = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(wb, ws, 'Sheet1');
      }
      xlsx.writeFile(wb, filePath);
      return null;
    }
  });
};
