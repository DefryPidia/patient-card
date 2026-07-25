const SECRET = "YOUR SECRET";
const SHEET_NAME = "YOUR SHEET TAB NAME";

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ error: "no body" });
    }

    const body = JSON.parse(e.postData.contents);

    if (body.secret !== SECRET) {
      return json({ error: "unauthorized" });
    }

    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    if (!sheet) return json({ error: "sheet not found" });

    // Leading apostrophe forces text — belt and suspenders alongside
    // the Plain text column format.
    sheet.appendRow([
      new Date(),
      String(body.firstName || ""),
      String(body.lastName || ""),
      "'" + String(body.dateOfBirth || ""),
      "'" + String(body.phoneNumber || ""),
    ]);

    return json({ ok: true });
  } catch (err) {
    return json({ error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
