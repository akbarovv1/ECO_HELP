/**
 * ECOHELP - Ultimate Smart Ecological Platform (Sirdaryo viloyati, Xovos tumani)
 * Standalone Vanilla JavaScript Application
 */

// Coordinates for Xovos tumani markazi (Sirdaryo)
const XOVOS_CENTER = [40.2197, 68.8400];

// Xovos tumani mahallalari ro'yxati
const XOVOS_MAHALLAS = [
  'Binokor MFY',
  'Gulbahor MFY',
  'Mustaqillik MFY',
  'Xovosobod MFY',
  'Do‘stlik MFY',
  'Paxtakor MFY',
  'Sohibkor MFY',
  'Chamanzor MFY',
  'Bunyodkor MFY',
  'Istiqlol MFY',
  'Farhod MFY',
  'Bo‘ston MFY',
  'Qahramon MFY',
  'Husnobod MFY',
  'Tinchlik MFY',
  'Afrosiyob MFY'
];

// Initial realistic reports centered on Xovos tumani
const INITIAL_REPORTS = [
  {
    id: 'ECO-2026-0101',
    user_id: 'usr-001',
    user_name: 'Alisher Qodirov',
    user_phone: '+998 90 123 45 67',
    title: 'Mustaqillik shoh ko‘chasida to‘plangan maishiy chiqindilar',
    description: 'Xovos temiryo‘l vokzali va markaziy xiyobon oraliq qismida polietilen paketlar va plastik idishlar to‘planib qolgan. Shamol tufayli yo‘l chetiga sochilib ketmoqda.',
    category: 'kocha_chiqindi',
    severity: 'orta',
    address: 'Mustaqillik shoh ko‘chasi, 14-uy qarshisida',
    mahalla: 'Binokor MFY',
    city: 'Xovos tumani',
    lat: 40.2215,
    lng: 68.8420,
    status: 'tozalandi',
    image_before: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80',
    image_after: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    assigned_worker_id: 'emp-001',
    assigned_worker_name: 'Farrux Toirov (Xovos 1-son brigada)',
    points_awarded: 50,
    created_at: '2026-11-04T08:30:00Z',
    updated_at: '2026-11-05T14:20:00Z',
    cleaned_at: '2026-11-05T14:20:00Z',
    history: [
      { status: 'yangi', notes: 'Murojaat fuqaro tomonidan yuborildi', changed_by: 'Alisher Qodirov', created_at: '2026-11-04T08:30:00Z' },
      { status: 'qabul_qilindi', notes: 'Operator tomonidan tasdiqlandi va brigadaga yo‘naltirildi', changed_by: 'Admin Dilshod M.', created_at: '2026-11-04T09:15:00Z' },
      { status: 'tozalash_jarayonida', notes: 'Maxsus texnika hududga yetib bordi, tozalash ishlari boshlandi', changed_by: 'Farrux Toirov', created_at: '2026-11-05T11:00:00Z' },
      { status: 'tozalandi', notes: 'Hudud to‘liq tozalandi va dezinfeksiya qilindi', changed_by: 'Farrux Toirov', created_at: '2026-11-05T14:20:00Z' }
    ]
  },
  {
    id: 'ECO-2026-0102',
    user_id: 'usr-002',
    user_name: 'Shahnoza Karimova',
    user_phone: '+998 91 234 56 78',
    title: 'Gulbahor MFY hududida noqonuniy axlatxona',
    description: 'Eski omborxona orqasidagi bo‘sh yer maydoniga doimiy ravishda qurilish va maishiy chiqindilar to‘kib ketilmoqda. Maxsus konteyner o‘rnatish zarur.',
    category: 'noqonuniy_axlat',
    severity: 'yuqori',
    address: 'Paxtakor ko‘chasi, Markaziy bozor orqa tomoni',
    mahalla: 'Gulbahor MFY',
    city: 'Xovos tumani',
    lat: 40.2150,
    lng: 68.8350,
    status: 'tozalash_jarayonida',
    image_before: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
    assigned_worker_id: 'emp-002',
    assigned_worker_name: 'Akmal Boboyev (Tezkor brigada)',
    points_awarded: 0,
    created_at: '2026-11-06T10:15:00Z',
    updated_at: '2026-11-07T09:30:00Z',
    history: [
      { status: 'yangi', notes: 'Murojaat kelib tushdi', changed_by: 'Shahnoza Karimova', created_at: '2026-11-06T10:15:00Z' },
      { status: 'qabul_qilindi', notes: 'Inspektor hududni ko‘zdan kechirdi', changed_by: 'Admin Dilshod M.', created_at: '2026-11-06T12:00:00Z' },
      { status: 'tozalash_jarayonida', notes: 'Ekskavator va samosval jalb qilindi, tozalash davom etmoqda', changed_by: 'Akmal Boboyev', created_at: '2026-11-07T09:30:00Z' }
    ]
  },
  {
    id: 'ECO-2026-0103',
    user_id: 'usr-003',
    user_name: 'Jasur Saidov',
    user_phone: '+998 97 345 67 89',
    title: 'Do‘stlik MFY hududidagi ariqning ifloslanishi',
    description: 'Suv oqimi to‘xtab qolgan, ariq ichida plastik idishlar va xazonlar to‘planib qolgan. Ekin maydonlariga suv yetkazishda to‘siq bo‘lmoqda.',
    category: 'iflos_ariqlar',
    severity: 'yuqori',
    address: 'Do‘stlik kanali bo‘yi, 5-ferma yo‘li',
    mahalla: 'Do‘stlik MFY',
    city: 'Xovos tumani',
    lat: 40.2350,
    lng: 68.8600,
    status: 'tekshirilmoqda',
    image_before: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&w=800&q=80',
    assigned_worker_id: 'emp-001',
    assigned_worker_name: 'Farrux Toirov',
    points_awarded: 0,
    created_at: '2026-11-07T06:00:00Z',
    updated_at: '2026-11-07T08:00:00Z',
    history: [
      { status: 'yangi', notes: 'Ariq ifloslanishi xabar qilindi', changed_by: 'Jasur Saidov', created_at: '2026-11-07T06:00:00Z' },
      { status: 'tekshirilmoqda', notes: 'Suv xo‘jaligi va obodonlashtirish mutaxassisi hududga yo‘l oldi', changed_by: 'Operator Ziyodullo', created_at: '2026-11-07T08:00:00Z' }
    ]
  },
  {
    id: 'ECO-2026-0104',
    user_id: 'usr-004',
    user_name: 'Malika Ergasheva',
    user_phone: '+998 99 456 78 90',
    title: 'Xovosobod MFY yangi ko‘p qavatli uylar oldida qurilish qoldiqlari',
    description: 'Qurilish tashkiloti beton bo‘laklari va qum uyumlarini trotuarda qoldirib ketgan. Piyodalar va bolalar o‘tishiga xalal bermoqda.',
    category: 'qurilish_chiqindilari',
    severity: 'orta',
    address: 'Xovosobod ko‘chasi, 12-uy yonginasi',
    mahalla: 'Xovosobod MFY',
    city: 'Xovos tumani',
    lat: 40.2100,
    lng: 68.8250,
    status: 'yangi',
    image_before: 'https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?auto=format&fit=crop&w=800&q=80',
    points_awarded: 0,
    created_at: '2026-11-07T11:45:00Z',
    updated_at: '2026-11-07T11:45:00Z',
    history: [
      { status: 'yangi', notes: 'Murojaat kelib tushdi, operator ko‘rib chiqishi kutilmoqda', changed_by: 'Malika Ergasheva', created_at: '2026-11-07T11:45:00Z' }
    ]
  },
  {
    id: 'ECO-2026-0105',
    user_id: 'usr-005',
    user_name: 'Bekzod Rahimov',
    user_phone: '+998 93 567 89 01',
    title: 'Bunyodkor MFYda ko‘kalamzor hududdagi daraxt shoxlari sinishi',
    description: 'Yo‘l bo‘yidagi 3 tup yosh manzarali daraxtning shoxlari sindirilgan va qarovsiz tashlab ketilgan.',
    category: 'daraxt_kesilishi',
    severity: 'favqulodda',
    address: 'Madaniyat ko‘chasi, Madaniyat saroyi orqa tomoni',
    mahalla: 'Bunyodkor MFY',
    city: 'Xovos tumani',
    lat: 40.2280,
    lng: 68.8480,
    status: 'yangi',
    image_before: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    points_awarded: 0,
    created_at: '2026-11-07T13:10:00Z',
    updated_at: '2026-11-07T13:10:00Z',
    history: [
      { status: 'yangi', notes: 'Ekologiya inspeksiyasi nazorati uchun yuborildi', changed_by: 'Bekzod Rahimov', created_at: '2026-11-07T13:10:00Z' }
    ]
  },
  {
    id: 'ECO-2026-0106',
    user_id: 'usr-006',
    user_name: 'Dildora Umarova',
    user_phone: '+998 98 678 90 12',
    title: 'Sohibkor MFYda noqonuniy chiqindixona tozalab bo‘lindi',
    description: 'Mahalla chekkasidagi eski ariq bo‘yi to‘liq tozalab olindi, yangi ko‘chatlar o‘tqazish rejalashtirildi.',
    category: 'noqonuniy_axlat',
    severity: 'yuqori',
    address: 'Sohibkor ko‘chasi, 45-uy',
    mahalla: 'Sohibkor MFY',
    city: 'Xovos tumani',
    lat: 40.2050,
    lng: 68.8180,
    status: 'tozalandi',
    image_before: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80',
    image_after: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    assigned_worker_id: 'emp-002',
    assigned_worker_name: 'Akmal Boboyev',
    points_awarded: 50,
    created_at: '2026-11-02T09:00:00Z',
    updated_at: '2026-11-03T16:00:00Z',
    cleaned_at: '2026-11-03T16:00:00Z',
    history: [
      { status: 'yangi', notes: 'Murojaat qabul qilindi', changed_by: 'Dildora Umarova', created_at: '2026-11-02T09:00:00Z' },
      { status: 'tozalandi', notes: 'Hudud maxsus texnikalar yordamida to‘liq tozalandi', changed_by: 'Akmal Boboyev', created_at: '2026-11-03T16:00:00Z' }
    ]
  }
];

