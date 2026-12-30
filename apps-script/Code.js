// Runs inside the sending Gmail account. Setup: docs/specs/confirmation-email.md
function doPost(e) {
  var answer = { ok: false, error: 'failed' };
  try {
    var body = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || body.secret !== secret) {
      answer.error = 'unauthorized';
    } else {
      Gmail.Users.Messages.send({ raw: body.raw }, 'me');
      answer = { ok: true };
    }
  } catch (err) {
    console.error(err); // shown under Executions in Apps Script
  }
  return ContentService.createTextOutput(JSON.stringify(answer)).setMimeType(ContentService.MimeType.JSON);
}
