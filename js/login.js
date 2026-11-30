/* ---------- Dev A: login ---------- */
function login(username, password) {
  if (!username || !password) return { success: false, message: 'Username dan password wajib diisi' };
  const u = USERS.find(x => x.username === username && x.password === password);
  if (!u) return { success: false, message: 'Username atau password salah' };
  return { success: true, user: { username: u.username, nama: u.nama } };
}