// Employees list
const EMPLOYEES = [
  { id: 'emp-001', name: 'Farrux Toirov', phone: '+998 90 777 11 22', brigade: 'Xovos tumani 1-son Obodonlashtirish brigadasi', district: 'Xovos markaziy hududi (Binokor, Mustaqillik)' },
  { id: 'emp-002', name: 'Akmal Boboyev', phone: '+998 91 888 33 44', brigade: 'Xovos tumani Tezkor tozalash brigadasi', district: 'Gulbahor va Paxtakor hududi' },
  { id: 'emp-003', name: 'Sarvar Jo‘rayev', phone: '+998 93 999 55 66', brigade: 'Sirdaryo viloyati Ekologiya inspeksiyasi Xovos guruhi', district: 'Xovosobod va Do‘stlik hududi' }
];

// Users preset profiles
const USERS = {
  user: {
    id: 'usr-001',
    full_name: 'Alisher Qodirov',
    phone: '+998 90 123 45 67',
    role: 'user',
    mahalla: 'Binokor MFY',
    city: 'Xovos tumani',
    points: 180,
    cleaned_count: 2
  },
  worker: {
    id: 'usr-worker',
    full_name: 'Farrux Toirov',
    phone: '+998 90 777 11 22',
    role: 'worker',
    mahalla: 'Gulbahor MFY',
    city: 'Xovos tumani',
    points: 850,
    cleaned_count: 14
  },
  admin: {
    id: 'usr-admin',
    full_name: 'Dilshod Mamadaliyev',
    phone: '+998 97 700 00 01',
    role: 'admin',
    mahalla: 'Mustaqillik MFY',
    city: 'Xovos tumani',
    points: 1200,
    cleaned_count: 45
  }
};

// Global App State
const state = {
  currentTab: 'home',
  activeRole: 'user', // 'user', 'worker', 'admin'
  currentUser: { ...USERS.user },
  reports: [],
  notifications: [],
  darkMode: localStorage.getItem('ecohelp_vanilla_dark') === 'true',
  selectedReportForReject: null,
  activeWorkerReport: null,
  homeMapInstance: null,
  fullMapInstance: null,
  modalMapInstance: null,
  modalMarker: null,
  fullMapMarkersLayer: null,
  homeMapMarkersLayer: null
};

