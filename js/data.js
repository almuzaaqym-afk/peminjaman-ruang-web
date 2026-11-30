/* ---------- Data & penyimpanan ---------- */
const ROOMS = ['Lab 1', 'Lab 2', 'Ruang 301', 'Aula'];
const JAM_BUKA = 7 * 60, JAM_TUTUP = 18 * 60;
const USERS = [
  { username: 'budi', nama: 'Budi Santoso', password: 'budi123' },
  { username: 'sari', nama: 'Sari Dewi', password: 'sari123' }
];
const hariIni = new Date().toISOString().slice(0, 10);
let bookings = [{ id: 1, username: 'sari', room: 'Lab 1', date: hariIni, start: '08:00', end: '10:00' }];
let inbox = [];
let sesi = null;

function simpan() {
  try { localStorage.setItem('ruang-data', JSON.stringify({ bookings, inbox })); } catch (e) {}
}
function muat() {
  try {
    const d = JSON.parse(localStorage.getItem('ruang-data'));
    if (d && Array.isArray(d.bookings)) { bookings = d.bookings; inbox = d.inbox || []; }
  } catch (e) {}
}
