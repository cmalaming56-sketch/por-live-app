var defAv = '';

var pool = new Array(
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
);

var accounts = JSON.parse(localStorage.getItem('por_accounts') || '{}');
var curUser = localStorage.getItem('por_cur_user') || '';
var db = null;

function loadUser(u) {
  curUser = u;
  localStorage.setItem('por_cur_user', u);
  db = accounts[u];
  if (!Array.isArray(db.invA)) db.invA = new Array(0, 7);
  if (!Array.isArray(db.invB)) db.invB = new Array(2, 5, 6);
  if (!db.wornC) db.wornC = {};
  if (!Array.isArray(db.hist)) db.hist = new Array();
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
  if (!u || !p) return alert('กรุณากรอกอีเมลและรหัสผ่านให้ครบถ้วน');
  if (u.indexOf('@') === -1) return alert('กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (เช่น name@gmail.com)');
  if (accounts[u]) return alert('อีเมลนี้ถูกใช้สมัครสมาชิกไปแล้วครับ');

  accounts[u] = {
    pass: p,
    name: u.split('@')[0],
    av: '',
    coin: 0,
    invA: new Array(0, 7),
    invB: new Array(2, 5, 6),
    wornC: {},
    wornT: null,
    hist: new Array(),
    fol: 0,
    trades: 0
  };

  loadUser(u);
  document.getElementById('authModal').style.display = 'none';
  renderAll();
  sysChat('🎉 สมัครสมาชิกด้วยอีเมลสำเร็จ! เริ่มต้นด้วยเงิน 0 บาท เปิดไลฟ์สดเพื่อหาเงินได้เลย!');
}

function doLogin() {
  var u = document.getElementById('authUser').value.trim();
  var p = document.getElementById('authPass').value.trim();
  if (!accounts[u] || accounts[u].pass !== p) {
    return alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง (หากยังไม่มีบัญชีให้กดปุ่มสมัครบัญชี)');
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
  if (confirm('ต้องการล้างข้อมูลทั้งหมดใช่หรือไม่?')) {
    localStorage.clear();
    location.reload();
  }
}
