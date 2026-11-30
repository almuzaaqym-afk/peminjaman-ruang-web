/* ---------- Dev B: peminjaman ---------- */
function createBooking({ username, room, date, start, end }) {
  if (!username || !room || !date || !start || !end)
    return { success: false, message: 'Semua field wajib diisi' };
  if (toMinutes(start) >= toMinutes(end))
    return { success: false, message: 'Jam selesai harus setelah jam mulai' };
  if (toMinutes(start) < JAM_BUKA || toMinutes(end) > JAM_TUTUP)
    return { success: false, message: 'Ruang hanya dapat dipinjam pukul 07:00 sampai 18:00' };
  if (!isAvailable(bookings, { room, date, start, end })) {
    notify(username, `Peminjaman ${room} pada ${date} pukul ${start}-${end} ditolak karena jadwal bentrok`, 'bad');
    simpan();
    return { success: false, message: 'Jadwal bentrok dengan peminjaman lain' };
  }
  const booking = { id: Date.now(), username, room, date, start, end };
  bookings.push(booking);
  notify(username, `Peminjaman ${room} pada ${date} pukul ${start}-${end} berhasil`);
  simpan();
  return { success: true, booking };
}
