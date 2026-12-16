/**
 * Sift website contact form -> Google Sheet.
 *
 * Setup (about 2 minutes, once):
 * 1. Open the "Sift - Contact requests" sheet in Google Drive (folder "Sift").
 * 2. Extensions > Apps Script. Delete what's there, paste this whole file, click Save.
 * 3. Deploy > New deployment > type "Web app".
 *    Execute as: Me.  Who has access: Anyone.  Click Deploy and allow access.
 * 4. Copy the Web app URL (ends in /exec) and paste it into CONTACT_ENDPOINT in the
 *    website's index.html (or send it to Claude to do it).
 */
const SHEET_NAME = ''; // blank = first tab

function doPost(e) {
  const p = (e && e.parameter) || {};
  // Honeypot: real people never fill the hidden "website" field.
  if (p.website) return json({ ok: true });
  const clean = (v, n) => String(v || '').replace(/^[=+\-@]/, "'").slice(0, n); // block formula injection
  if (!p.email || !p.message) return json({ ok: false, error: 'missing fields' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
    sh.appendRow([new Date(), clean(p.name, 120), clean(p.email, 200), clean(p.topic, 60), clean(p.message, 4000), clean(p.page, 200)]);
  } finally {
    lock.releaseLock();
  }
  // Optional: email yourself on each new message. Uncomment the next line.
  // MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New Sift contact: ' + clean(p.topic, 60), clean(p.message, 4000) + '\n\nFrom: ' + clean(p.name,120) + ' <' + clean(p.email,200) + '>');
  return json({ ok: true });
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
