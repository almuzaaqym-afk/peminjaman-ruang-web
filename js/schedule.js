/* ---------- Dev C: validasi jadwal ---------- */
const toMinutes = jam => { const [h, m] = jam.split(':').map(Number); return h * 60 + m; };
const isOverlap = (sA, eA, sB, eB) => toMinutes(sA) < toMinutes(eB) && toMinutes(sB) < toMinutes(eA);
const isAvailable = (list, { room, date, start, end }) =>
  !list.some(b => b.room === room && b.date === date && isOverlap(start, end, b.start, b.end));