// Initialize State from Storage
function initState() {
  const savedReports = localStorage.getItem('ecohelp_vanilla_reports_v1');
  if (savedReports && !savedReports.includes('Qarshi')) {
    state.reports = JSON.parse(savedReports);
  } else {
    state.reports = [...INITIAL_REPORTS];
    saveReports();
  }

  const savedNotifs = localStorage.getItem('ecohelp_vanilla_notifs_v1');
  if (savedNotifs) {
    state.notifications = JSON.parse(savedNotifs);
  } else {
    state.notifications = [
      {
        id: 'notif-1',
        title: 'Murojaatingiz tozalandi!',
        message: 'ECO-2026-0101 raqamli murojaatingiz Xovos tumani obodonlashtirish xodimlari tomonidan to‘liq tozalab bo‘lindi. Sizga 50 ball berildi!',
        type: 'points_added',
        is_read: false,
        created_at: '2026-11-05T14:20:00Z'
      },
      {
        id: 'notif-2',
        title: 'Xush kelibsiz!',
        message: 'ECOHELP platformasiga xush kelibsiz! Sirdaryo viloyati Xovos tumanini toza va go‘zal qilishda sizning hissangiz beqiyos.',
        type: 'system',
        is_read: true,
        created_at: '2026-11-01T10:00:00Z'
      }
    ];
    saveNotifs();
  }

  // Set theme class
  if (state.darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function saveReports() {
  localStorage.setItem('ecohelp_vanilla_reports_v1', JSON.stringify(state.reports));
}

function saveNotifs() {
  localStorage.setItem('ecohelp_vanilla_notifs_v1', JSON.stringify(state.notifications));
}

// Category helper labels
const CATEGORY_MAP = {
  kocha_chiqindi: { label: 'Ko‘chada chiqindi', icon: '🗑️', color: 'emerald' },
  noqonuniy_axlat: { label: 'Noqonuniy axlatxona', icon: '⚠️', color: 'amber' },
  qurilish_chiqindilari: { label: 'Qurilish chiqindilari', icon: '🧱', color: 'orange' },
  iflos_ariqlar: { label: 'Ifloslangan ariq/kanal', icon: '🌊', color: 'blue' },
  daraxt_kesilishi: { label: 'Daraxtlar kesilishi', icon: '🪓', color: 'rose' },
  boshqa: { label: 'Boshqa muammo', icon: '🌱', color: 'purple' }
};

// Status helper badges
const STATUS_MAP = {
  yangi: { label: 'Yangi murojaat', bg: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300', color: '#ef4444' },
  qabul_qilindi: { label: 'Qabul qilindi', bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300', color: '#eab308' },
  tekshirilmoqda: { label: 'Tekshirilmoqda', bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300', color: '#eab308' },
  tozalash_jarayonida: { label: 'Tozalanmoqda', bg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300', color: '#3b82f6' },
  tozalandi: { label: 'Tozalandi', bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', color: '#10b981' },
  rad_etildi: { label: 'Rad etildi', bg: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300', color: '#64748b' }
};

// Mask phone for regular citizens
function formatPhoneForRole(phone) {
  if (state.activeRole === 'admin' || state.activeRole === 'worker') {
    return phone;
  }
  // Mask middle digits: +998 90 *** ** 67
  return phone.replace(/(\+998\s*\d{2})\s*(\d{3})\s*(\d{2})\s*(\d{2})/, '$1 *** ** $4');
}

// Tab Switching Router
function switchTab(tabId) {
  // If user clicks worker or admin without being logged in, show Auth modal
  if (tabId === 'worker' && state.activeRole !== 'worker') {
    openAuthModal('worker');
    return;
  }
  if (tabId === 'admin' && state.activeRole !== 'admin') {
    openAuthModal('admin');
    return;
  }

  state.currentTab = tabId;

  // Toggle tab contents
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  const activeEl = document.getElementById(`tab-${tabId}`);
  if (activeEl) activeEl.classList.add('active');

  // Update navbar links active styling
  document.querySelectorAll('.nav-link').forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.className = 'nav-link px-3 py-2 rounded-xl text-sm font-semibold transition text-eco-700 bg-eco-50 dark:bg-eco-950/60 dark:text-eco-300';
    } else {
      btn.className = 'nav-link px-3 py-2 rounded-xl text-sm font-semibold transition text-slate-600 hover:text-eco-600 dark:text-slate-300 dark:hover:text-eco-400';
    }
  });

  // Re-render specific tab contents
  if (tabId === 'home') {
    renderHomeView();
  } else if (tabId === 'map') {
    setTimeout(() => initFullMap(), 100);
  } else if (tabId === 'reports') {
    renderReportsFeed();
  } else if (tabId === 'leaderboard') {
    renderLeaderboard();
  } else if (tabId === 'stats') {
    renderStatistics();
  } else if (tabId === 'worker') {
    renderWorkerPortal();
  } else if (tabId === 'admin') {
    renderAdminDashboard();
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Dark Mode Toggle
function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  if (state.darkMode) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('ecohelp_vanilla_dark', 'true');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('ecohelp_vanilla_dark', 'false');
  }
}

// Authentication & Role Switcher
function openAuthModal(targetRole = 'admin') {
  document.getElementById('auth-modal').classList.remove('hidden');
  document.getElementById('auth-target-role').value = targetRole;
  setAuthTab(targetRole);
  document.getElementById('auth-error').classList.add('hidden');
  document.getElementById('auth-login-input').value = '';
  document.getElementById('auth-password-input').value = '';
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.add('hidden');
}

function setAuthTab(role) {
  document.getElementById('auth-target-role').value = role;
  const adminTab = document.getElementById('auth-tab-admin');
  const workerTab = document.getElementById('auth-tab-worker');
  const titleEl = document.getElementById('auth-modal-title');

  if (role === 'admin') {
    adminTab.className = 'py-2 px-3 rounded-xl flex items-center justify-center gap-2 bg-purple-600 text-white font-bold transition';
    workerTab.className = 'py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 font-medium transition';
    titleEl.textContent = 'Administrator Kirishi';
    document.getElementById('auth-login-input').placeholder = 'admin';
  } else {
    workerTab.className = 'py-2 px-3 rounded-xl flex items-center justify-center gap-2 bg-blue-600 text-white font-bold transition';
    adminTab.className = 'py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 font-medium transition';
    titleEl.textContent = 'Tozalash Xodimi Kirishi';
    document.getElementById('auth-login-input').placeholder = 'xodim';
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const role = document.getElementById('auth-target-role').value;
  const login = document.getElementById('auth-login-input').value.trim().toLowerCase();
  const pass = document.getElementById('auth-password-input').value.trim();
  const errorEl = document.getElementById('auth-error');

  let valid = false;
  if (role === 'admin' && (login === 'admin' || login === 'xovos_admin') && (pass === 'admin123' || pass === '123456')) {
    valid = true;
  } else if (role === 'worker' && (login === 'xodim' || login === 'worker' || login === 'tozalash') && (pass === 'xodim123' || pass === '123456')) {
    valid = true;
  }

  if (valid) {
    state.activeRole = role;
    state.currentUser = { ...USERS[role] };
    updateRoleUI();
    closeAuthModal();
    switchTab(role);
  } else {
    errorEl.classList.remove('hidden');
    errorEl.textContent = 'Login yoki parol noto‘g‘ri kiritildi!';
  }
}

function handleLogout() {
  state.activeRole = 'user';
  state.currentUser = { ...USERS.user };
  updateRoleUI();
  if (state.currentTab === 'admin' || state.currentTab === 'worker') {
    switchTab('home');
  }
}

// Update Role indicator in Navbar & Footer
function updateRoleUI() {
  const roleBadge = document.getElementById('navbar-role-text');
  const roleIcon = document.getElementById('navbar-role-icon');
  const rolePointsBadge = document.getElementById('navbar-points-badge');
  const dbBtn = document.getElementById('navbar-database-btn');
  const footerDbBtn = document.getElementById('footer-database-btn');
  const logoutBtn = document.getElementById('navbar-logout-btn');
  const adminTabBtn = document.getElementById('nav-admin-tab');
  const workerTabBtn = document.getElementById('nav-worker-tab');
  const mobileDbBtn = document.getElementById('mobile-database-btn');
  const mobileLogoutBtn = document.getElementById('mobile-logout-btn');

  if (state.activeRole === 'admin') {
    roleBadge.textContent = 'Admin: Dilshod M.';
    roleIcon.innerHTML = `<svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`;
    rolePointsBadge.classList.add('hidden');
    dbBtn.classList.remove('hidden'); // SHOW DATABASE ONLY FOR ADMIN
    if (footerDbBtn) footerDbBtn.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    adminTabBtn.classList.remove('hidden');
    workerTabBtn.classList.add('hidden');
    if (mobileDbBtn) mobileDbBtn.classList.remove('hidden');
    if (mobileLogoutBtn) mobileLogoutBtn.classList.remove('hidden');
  } else if (state.activeRole === 'worker') {
    roleBadge.textContent = 'Xodim: Farrux T.';
    roleIcon.innerHTML = `<svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/></svg>`;
    rolePointsBadge.classList.add('hidden');
    dbBtn.classList.add('hidden'); // HIDE DATABASE
    if (footerDbBtn) footerDbBtn.classList.add('hidden');
    logoutBtn.classList.remove('hidden');
    workerTabBtn.classList.remove('hidden');
    adminTabBtn.classList.add('hidden');
    if (mobileDbBtn) mobileDbBtn.classList.add('hidden');
    if (mobileLogoutBtn) mobileLogoutBtn.classList.remove('hidden');
  } else {
    // Regular Citizen
    roleBadge.textContent = 'Fuqaro: Alisher Q.';
    roleIcon.innerHTML = `<svg class="w-4 h-4 text-eco-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`;
    rolePointsBadge.classList.remove('hidden');
    document.getElementById('user-points-val').textContent = state.currentUser.points;
    dbBtn.classList.add('hidden'); // HIDE DATABASE FROM REGULAR USER
    if (footerDbBtn) footerDbBtn.classList.add('hidden');
    logoutBtn.classList.add('hidden');
    adminTabBtn.classList.add('hidden');
    workerTabBtn.classList.add('hidden');
    if (mobileDbBtn) mobileDbBtn.classList.add('hidden');
    if (mobileLogoutBtn) mobileLogoutBtn.classList.add('hidden');
  }

  updateNotifBadge();
}

// Notifications System
function updateNotifBadge() {
  const badge = document.getElementById('notif-badge');
  const countEl = document.getElementById('notif-count');
  const filtered = getVisibleNotifications();
  const unread = filtered.filter(n => !n.is_read).length;

  if (unread > 0) {
    badge.classList.remove('hidden');
    countEl.textContent = unread;
  } else {
    badge.classList.add('hidden');
  }
}

function getVisibleNotifications() {
  // Regular citizen does NOT see internal worker assignment logs
  if (state.activeRole === 'user') {
    return state.notifications.filter(n => n.type !== 'worker_assigned');
  }
  if (state.activeRole === 'worker') {
    return state.notifications.filter(n => n.type === 'worker_assigned' || n.type === 'system' || n.type === 'status_change');
  }
  return state.notifications; // Admin sees all
}

function toggleNotificationDrawer() {
  const drawer = document.getElementById('notification-drawer');
  drawer.classList.toggle('hidden');
  if (!drawer.classList.contains('hidden')) {
    renderNotifications();
  }
}

function renderNotifications() {
  const container = document.getElementById('notifications-list');
  const notifs = getVisibleNotifications();

  if (notifs.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center text-slate-400 space-y-2">
        <svg class="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
        <div class="text-sm font-semibold">Hech qanday bildirishnoma yo‘q</div>
      </div>
    `;
    return;
  }

  container.innerHTML = notifs.map(n => `
    <div class="p-3.5 rounded-2xl border ${n.is_read ? 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800' : 'bg-eco-50/70 dark:bg-eco-950/40 border-eco-200 dark:border-eco-800'} transition cursor-pointer" onclick="markNotifRead('${n.id}')">
      <div class="flex items-center justify-between text-xs font-bold ${n.is_read ? 'text-slate-700 dark:text-slate-300' : 'text-eco-700 dark:text-eco-400'}">
        <span>${n.title}</span>
        <span class="text-[10px] text-slate-400 font-normal">${new Date(n.created_at).toLocaleDateString('uz-UZ')}</span>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${n.message}</p>
    </div>
  `).join('');
}

function markNotifRead(id) {
  const notif = state.notifications.find(n => n.id === id);
  if (notif) {
    notif.is_read = true;
    saveNotifs();
    renderNotifications();
    updateNotifBadge();
  }
}

function markAllNotifsRead() {
  state.notifications.forEach(n => n.is_read = true);
  saveNotifs();
  renderNotifications();
  updateNotifBadge();
}

// -------------------------------------------------------------
// Leaflet Maps Integration
// -------------------------------------------------------------

// Initialize Homepage Map Preview
function initHomeMap() {
  const mapContainer = document.getElementById('home-map-container');
  if (!mapContainer || state.homeMapInstance) return;

  state.homeMapInstance = L.map(mapContainer, {
    center: XOVOS_CENTER,
    zoom: 13,
    zoomControl: false
  });

  L.control.zoom({ position: 'bottomright' }).addTo(state.homeMapInstance);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap ECOHELP Xovos tumani',
    maxZoom: 19
  }).addTo(state.homeMapInstance);

  state.homeMapMarkersLayer = L.layerGroup().addTo(state.homeMapInstance);
  renderMapMarkers(state.homeMapMarkersLayer, state.homeMapInstance);
}

// Initialize Full Interactive Map View
function initFullMap() {
  const mapContainer = document.getElementById('full-map-container');
  if (!mapContainer) return;

  if (!state.fullMapInstance) {
    state.fullMapInstance = L.map(mapContainer, {
      center: XOVOS_CENTER,
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(state.fullMapInstance);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap ECOHELP Xovos tumani',
      maxZoom: 19
    }).addTo(state.fullMapInstance);

    state.fullMapMarkersLayer = L.layerGroup().addTo(state.fullMapInstance);
  } else {
    state.fullMapInstance.invalidateSize();
  }

  populateMahallaDropdown();
  filterAndRenderFullMap();
}

// Populate Mahalla filter options
function populateMahallaDropdown() {
  const dropdown = document.getElementById('filter-mahalla-select');
  if (!dropdown) return;
  dropdown.innerHTML = `<option value="all">Barcha mahallalar</option>` + 
    XOVOS_MAHALLAS.map(m => `<option value="${m}">${m}</option>`).join('');
}

// Filter and render markers on Full Map
function filterAndRenderFullMap() {
  if (!state.fullMapMarkersLayer) return;

  const searchVal = document.getElementById('map-search-input')?.value.toLowerCase().trim() || '';
  const statusVal = document.getElementById('filter-status-select')?.value || 'all';
  const categoryVal = document.getElementById('filter-category-select')?.value || 'all';
  const mahallaVal = document.getElementById('filter-mahalla-select')?.value || 'all';

  const filtered = state.reports.filter(r => {
    if (statusVal !== 'all' && r.status !== statusVal) return false;
    if (categoryVal !== 'all' && r.category !== categoryVal) return false;
    if (mahallaVal !== 'all' && r.mahalla !== mahallaVal) return false;
    if (searchVal) {
      const match = r.title.toLowerCase().includes(searchVal) || 
                    r.address.toLowerCase().includes(searchVal) || 
                    r.id.toLowerCase().includes(searchVal) ||
                    r.mahalla.toLowerCase().includes(searchVal);
      if (!match) return false;
    }
    return true;
  });

  renderMapMarkers(state.fullMapMarkersLayer, state.fullMapInstance, filtered);
}

// Render markers helper
function renderMapMarkers(layerGroup, mapInstance, reportsList = state.reports) {
  layerGroup.clearLayers();

  reportsList.forEach(report => {
    const meta = STATUS_MAP[report.status] || STATUS_MAP.yangi;
    const customIcon = L.divIcon({
      className: 'custom-eco-marker',
      html: `
        <div style="position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer; transform: translate(-50%, -100%);">
          <div style="background-color: ${meta.color}; width: 36px; height: 36px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; border: 3px solid #ffffff; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);">
            <span style="transform: rotate(45deg); color: white; font-size: 14px; font-weight: bold;">🌱</span>
          </div>
          ${report.status === 'tozalash_jarayonida' ? `<div style="position: absolute; width: 44px; height: 44px; border-radius: 50%; border: 2px solid ${meta.color}; animation: markerPulse 1.5s infinite; opacity: 0.75;"></div>` : ''}
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 36]
    });

    const marker = L.marker([report.lat, report.lng], { icon: customIcon });
    marker.on('click', () => {
      showMapDetailDrawer(report);
    });

    layerGroup.addLayer(marker);
  });
}

// Show active card on map click
function showMapDetailDrawer(report) {
  const card = document.getElementById('map-detail-card');
  if (!card) return;

  const statusMeta = STATUS_MAP[report.status] || STATUS_MAP.yangi;
  card.innerHTML = `
    <div class="relative h-40 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-700">
      <img src="${report.image_after || report.image_before}" alt="${report.title}" class="w-full h-full object-cover" />
      <button onclick="document.getElementById('map-detail-card').classList.add('hidden')" class="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center text-xs hover:bg-black/70">✕</button>
      <div class="absolute top-2 left-2">
        <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 text-slate-800 backdrop-blur shadow">${report.id}</span>
      </div>
      <div class="absolute bottom-2 left-2">
        <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${statusMeta.bg}">${statusMeta.label}</span>
      </div>
    </div>
    <div class="mt-3 space-y-1">
      <div class="flex items-center justify-between text-xs text-slate-400">
        <span class="font-bold text-eco-600 dark:text-eco-400">${report.mahalla}</span>
        <span>${new Date(report.created_at).toLocaleDateString('uz-UZ')}</span>
      </div>
      <h4 class="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">${report.title}</h4>
      <p class="text-xs text-slate-500 line-clamp-2">${report.description}</p>
      <div class="text-xs text-slate-400 pt-1">📍 ${report.address}</div>
      <button onclick="openTrackModalWithId('${report.id}')" class="w-full mt-3 py-2 rounded-xl bg-eco-600 hover:bg-eco-700 text-white text-xs font-bold transition">Murojaat tarixini kuzatish &rarr;</button>
    </div>
  `;
  card.classList.remove('hidden');
}

// Center map to Xovos
function resetMapToXovos() {
  if (state.fullMapInstance) {
    state.fullMapInstance.setView(XOVOS_CENTER, 13, { animate: true });
  }
}

// GPS Locate Me
function locateUserGPS() {
  if (!navigator.geolocation) {
    alert("Brauzeringiz GPS lokatsiyani qo‘llab-quvvatlamaydi.");
    return;
  }
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    if (state.fullMapInstance) {
      state.fullMapInstance.setView([latitude, longitude], 15, { animate: true });
      L.marker([latitude, longitude]).addTo(state.fullMapInstance)
        .bindPopup("<b>Sizning hozirgi joylashuvingiz</b>").openPopup();
    }
  }, err => {
    alert("GPS koordinatalarni olishda xatolik yuz berdi.");
  });
}

