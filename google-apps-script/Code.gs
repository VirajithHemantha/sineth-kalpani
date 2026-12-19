// Saves RSVPs and wishes from the wedding website into this Google Sheet.
// Setup: open the sheet > Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).

var SHEET_ID = "1NDGpoPmSLolrRJ5YjBdn6z5GthmEapzU831MFAwxPGU";

var TABS = {
  rsvp: ["Date", "Name", "Attendance", "Guests", "Wishes"],
  wish: ["Date", "Name", "Message"],
};
var TAB_NAMES = { rsvp: "RSVP", wish: "Wishes" };

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // guests may submit at the same moment
    var d = JSON.parse(e.postData.contents);
    var name = clean(d.name, 120);
    if (!TABS[d.type] || !name) return reply({ ok: false, error: "Invalid data" });

    var row;
    if (d.type === "rsvp") {
      var attending = d.attend === "Attending";
      var guests = attending ? Math.min(Math.max(parseInt(d.count, 10) || 1, 1), 20) : 0;
      row = [new Date(), name, attending ? "Attending" : "Not attending", guests, clean(d.msg, 2000)];
    } else {
      var msg = clean(d.msg, 2000);
      if (!msg) return reply({ ok: false, error: "Invalid data" });
      row = [new Date(), name, msg];
    }
    getTab(d.type).appendRow(row);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app address in a browser shows this, to confirm it is live.
function doGet() {
  return reply({ ok: true, message: "Wedding form is connected" });
}

// Finds the tab, or creates it with headings the first time.
function getTab(type) {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(TAB_NAMES[type]) || ss.insertSheet(TAB_NAMES[type]);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(TABS[type]);
    sheet.getRange(1, 1, 1, TABS[type].length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trims text, and stops anything a guest types from running as a formula.
function clean(value, max) {
  var s = String(value == null ? "" : value).trim().slice(0, max);
  return /^[=+\-@']/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
