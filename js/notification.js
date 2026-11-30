/* ---------- Dev D: notifikasi ---------- */
function notify(username, message, type) {
  inbox.unshift({ username, message, type: type || 'ok', time: new Date().toLocaleTimeString('id-ID') });
}