// -------------------------------------------------------------
// Report Creation Modal & Mini Map
// -------------------------------------------------------------
let selectedLat = 40.2197;
let selectedLng = 68.8400;
let uploadedImageBase64 = 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80';


/**
 * Sends a new-report notification through the server-side Vercel function.
 * Configure TELEGRAM_BOT_TOKEN and TELEGRAM_ADMIN_CHAT_ID in Vercel Environment Variables.
 * The browser never receives or stores the bot token.
 */
async function sendTelegramReportNotification(report) {
  try {
    const response = await fetch('/api/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'new_report',
        report: {
          id: report.id,
          user_name: report.user_name,
          user_phone: report.user_phone,
          title: report.title,
          category: report.category,
          description: report.description,
          neighborhood: report.mahalla,
          address: report.address,
          severity: report.severity,
          created_at: report.created_at
        }
      })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      console.warn('Telegram notification was not sent:', result.error || response.status);
    }
  } catch (error) {
    // Telegram downtime must never interrupt citizen report submission.
    console.warn('Telegram service is unavailable:', error);
  }
}

function openReportModal() {
  const modal = document.getElementById('report-modal');
  modal.classList.remove('hidden');
  document.body.classList.add('eco-modal-open');

  // Populate Mahallas
  const mahallaSelect = document.getElementById('report-mahalla-select');
  mahallaSelect.innerHTML = XOVOS_MAHALLAS.map(m => `<option value="${m}">${m}</option>`).join('');

  setTimeout(() => {
    initModalMiniMap();
  }, 150);
}

