/* ---------- Tampilan ---------- */
const $ = id => document.getElementById(id);
function tampilPesan(el, text, ok) {
  el.className = 'msg ' + (ok ? 'ok' : 'bad');
  el.textContent = text;
}

function renderJadwal() {
  const tgl = $('viewDate').value;
  const wadah = $('sched');
  wadah.textContent = '';

  const head = document.createElement('div');
  head.className = 'sched-line hours';
  head.appendChild(document.createElement('div'));
  const tr = document.createElement('div');
  tr.className = 'track';
  for (let h = 7; h <= 17; h++) {
    const s = document.createElement('span');
    s.style.left = ((h * 60 - JAM_BUKA) / (JAM_TUTUP - JAM_BUKA) * 100) + '%';
    s.textContent = String(h).padStart(2, '0') + ':00';
    tr.appendChild(s);
  }
  head.appendChild(tr);
  wadah.appendChild(head);

  ROOMS.forEach(room => {
    const line = document.createElement('div');
    line.className = 'sched-line';
    const nm = document.createElement('div');
    nm.className = 'room-name';
    nm.textContent = room;
    const track = document.createElement('div');
    track.className = 'track';
    bookings.filter(b => b.room === room && b.date === tgl).forEach(b => {
      const el = document.createElement('div');
      el.className = 'slot';
      const span = JAM_TUTUP - JAM_BUKA;
      el.style.left = ((toMinutes(b.start) - JAM_BUKA) / span * 100) + '%';
      el.style.width = ((toMinutes(b.end) - toMinutes(b.start)) / span * 100) + '%';
      const t = document.createElement('b');
      t.textContent = b.start + ' - ' + b.end;
      el.appendChild(t);
      el.appendChild(document.createTextNode(b.username));
      el.title = `${b.room}, ${b.start}-${b.end}, ${b.username}`;
      track.appendChild(el);
    });
    line.appendChild(nm);
    line.appendChild(track);
    wadah.appendChild(line);
  });
}

function renderNotif() {
  const ul = $('notifList');
  ul.textContent = '';
  const mine = inbox.filter(n => n.username === sesi.username);
  if (!mine.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'Belum ada notifikasi. Ajukan peminjaman untuk memulai.';
    ul.appendChild(li);
    return;
  }
  mine.forEach(n => {
    const li = document.createElement('li');
    if (n.type === 'bad') li.className = 'bad';
    li.textContent = n.message;
    const t = document.createElement('time');
    t.textContent = n.time;
    li.appendChild(t);
    ul.appendChild(li);
  });
}

function tampilApp() {
  $('login').style.display = 'none';
  $('app').style.display = 'block';
  $('whoami').hidden = false;
  $('nama').textContent = sesi.nama + '  ';
  renderJadwal();
  renderNotif();
}

/* ---------- Event ---------- */
$('btnMasuk').addEventListener('click', () => {
  const r = login($('username').value.trim(), $('password').value);
  if (!r.success) return tampilPesan($('loginMsg'), r.message, false);
  sesi = r.user;
  tampilApp();
});
['username', 'password'].forEach(id =>
  $(id).addEventListener('keydown', e => { if (e.key === 'Enter') $('btnMasuk').click(); }));

$('btnKeluar').addEventListener('click', () => {
  sesi = null;
  $('app').style.display = 'none';
  $('whoami').hidden = true;
  $('login').style.display = 'block';
  $('password').value = '';
  $('loginMsg').className = ''; $('loginMsg').textContent = '';
});

$('btnPinjam').addEventListener('click', () => {
  const r = createBooking({
    username: sesi.username, room: $('room').value, date: $('date').value,
    start: $('start').value, end: $('end').value
  });
  tampilPesan($('bookMsg'), r.success ? 'Peminjaman berhasil dicatat' : r.message, r.success);
  if (r.success) $('viewDate').value = r.booking.date;
  renderJadwal();
  renderNotif();
});
$('viewDate').addEventListener('change', renderJadwal);

/* ---------- Inisialisasi ---------- */
muat();
ROOMS.forEach(r => { const o = document.createElement('option'); o.textContent = r; $('room').appendChild(o); });
$('date').value = hariIni;
$('viewDate').value = hariIni;
