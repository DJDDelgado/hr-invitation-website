/**
 * HR Christmas Get-Together RSVP endpoint.
 * Create a Google Sheet, open Extensions > Apps Script, paste this code,
 * and deploy as a Web App with access set to Anyone.
 */
const SHEET_NAME = "RSVP Responses";

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const name = String(data.name || "").trim();
    const response = String(data.response || "").trim();
    const message = String(data.message || "").trim();

    if (!name || !["Attending", "Not Attending"].includes(response)) {
      return jsonOutput({ success: false, message: "Name and a valid response are required." });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Response", "Message"]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([new Date(), name, response, message]);
    return jsonOutput({ success: true, message: "RSVP saved." });
  } catch (error) {
    console.error(error);
    return jsonOutput({ success: false, message: "Unable to save RSVP." });
  }
}

function doGet() {
  return jsonOutput({ success: true, message: "HR Christmas RSVP endpoint is running." });
}

function jsonOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