function closeReportModal() {
  const modal = document.getElementById('report-modal');
  if (modal) modal.classList.add('hidden');
  document.body.classList.remove('eco-modal-open');
  const successView = document.getElementById('report-success-view');
  const formView = document.getElementById('report-form-view');
  if (successView) successView.classList.add('hidden');
  if (formView) formView.classList.remove('hidden');
}

function initModalMiniMap() {
  const mapContainer = document.getElementById('modal-mini-map');
  if (!mapContainer) return;

  if (!state.modalMapInstance) {
    state.modalMapInstance = L.map(mapContainer, {
      center: [selectedLat, selectedLng],
      zoom: 14,
      zoomControl: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(state.modalMapInstance);

    state.modalMarker = L.marker([selectedLat, selectedLng], { draggable: true }).addTo(state.modalMapInstance);

    state.modalMarker.on('dragend', () => {
      const pos = state.modalMarker.getLatLng();
      selectedLat = pos.lat;
      selectedLng = pos.lng;
      reverseGeocodeFallback(pos.lat, pos.lng);
    });

    state.modalMapInstance.on('click', (e) => {
      state.modalMarker.setLatLng(e.latlng);
      selectedLat = e.latlng.lat;
      selectedLng = e.latlng.lng;
      reverseGeocodeFallback(e.latlng.lat, e.latlng.lng);
    });
  } else {
    state.modalMapInstance.invalidateSize();
  }
}

function reverseGeocodeFallback(lat, lng) {
  const idx = Math.abs(Math.floor((lat + lng) * 1000)) % XOVOS_MAHALLAS.length;
  const pickedMahalla = XOVOS_MAHALLAS[idx];
  document.getElementById('report-mahalla-select').value = pickedMahalla;
  document.getElementById('report-address-input').value = `Mustaqillik ko‘chasi, ${pickedMahalla}, Xovos tumani`;
}

function handleImageUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    uploadedImageBase64 = reader.result;
    document.getElementById('image-preview').src = uploadedImageBase64;
    document.getElementById('image-preview-container').classList.remove('hidden');
    document.getElementById('image-placeholder').classList.add('hidden');
  };
  reader.readAsDataURL(file);
}

function handleReportSubmit(e) {
  e.preventDefault();

  const title = document.getElementById('report-title-input').value.trim();
  const description = document.getElementById('report-desc-input').value.trim();
  const category = document.getElementById('report-category-select').value;
  const severity = document.getElementById('report-severity-select').value;
  const address = document.getElementById('report-address-input').value.trim();
  const mahalla = document.getElementById('report-mahalla-select').value;
  const userName = document.getElementById('report-name-input').value.trim() || state.currentUser.full_name;
  const userPhone = document.getElementById('report-phone-input').value.trim() || state.currentUser.phone;

  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const newId = `ECO-${year}-${rand}`;
  const now = new Date().toISOString();

  const newReport = {
    id: newId,
    user_id: state.currentUser.id,
    user_name: userName,
    user_phone: userPhone,
    title,
    description,
    category,
    severity,
    address,
    mahalla,
    city: 'Xovos tumani',
    lat: selectedLat,
    lng: selectedLng,
    status: 'yangi',
    image_before: uploadedImageBase64,
    points_awarded: 0,
    created_at: now,
    updated_at: now,
    history: [
      { status: 'yangi', notes: 'Murojaat muvaffaqiyatli ro‘yxatga olindi', changed_by: userName, created_at: now }
    ]
  };

  state.reports.unshift(newReport);
  saveReports();

  // Send a server-side Telegram notification. The bot token is never stored in browser code.
  sendTelegramReportNotification(newReport);

  // Add notification
  state.notifications.unshift({
    id: `notif-${Date.now()}`,
    title: 'Murojaatingiz qabul qilindi',
    message: `${newId} raqamli murojaatingiz qabul qilindi. Tez orada Xovos tumani tozalash brigadasi biriktiriladi.`,
    type: 'status_change',
    is_read: false,
    created_at: now
  });
  saveNotifs();
  updateNotifBadge();

  // Show confetti
  if (typeof confetti === 'function') {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  }

  // Switch to success view inside modal
  document.getElementById('report-form-view').classList.add('hidden');
  document.getElementById('report-success-view').classList.remove('hidden');
  document.getElementById('created-report-id-text').textContent = newId;

  // Refresh active views
  renderHomeView();
}

