var defAv = 'data:image/svg+xml;utf8,<svg xmlns="http://w3.org" viewBox="0 0 100 100"><text y="65" x="22" font-size="55">🧑‍🎤</text></svg>';

var pool = [
  { id: 0, n: '[ของ] หูแมว', ico: '🐱', r: 'Common', w: 25, rk: 1, t: 'cos', x: 36, y: -5, s: 65 },
  { id: 1, n: '[ของ] หน้ากากจิ้งจอก', ico: '🦊', r: 'Common', w: 20, rk: 1, t: 'cos', x: 36, y: 25, s: 70 },
  { id: 2, n: '[ของ] แว่นไซเบอร์', ico: '🕶️', r: 'Rare', w: 15, rk: 2, t: 'cos', x: 36, y: 22, s: 65 },
  { id: 3, n: '[ของ] เขามังกร', ico: '🐉', r: 'Epic', w: 5, rk: 3, t: 'cos', x: 35, y: -12, s: 75 },
  { id: 4, n: '[ของ] ปีกนางฟ้า', ico: '🪽', r: 'Epic', w: 3.8, rk: 3, t: 'cos', x: 22, y: 30, s: 130 },
  { id: 5, n: '[ของ] มงกุฎทอง', ico: '👑', r: 'Legend', w: 0.5, rk: 4, t: 'cos', x: 36, y: -15, s: 65 },
  { id: 6, n: '[ของ] วงแหวนเทพ', ico: '🔥', r: 'Mythic', w: 0.1, rk: 5, t: 'cos', x: 36, y: -20, s: 80 },
  { id: 7, n: '[ฉายา] มือใหม่', ico: '🏷️', r: 'Common', w: 20, rk: 1, t: 'tit' },
  { id: 8, n: '[ฉายา] นักสุ่ม', ico: '✨', r: 'Rare', w: 10, rk: 2, t: 'tit' },
  { id: 9, n: '[ฉายา] ราชันย์เทรด', ico: '⚡', r: 'Legend', w: 0.5, rk: 4, t: 'tit' },
  { id: 10, n: '[ฉายา] พระเจ้าไลฟ์', ico: '🩸', r: 'Mythic', w: 0.1, rk: 5, t: 'tit' }
];

var accounts = JSON.parse(localStorage.getItem('por_accounts') || '{}');
var curUser = localStorage.getItem('por_cur_user') || '';
var db = null;

function loadUser(u) {
  curUser = u;
  localStorage.setItem('por_cur_user', u);
  db = accounts[u];
  if (!Array.isArray(db.invA)) db.invA =;
  if (!Array.isArray(db.invB)) db.invB =;
  if (!db.wornC) db.wornC = {};
  if (!Array.isArray(db.hist)) db.hist = [];
  save();
}

function save() {
  if (!curUser || !db) return;
  accounts[curUser] = db;
  localStorage.setItem('por_accounts', JSON.stringify(accounts));
}

function doRegister() {
  var u = document.getElementById('authUser').value.trim();
  var p = document.getElementById('authPass').value.trim();
  if (!u || !p) return alert('กรุณากรอกชื่อบัญชีและรหัสผ่าน');
  if (accounts[u]) return alert('บัญชีนี้มีในระบบแล้วครับ');

  accounts[u] = {
    pass: p,
    name: u.split('@')[0],
    av: '',
    coin: 0,
    invA:,
    invB:,
    wornC: {},
    wornT: null,
    hist: [],
    fol: 0,
    trades: 0
  };

  loadUser(u);
  document.getElementById('authModal').style.display = 'none';
  renderAll();
  sysChat('🎉 สมัครสมาชิกสำเร็จ! เริ่มต้นด้วยเงิน 0 บาท เปิดไลฟ์สดเพื่อหาเงินได้เลย!');
}

function doLogin() {
  var u = document.getElementById('authUser').value.trim();
  var p = document.getElementById('authPass').value.trim();
  if (!accounts[u] || accounts[u].pass !== p) {
    return alert('ชื่อบัญชีหรือรหัสผ่านไม่ถูกต้อง');
  }
  loadUser(u);
  document.getElementById('authModal').style.display = 'none';
  renderAll();
  sysChat('👋 ยินดีต้อนรับกลับมาคุณ ' + db.name);
}

function doLogout() {
  localStorage.removeItem('por_cur_user');
  location.reload();
}

function resetAll() {
  if (confirm('ล้างข้อมูลทั้งหมด?')) {
    localStorage.clear();
    location.reload();
  }
}
