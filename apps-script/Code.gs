/**
 * Receives each submitted answer from the survey page and adds it as a new row
 * to the "Responses" tab of this Google Sheet.
 * Paste this into Extensions → Apps Script of your Sheet, then deploy as a web app.
 */
const SHEET_NAME = 'Responses';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(data.cols);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, data.cols.length).setFontWeight('bold');
    }

    // Keep values as plain text so answers such as "No" or "0" are stored exactly.
    const row = data.row.map(v => (typeof v === 'number' ? v : String(v)));
    sheet.appendRow(row);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app URL in a browser shows this, so you can check it is live.
function doGet() {
  return ContentService.createTextOutput('Survey receiver is running.');
}
