/**
 * ETERNAL ELEGANCE — penerima RSVP dan buku tamu.
 * Tempel di Google Sheets: Ekstensi > Apps Script. Panduan: docs/google-sheets.md
 */
var MAX_GUESTS = 20;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    var name = clean_(d.name, 60);
    if (d.website || name.length < 2) return json_({ ok: false, error: "Data tidak valid" });

    lock.waitLock(10000); // cegah dua kiriman menulis bersamaan
    if (d.type === "rsvp") {
      var status = clean_(d.status, 20);
      var guests = Number(d.guests);
      if (["Hadir", "Tidak Hadir", "Masih Ragu"].indexOf(status) < 0 ||
          !(guests >= 0 && guests <= MAX_GUESTS && guests % 1 === 0)) {
        return json_({ ok: false, error: "Data tidak valid" });
      }
      sheet_("RSVP", ["Waktu", "Nama", "Kehadiran", "Jumlah"])
        .appendRow([new Date(), text_(name), status, guests]);
    } else if (d.type === "wish") {
      var message = clean_(d.message, 500);
      if (message.length < 3) return json_({ ok: false, error: "Data tidak valid" });
      sheet_("Ucapan", ["Waktu", "Nama", "Ucapan", "Sembunyikan"])
        .appendRow([new Date(), text_(name), text_(message), ""]);
    } else {
      return json_({ ok: false, error: "Jenis tidak dikenal" });
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "Server bermasalah" });
  } finally {
    lock.releaseLock();
  }
}

/** Hanya mengirim ucapan. Data RSVP tidak pernah dibuka ke publik. */
function doGet() {
  var rows = sheet_("Ucapan", ["Waktu", "Nama", "Ucapan", "Sembunyikan"]).getDataRange().getValues();
  var wishes = rows.slice(1)
    .filter(function (r) { return !String(r[3]).trim(); }) // isi apa saja = disembunyikan
    .slice(-50)
    .reverse()
    .map(function (r) { return { name: String(r[1]), message: String(r[2]) }; });
  return json_({ ok: true, wishes: wishes });
}

function clean_(value, max) {
  return String(value || "").trim().slice(0, max);
}

/** Tanda petik di depan memaksa teks biasa, sehingga rumus tidak dijalankan */
function text_(value) {
  return "'" + value;
}

function sheet_(name, headers) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name);
  if (!sheet) {
    sheet = book.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function json_(object) {
  return ContentService.createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}
