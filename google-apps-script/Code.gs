// Saves contact form requests to the Google Sheet this script belongs to.
//
// Setup:
// 1. Open the Google Sheet, then Extensions > Apps Script.
// 2. Replace everything there with this file and save.
// 3. Deploy > New deployment > Web app.
//      Execute as: Me
//      Who has access: Anyone
// 4. Allow the permissions, then copy the web app URL (it ends in /exec).
// 5. Paste it as sheetUrl in src/content.ts.
//
// After changing this script, use Deploy > Manage deployments > Edit > New
// version, so the URL stays the same.

const SHEET_NAME = 'Requests'
const HEADINGS = ['Date', 'Name', 'Phone', 'Service', 'Message']

function doPost(e) {
  const lock = LockService.getScriptLock()
  try {
    lock.waitLock(10000)

    const data = JSON.parse(e.postData.contents)
    const name = clean(data.name, 200)
    const phone = clean(data.phone, 40)
    const service = clean(data.service, 200)
    const message = clean(data.message, 1000)
    if (!name || !phone || !service) return reply(false)

    const book = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADINGS)
      sheet.setFrozenRows(1)
    }
    sheet.appendRow([
      new Date(),
      asText(name),
      asText(phone),
      asText(service),
      asText(message),
    ])
    SpreadsheetApp.flush()
    return reply(true)
  } catch (error) {
    console.error(error)
    return reply(false)
  } finally {
    lock.releaseLock()
  }
}

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength)
}

// The leading apostrophe makes Sheets keep the value as plain text, so "+91..."
// stays a phone number and nobody can submit a formula. It isn't displayed.
function asText(value) {
  return value ? "'" + value : ''
}

function reply(success) {
  return ContentService.createTextOutput(
    JSON.stringify({ success: success }),
  ).setMimeType(ContentService.MimeType.JSON)
}