// -------------------------------------------------------------
// Report Tracking Modal (ID Search & Timeline)
// -------------------------------------------------------------
function openTrackModal() {
  document.getElementById('track-modal').classList.remove('hidden');
  document.getElementById('track-search-input').value = '';
  document.getElementById('track-result-container').classList.add('hidden');
  document.getElementById('track-not-found').classList.add('hidden');
}

function openTrackModalWithId(id) {
  openTrackModal();
  document.getElementById('track-search-input').value = id;
  searchReportById(id);
}

function closeTrackModal() {
  document.getElementById('track-modal').classList.add('hidden');
}

function handleTrackSearch(e) {
  e.preventDefault();
  const id = document.getElementById('track-search-input').value.trim();
  searchReportById(id);
}

function searchReportById(id) {
  const report = state.reports.find(r => r.id.toLowerCase() === id.toLowerCase());
  const resultContainer = document.getElementById('track-result-container');
  const notFound = document.getElementById('track-not-found');

  if (!report) {
    resultContainer.classList.add('hidden');
    notFound.classList.remove('hidden');
    return;
  }

  notFound.classList.add('hidden');
  resultContainer.classList.remove('hidden');

  const statusMeta = STATUS_MAP[report.status] || STATUS_MAP.yangi;
  document.getElementById('track-card-id').textContent = report.id;
  document.getElementById('track-card-status').className = `px-2.5 py-0.5 rounded-full text-xs font-bold ${statusMeta.bg}`;
  document.getElementById('track-card-status').textContent = statusMeta.label;
  document.getElementById('track-card-title').textContent = report.title;
  document.getElementById('track-card-address').textContent = `📍 ${report.address}`;
  document.getElementById('track-card-date').textContent = new Date(report.created_at).toLocaleString('uz-UZ');
  document.getElementById('track-card-user').textContent = `Murojaatchi: ${report.user_name} (${formatPhoneForRole(report.user_phone)})`;

  // Photos
  const photosContainer = document.getElementById('track-photos-container');
  if (report.image_after) {
    photosContainer.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 h-48 bg-slate-100">
          <img src="${report.image_before}" class="w-full h-full object-cover" />
          <span class="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">OLDIN</span>
        </div>
        <div class="relative rounded-2xl overflow-hidden border border-emerald-500 dark:border-emerald-700 h-48 bg-slate-100">
          <img src="${report.image_after}" class="w-full h-full object-cover" />
          <span class="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">KEYIN (TOZALANDI)</span>
        </div>
      </div>
    `;
  } else {
    photosContainer.innerHTML = `
      <div class="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 h-56 bg-slate-100">
        <img src="${report.image_before}" class="w-full h-full object-cover" />
        <span class="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Murojaat vaqtidagi holat</span>
      </div>
    `;
  }

  // Assigned worker
  const workerContainer = document.getElementById('track-worker-info');
  if (report.assigned_worker_name) {
    workerContainer.classList.remove('hidden');
    document.getElementById('track-worker-name').textContent = report.assigned_worker_name;
  } else {
    workerContainer.classList.add('hidden');
  }

  // Audit history
  const historyContainer = document.getElementById('track-history-list');
  historyContainer.innerHTML = report.history.map(h => `
    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-start gap-2.5 text-xs">
      <div class="w-2 h-2 rounded-full bg-eco-500 mt-1.5 flex-shrink-0"></div>
      <div class="flex-1">
        <div class="flex justify-between font-bold text-slate-800 dark:text-slate-200">
          <span class="capitalize">${h.status.replace('_', ' ')}</span>
          <span class="text-[10px] text-slate-400 font-normal">${new Date(h.created_at).toLocaleString('uz-UZ')}</span>
        </div>
        <p class="text-slate-500 dark:text-slate-400 mt-0.5">${h.notes}</p>
        <div class="text-[10px] text-slate-400 mt-0.5">Mas‘ul: ${h.changed_by}</div>
      </div>
    </div>
  `).join('');
}

// -------------------------------------------------------------
// Database (Supabase) Setup Modal (Admin only)
// -------------------------------------------------------------
function openDatabaseModal() {
  if (state.activeRole !== 'admin') {
    alert("Bu bo‘lim faqat Administrator uchun!");
    return;
  }
  document.getElementById('database-modal').classList.remove('hidden');
}

function closeDatabaseModal() {
  document.getElementById('database-modal').classList.add('hidden');
}

// -------------------------------------------------------------
// View Renderers
// -------------------------------------------------------------

// 1. Render Home View
function renderHomeView() {
  const total = state.reports.length;
  const cleaned = state.reports.filter(r => r.status === 'tozalandi').length;
  const inProgress = state.reports.filter(r => r.status === 'tozalash_jarayonida' || r.status === 'tekshirilmoqda').length;
  const rate = total > 0 ? Math.round((cleaned / total) * 100) : 0;

  document.getElementById('home-stat-total').textContent = total;
  document.getElementById('home-stat-cleaned').textContent = cleaned;
  document.getElementById('home-stat-rate').textContent = `${rate}%`;
  document.getElementById('home-stat-users').textContent = '142+';

  // Render Latest 3 cards
  const latestContainer = document.getElementById('home-latest-reports');
  if (latestContainer) {
    const latest = state.reports.slice(0, 3);
    latestContainer.innerHTML = latest.map(r => createReportCardHTML(r)).join('');
  }

  setTimeout(() => initHomeMap(), 100);
}

// 2. Render Reports Feed View
function renderReportsFeed() {
  const container = document.getElementById('reports-feed-grid');
  if (!container) return;

  const searchVal = document.getElementById('feed-search-input')?.value.toLowerCase().trim() || '';
  const statusVal = document.getElementById('feed-status-select')?.value || 'all';
  const categoryVal = document.getElementById('feed-category-select')?.value || 'all';

  const filtered = state.reports.filter(r => {
    if (statusVal !== 'all' && r.status !== statusVal) return false;
    if (categoryVal !== 'all' && r.category !== categoryVal) return false;
    if (searchVal) {
      const match = r.title.toLowerCase().includes(searchVal) || 
                    r.address.toLowerCase().includes(searchVal) || 
                    r.id.toLowerCase().includes(searchVal) ||
                    r.mahalla.toLowerCase().includes(searchVal);
      if (!match) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
        <div class="font-bold text-base text-slate-800 dark:text-white">Murojaatlar topilmadi</div>
        <div class="text-xs text-slate-400 mt-1">Filtr parametrlarini o‘zgartirib ko‘ring.</div>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(r => createReportCardHTML(r)).join('');
}

// Card HTML helper
function createReportCardHTML(report) {
  const statusMeta = STATUS_MAP[report.status] || STATUS_MAP.yangi;
  return `
    <div class="group bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between cursor-pointer" onclick="openTrackModalWithId('${report.id}')">
      <div>
        <div class="relative h-48 w-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
          <img src="${report.image_after || report.image_before}" alt="${report.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          <div class="absolute top-3 left-3">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${statusMeta.bg}">${statusMeta.label}</span>
          </div>
          <div class="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2.5 py-0.5 rounded-full font-mono text-xs font-bold">
            ${report.id}
          </div>
          ${report.status === 'tozalandi' ? `
            <div class="absolute bottom-3 right-3 bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow">
              <span>✓ OLDIN / KEYIN</span>
            </div>
          ` : ''}
        </div>
        <div class="p-5">
          <div class="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span class="font-bold text-eco-600 dark:text-eco-400">${report.mahalla}</span>
            <span>${new Date(report.created_at).toLocaleDateString('uz-UZ')}</span>
          </div>
          <h4 class="font-bold text-base text-slate-900 dark:text-white line-clamp-1 group-hover:text-eco-600 transition">${report.title}</h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">${report.description}</p>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
            <span>📍 ${report.address}</span>
          </div>
        </div>
      </div>
      <div class="p-5 pt-0 border-t border-slate-100 dark:border-slate-700/60 mt-3 pt-3 flex items-center justify-between text-xs">
        <span class="text-slate-400">Fuqaro: <strong class="text-slate-700 dark:text-slate-300">${report.user_name}</strong></span>
        <span class="font-bold text-eco-600 dark:text-eco-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">Kuzatish &rarr;</span>
      </div>
    </div>
  `;
}

// 3. Render Leaderboard View
function renderLeaderboard() {
  const users = [
    { rank: 1, name: 'Jasur Saidov', mahalla: 'Do‘stlik MFY', points: 480, cleaned: 9, badge: 'ECO HERO', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
    { rank: 2, name: 'Shahnoza Karimova', mahalla: 'Gulbahor MFY', points: 390, cleaned: 7, badge: 'ECO HERO', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
    { rank: 3, name: 'Malika Ergasheva', mahalla: 'Xovosobod MFY', points: 310, cleaned: 6, badge: 'ECO BEGINNER', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' },
    { rank: 4, name: `${state.currentUser.full_name} (Siz)`, mahalla: state.currentUser.mahalla, points: state.currentUser.points, cleaned: state.currentUser.cleaned_count, badge: 'Faol Fuqaro', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' },
    { rank: 5, name: 'Bekzod Rahimov', mahalla: 'Bunyodkor MFY', points: 250, cleaned: 5, badge: 'ECO BEGINNER', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
    { rank: 6, name: 'Dildora Umarova', mahalla: 'Sohibkor MFY', points: 220, cleaned: 4, badge: 'ECO BEGINNER', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
    { rank: 7, name: 'Sardor Mansurov', mahalla: 'Mustaqillik MFY', points: 170, cleaned: 3, badge: 'ECO BEGINNER', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' }
  ];

  const tableBody = document.getElementById('leaderboard-tbody');
  if (tableBody) {
    tableBody.innerHTML = users.map(u => `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
        <td class="py-3 px-4 font-black ${u.rank <= 3 ? 'text-amber-500' : 'text-slate-400'}">#${u.rank}</td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <img src="${u.avatar}" class="w-9 h-9 rounded-xl object-cover" />
            <div>
              <div class="font-bold text-sm text-slate-800 dark:text-white">${u.name}</div>
              <div class="text-[11px] text-slate-400">${u.mahalla}, Xovos tumani</div>
            </div>
          </div>
        </td>
        <td class="py-3 px-4 font-black text-amber-500">${u.points} ball</td>
        <td class="py-3 px-4 text-xs font-semibold text-emerald-600">${u.cleaned} ta hudud</td>
        <td class="py-3 px-4">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-eco-100 text-eco-800 dark:bg-eco-900/60 dark:text-eco-300">${u.badge}</span>
        </td>
      </tr>
    `).join('');
  }
}

// 4. Render Statistics View
function renderStatistics() {
  const total = state.reports.length;
  const cleaned = state.reports.filter(r => r.status === 'tozalandi').length;
  const inProgress = state.reports.filter(r => r.status === 'tozalash_jarayonida' || r.status === 'tekshirilmoqda').length;
  const rate = total > 0 ? Math.round((cleaned / total) * 100) : 0;

  document.getElementById('stat-total-val').textContent = total;
  document.getElementById('stat-cleaned-val').textContent = cleaned;
  document.getElementById('stat-rate-val').textContent = `${rate}%`;

  // Categories progress bars
  const catContainer = document.getElementById('stat-categories-list');
  if (catContainer) {
    const counts = {};
    state.reports.forEach(r => counts[r.category] = (counts[r.category] || 0) + 1);

    catContainer.innerHTML = Object.entries(CATEGORY_MAP).map(([key, meta]) => {
      const c = counts[key] || 0;
      const pct = total > 0 ? Math.round((c / total) * 100) : 0;
      return `
        <div class="space-y-1">
          <div class="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>${meta.icon} ${meta.label}</span>
            <span class="font-mono">${c} ta (${pct}%)</span>
          </div>
          <div class="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
            <div class="h-full bg-eco-600 rounded-full" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Mahallas counts
  const mahallaContainer = document.getElementById('stat-mahallas-list');
  if (mahallaContainer) {
    const mahallaCounts = {};
    state.reports.forEach(r => mahallaCounts[r.mahalla] = (mahallaCounts[r.mahalla] || 0) + 1);

    mahallaContainer.innerHTML = Object.entries(mahallaCounts).map(([m, count]) => `
      <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 text-xs font-bold">
        <span class="text-slate-800 dark:text-white">📍 ${m}</span>
        <span class="px-2.5 py-0.5 rounded-full bg-eco-100 dark:bg-eco-900/60 text-eco-700 dark:text-eco-300 font-mono">${count} murojaat</span>
      </div>
    `).join('');
  }
}

// 5. Render Worker Portal
function renderWorkerPortal() {
  const container = document.getElementById('worker-tasks-list');
  if (!container) return;

  const assigned = state.reports.filter(r => r.assigned_worker_id === 'emp-001' || r.status === 'tozalash_jarayonida' || r.status === 'tekshirilmoqda');

  document.getElementById('worker-active-count').textContent = assigned.length;
  document.getElementById('worker-completed-count').textContent = state.reports.filter(r => r.status === 'tozalandi').length;

  if (assigned.length === 0) {
    container.innerHTML = `<div class="p-8 text-center text-slate-400">Sizda hozircha faol tozalash vazifalari mavjud emas.</div>`;
    return;
  }

  container.innerHTML = assigned.map(r => `
    <div class="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
        <div>
          <span class="text-xs font-mono font-bold text-eco-600">${r.id}</span>
          <h4 class="text-base font-bold text-slate-900 dark:text-white mt-0.5">${r.title}</h4>
        </div>
        <span class="self-start sm:self-center px-3 py-1 rounded-full text-xs font-bold ${STATUS_MAP[r.status].bg}">
          ${STATUS_MAP[r.status].label}
        </span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <img src="${r.image_before}" class="w-full h-44 object-cover rounded-2xl" />
        <div class="space-y-2 text-xs text-slate-600 dark:text-slate-300">
          <p><strong>Tavsif:</strong> ${r.description}</p>
          <p><strong>Manzil:</strong> ${r.address}</p>
          <p><strong>Mahalla:</strong> ${r.mahalla}</p>
          <p><strong>Murojaatchi telefoni:</strong> <a href="tel:${r.user_phone}" class="text-blue-600 font-bold">${r.user_phone}</a></p>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
        ${r.status !== 'tozalash_jarayonida' ? `
          <button onclick="workerStartJob('${r.id}')" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow transition">
            ▶ Ishni boshlash
          </button>
        ` : `
          <button onclick="openWorkerFinishModal('${r.id}')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition">
            ✓ Tozalab bo‘lindi (Hisobot yuklash)
          </button>
        `}
        <button onclick="window.open('https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}', '_blank')" class="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-700 dark:text-slate-200 font-bold text-xs transition">
          📍 GPS Yo‘nalish
        </button>
      </div>
    </div>
  `).join('');
}

function workerStartJob(id) {
  const r = state.reports.find(x => x.id === id);
  if (r) {
    r.status = 'tozalash_jarayonida';
    r.updated_at = new Date().toISOString();
    r.history.push({
      status: 'tozalash_jarayonida',
      notes: 'Tozalash xodimi hududga yetib bordi va ishni boshladi',
      changed_by: state.currentUser.full_name,
      created_at: new Date().toISOString()
    });
    saveReports();
    renderWorkerPortal();
  }
}

function openWorkerFinishModal(id) {
  state.activeWorkerReport = state.reports.find(x => x.id === id);
  if (!state.activeWorkerReport) return;
  document.getElementById('worker-finish-modal').classList.remove('hidden');
}

function closeWorkerFinishModal() {
  document.getElementById('worker-finish-modal').classList.add('hidden');
  state.activeWorkerReport = null;
}

function handleWorkerFinishSubmit(e) {
  e.preventDefault();
  if (!state.activeWorkerReport) return;

  const notes = document.getElementById('worker-finish-notes').value.trim() || 'Hudud to‘liq tozalandi.';
  const afterImage = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80';
  const now = new Date().toISOString();

  state.activeWorkerReport.status = 'tozalandi';
  state.activeWorkerReport.image_after = afterImage;
  state.activeWorkerReport.cleaned_at = now;
  state.activeWorkerReport.updated_at = now;
  state.activeWorkerReport.points_awarded = 50;
  state.activeWorkerReport.history.push({
    status: 'tozalandi',
    notes,
    changed_by: state.currentUser.full_name,
    created_at: now
  });

  saveReports();
  closeWorkerFinishModal();
  renderWorkerPortal();
  alert("Hisobot muvaffaqiyatli saqlandi! Murojaat tozalandi holatiga o‘tdi.");
}

// 6. Render Admin Dashboard
function renderAdminDashboard() {
  const tbody = document.getElementById('admin-table-tbody');
  if (!tbody) return;

  document.getElementById('admin-stat-total').textContent = state.reports.length;
  document.getElementById('admin-stat-new').textContent = state.reports.filter(r => r.status === 'yangi').length;
  document.getElementById('admin-stat-cleaning').textContent = state.reports.filter(r => r.status === 'tozalash_jarayonida').length;
  document.getElementById('admin-stat-cleaned').textContent = state.reports.filter(r => r.status === 'tozalandi').length;

  tbody.innerHTML = state.reports.map(r => `
    <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-xs">
      <td class="py-3 px-4 font-mono font-bold text-eco-600">${r.id}</td>
      <td class="py-3 px-4 font-bold text-slate-800 dark:text-white max-w-xs truncate">${r.title}</td>
      <td class="py-3 px-4">${r.mahalla}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${STATUS_MAP[r.status].bg}">
          ${STATUS_MAP[r.status].label}
        </span>
      </td>
      <td class="py-3 px-4">
        <div>${r.user_name}</div>
        <div class="text-[10px] text-slate-400">${r.user_phone}</div>
      </td>
      <td class="py-3 px-4">
        <select onchange="adminAssignWorker('${r.id}', this.value)" class="p-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] outline-none">
          <option value="">Brigadani tanlang</option>
          ${EMPLOYEES.map(emp => `<option value="${emp.id}" ${r.assigned_worker_id === emp.id ? 'selected' : ''}>${emp.name}</option>`).join('')}
        </select>
      </td>
      <td class="py-3 px-4">
        <div class="flex items-center gap-1.5">
          <button onclick="adminQuickApprove('${r.id}')" title="Tasdiqlash" class="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100">✓</button>
          <button onclick="openAdminRejectModal('${r.id}')" title="Rad etish" class="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100">✕</button>
          <button onclick="openTrackModalWithId('${r.id}')" title="Ko‘rish" class="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100">👁</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function adminAssignWorker(reportId, empId) {
  if (!empId) return;
  const report = state.reports.find(r => r.id === reportId);
  const emp = EMPLOYEES.find(e => e.id === empId);
  if (!report || !emp) return;

  report.assigned_worker_id = emp.id;
  report.assigned_worker_name = `${emp.name} (${emp.brigade})`;
  report.status = 'tozalash_jarayonida';
  report.updated_at = new Date().toISOString();
  report.history.push({
    status: 'tozalash_jarayonida',
    notes: `Murojaat ${emp.name} ga biriktirildi`,
    changed_by: 'Administrator',
    created_at: new Date().toISOString()
  });

  saveReports();
  renderAdminDashboard();
  alert(`Murojaat ${emp.name} ga muvaffaqiyatli biriktirildi!`);
}

function adminQuickApprove(id) {
  const report = state.reports.find(r => r.id === id);
  if (report) {
    report.status = 'tekshirilmoqda';
    report.updated_at = new Date().toISOString();
    report.history.push({
      status: 'tekshirilmoqda',
      notes: 'Murojaat ma‘qullandi va nazoratga olindi',
      changed_by: 'Administrator',
      created_at: new Date().toISOString()
    });
    saveReports();
    renderAdminDashboard();
  }
}

function openAdminRejectModal(id) {
  state.selectedReportForReject = state.reports.find(r => r.id === id);
  if (!state.selectedReportForReject) return;
  document.getElementById('admin-reject-modal').classList.remove('hidden');
}

function closeAdminRejectModal() {
  document.getElementById('admin-reject-modal').classList.add('hidden');
  state.selectedReportForReject = null;
}

function handleAdminRejectConfirm() {
  if (!state.selectedReportForReject) return;
  const reason = document.getElementById('admin-reject-reason').value.trim() || 'Talablarga javob bermaydi.';
  
  state.selectedReportForReject.status = 'rad_etildi';
  state.selectedReportForReject.updated_at = new Date().toISOString();
  state.selectedReportForReject.history.push({
    status: 'rad_etildi',
    notes: `Murojaat rad etildi: ${reason}`,
    changed_by: 'Administrator',
    created_at: new Date().toISOString()
  });

  saveReports();
  closeAdminRejectModal();
  renderAdminDashboard();
}

function exportReportsToCSV() {
  const headers = ['ID', 'Sarlavha', 'Kategoriya', 'Mahalla', 'Manzil', 'Holati', 'Fuqaro', 'Telefon', 'Sana'];
  const rows = state.reports.map(r => [
    r.id,
    `"${r.title.replace(/"/g, '""')}"`,
    r.category,
    r.mahalla,
    `"${r.address.replace(/"/g, '""')}"`,
    r.status,
    `"${r.user_name}"`,
    r.user_phone,
    new Date(r.created_at).toLocaleDateString('uz-UZ')
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `ECOHELP_Xovos_Murojaatlar_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// -------------------------------------------------------------
// Initialize App on DOM Ready
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initState();
  updateRoleUI();
  renderHomeView();
});


// Close the report dialog with Escape for keyboard and accessibility support.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const reportModal = document.getElementById('report-modal');
    if (reportModal && !reportModal.classList.contains('hidden')) closeReportModal();
    const rolePopover = document.getElementById('role-popover');
    if (rolePopover) rolePopover.classList.add('hidden');
  }
});
