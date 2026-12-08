/** Skrip terikat (bound) ke Google Sheet. Menyimpan data di sheet "data": kolom A = kunci (apps, y2026, l_<logo>), kolom B = JSON. */
const SHEET = 'data';
function sh_() { const ss = SpreadsheetApp.getActiveSpreadsheet(); return ss.getSheetByName(SHEET) || ss.insertSheet(SHEET); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() {
  const o = { apps: null, years: {}, logos: {} };
  sh_().getDataRange().getValues().forEach(function (r) {
    if (!r[0]) return;
    var x; try { x = JSON.parse(r[1]); } catch (e) { return; }
    if (x === null) return;
    if (r[0] === 'apps') o.apps = x; else if (/^y\d+$/.test(r[0])) o.years[String(r[0]).slice(1)] = x;
    else if (/^l_[a-z0-9-]{1,40}$/.test(r[0])) o.logos[String(r[0]).slice(2)] = x;
  });
  return out_(o);
}
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (!/^(apps|y\d+|l_[a-z0-9-]{1,40})$/.test(b.key)) throw new Error('Kunci tidak valid');
    const s = sh_(), n = s.getLastRow();
    const keys = n ? s.getRange(1, 1, n, 1).getValues() : [];
    var row = keys.findIndex(function (r) { return r[0] === b.key; }) + 1;
    if (b.value === null) { if (row) s.deleteRow(row); return out_({ ok: true }); }
    if (!row) row = n + 1;
    s.getRange(row, 1, 1, 2).setValues([[b.key, JSON.stringify(b.value)]]);
    return out_({ ok: true });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}
