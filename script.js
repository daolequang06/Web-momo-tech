/* ==========================================================
   PRIVACY-FIRST AI — ROLE-BASED BUYER / SELLER WORKSPACE
   Frontend prototype. Product, order and finance values are
   sample data; platform search links open public search pages.
========================================================== */

const STORAGE_KEY = "privacyFirstAiRoleDemo_v2";
const APP_PREFERENCES_KEY = "privacyFirstAI_appPreferences_v1";

function inventoryDateDaysAgo(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function inventoryDaysSince(dateValue) {
  if (!dateValue) return null;
  const parsed = new Date(`${dateValue}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  return Math.max(0, Math.floor((today - parsed) / 86400000));
}

function readGlobalPreferences() {
  try { return JSON.parse(localStorage.getItem(APP_PREFERENCES_KEY) || "{}") || {}; }
  catch { return {}; }
}

const defaultState = {
  role: "buyer",
  preferences: { language: "vi", interfaceScale: 100, theme: "light" },
  page: "overview",
  buyer: {
    balance: 18640000,
    monthlySpend: 4260000,
    previousPeriodSpend: 4541500,
    monthlyBudget: 7000000,
    transactions: [
      { id: 1, name: "Thanh toán siêu thị", category: "Ăn uống & sinh hoạt", amount: 485000, date: "Hôm nay · 09:42" },
      { id: 2, name: "Hoàn tiền đơn hàng", category: "Hoàn tiền", amount: -89000, date: "Hôm qua · 14:20" },
      { id: 3, name: "Cà phê & ăn uống", category: "Ăn uống", amount: 125000, date: "25/11/2026 · 16:30" },
      { id: 4, name: "Mua đồ gia dụng", category: "Mua sắm", amount: 320000, date: "24/11/2026 · 11:06" }
    ],
    weeklyDailySpend: [220000, 245000, 215000, 235000, 250000, 225000, 210000],
    flaggedTransactions: []
  },
  seller: {
    monthlyRevenue: 28450000,
    costOfGoods: 15600000,
    operatingCosts: 2200000,
    ordersPending: 12,
    inventoryPeriod: 30,
    products: [
      { id: 101, name: "Tai nghe AirBeat Lite", category: "Thiết bị âm thanh", costPrice: 290000, salePrice: 459000, qtyImported: 100, qtySold: 82, stock: 18, salesByPeriod: { 30: 16, 60: 35, 90: 60 }, lastRestockedAt: inventoryDateDaysAgo(12), lastSoldAt: inventoryDateDaysAgo(4), lowStockThreshold: 8, sku: "AUD-001", note: "Bluetooth · Pin 24 giờ" },
      { id: 102, name: "Chuột không dây M350", category: "Phụ kiện máy tính", costPrice: 165000, salePrice: 289000, qtyImported: 120, qtySold: 88, stock: 32, salesByPeriod: { 30: 8, 60: 18, 90: 35 }, lastRestockedAt: inventoryDateDaysAgo(65), lastSoldAt: inventoryDateDaysAgo(14), lowStockThreshold: 8, sku: "ACC-002", note: "Silent click · 2.4 GHz" },
      { id: 103, name: "Bàn phím mini K68", category: "Phụ kiện máy tính", costPrice: 325000, salePrice: 499000, qtyImported: 70, qtySold: 63, stock: 7, salesByPeriod: { 30: 24, 60: 42, 90: 55 }, lastRestockedAt: inventoryDateDaysAgo(8), lastSoldAt: inventoryDateDaysAgo(1), lowStockThreshold: 8, sku: "ACC-003", note: "Layout 68 phím · LED" },
      { id: 104, name: "Loa Bluetooth Go", category: "Thiết bị âm thanh", costPrice: 245000, salePrice: 379000, qtyImported: 50, qtySold: 38, stock: 12, salesByPeriod: { 30: 2, 60: 6, 90: 20 }, lastRestockedAt: inventoryDateDaysAgo(50), lastSoldAt: inventoryDateDaysAgo(35), lowStockThreshold: 8, sku: "AUD-004", note: "Chống nước · Âm thanh 360°" }
    ],
    orders: [
      { id: "DH-1028", customer: "Nguyễn Văn B", items: "Tai nghe AirBeat Lite × 1", total: 459000, status: "Chờ xử lý", date: "Hôm nay · 09:42" },
      { id: "DH-1027", customer: "Lê Thị C", items: "Chuột M350 × 2", total: 578000, status: "Đang giao", date: "Hôm nay · 08:15" },
      { id: "DH-1026", customer: "Phạm Quốc D", items: "Loa Bluetooth Go × 1", total: 379000, status: "Hoàn tất", date: "Hôm qua · 16:30" }
    ],
    marketInsights: {
      period: "30 ngày gần nhất",
      categories: [
        { name: "Điện tử & phụ kiện", orders: 86, share: 34, change: 22, note: "Nhu cầu nổi bật trong bộ dữ liệu minh họa" },
        { name: "Gia dụng thông minh", orders: 61, share: 24, change: 14, note: "Có tín hiệu tăng vừa phải" },
        { name: "Chăm sóc cá nhân", orders: 43, share: 17, change: 5, note: "Nhu cầu tương đối ổn định" },
        { name: "Thời trang & phụ kiện", orders: 32, share: 13, change: -9, note: "Mức quan tâm giảm trong dữ liệu mẫu" },
        { name: "Học tập & văn phòng", orders: 29, share: 12, change: 2, note: "Ít biến động" }
      ],
      brands: [
        { name: "Xiaomi", category: "Điện tử & gia dụng", orders: 31, change: 19, signal: "Tăng" },
        { name: "Anker", category: "Phụ kiện sạc & âm thanh", orders: 24, change: 16, signal: "Tăng" },
        { name: "Logitech", category: "Phụ kiện máy tính", orders: 19, change: 8, signal: "Ổn định" },
        { name: "Lock&Lock", category: "Gia dụng", orders: 17, change: 5, signal: "Ổn định" },
        { name: "Baseus", category: "Phụ kiện công nghệ", orders: 14, change: -6, signal: "Giảm nhẹ" }
      ],
      recommendations: [
        { title: "Phụ kiện sạc nhanh USB-C", category: "Điện tử & phụ kiện", brand: "Anker / Baseus", action: "Thử nhập lô nhỏ", type: "test", reason: "Nhóm phụ kiện công nghệ có tỷ trọng đơn cao trong dữ liệu demo; nên thử số lượng nhỏ và đo tốc độ bán thực tế." },
        { title: "Thiết bị gia dụng mini", category: "Gia dụng thông minh", brand: "Xiaomi / Lock&Lock", action: "Phát triển tiếp", type: "grow", reason: "Nhóm gia dụng có tín hiệu tăng; có thể mở rộng các mẫu phù hợp với tệp khách hàng hiện tại." },
        { title: "Phụ kiện thời trang theo mùa", category: "Thời trang & phụ kiện", brand: "Nhiều thương hiệu", action: "Rà soát, cân nhắc tiếp tục bán", type: "review", reason: "Tỷ trọng và mức tăng trong dữ liệu mẫu thấp hơn nhóm khác; nên kiểm tra tồn kho và biên lợi nhuận trước khi nhập tiếp." }
      ]
    },
    insightMessages: [
      { from: "ai", text: "Chào bạn! Mình là Trợ lý phân tích thị trường. Mình có thể giúp bạn xem nhóm hàng đang được quan tâm, thương hiệu có tín hiệu tăng và mặt hàng nên thử nhập hoặc cân nhắc. Hiện nội dung đang dùng dữ liệu minh họa, chưa phải dữ liệu mua hàng thực tế của khách hàng." }
    ]
  },
  cart: [],
  chatMessages: [
    { from: "ai", text: "Chào bạn! Mình có thể giúp tìm sản phẩm theo nhu cầu, mức giá và hình ảnh. Bạn đang muốn tìm món đồ nào?" }
  ],
  aiScanHistory: [],
  linkHistory: [],
  shoppingQuery: "tai nghe Bluetooth",
  shopQuery: "",
  shopCategory: "Tất cả",
  shopSort: "recommended",
  shopSavedIds: [],
  editingProductId: null,
  showProductForm: false,
  pendingBuyerSpend: null
};

function normalizeInventoryProduct(product) {
  const currentStock = Math.max(0, Math.floor(Number(product.stock) || 0));
  const qtySold = Math.max(0, Math.floor(Number(product.qtySold) || 0));
  const qtyImported = Math.max(currentStock + qtySold, Math.floor(Number(product.qtyImported) || 0));
  const sales = product.salesByPeriod || {};
  return {
    ...product,
    qtyImported,
    qtySold,
    stock: Math.max(0, qtyImported - qtySold),
    salesByPeriod: {
      30: Math.max(0, Math.floor(Number(sales[30]) || 0)),
      60: Math.max(0, Math.floor(Number(sales[60]) || 0)),
      90: Math.max(0, Math.floor(Number(sales[90]) || 0))
    },
    lastRestockedAt: product.lastRestockedAt || inventoryDateDaysAgo(0),
    lastSoldAt: product.lastSoldAt || null,
    lowStockThreshold: Math.max(0, Math.floor(Number(product.lowStockThreshold ?? 8)))
  };
}

function loadState(storageKey = STORAGE_KEY) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    const globalPreferences = readGlobalPreferences();
    if (!saved) {
      const fresh = structuredClone(defaultState);
      fresh.preferences = { ...fresh.preferences, ...globalPreferences };
      return fresh;
    }
    return {
      ...structuredClone(defaultState),
      ...saved,
      preferences: { ...structuredClone(defaultState.preferences), ...(saved.preferences || {}), ...globalPreferences },
      buyer: { ...structuredClone(defaultState.buyer), ...(saved.buyer || {}) },
      seller: {
        ...structuredClone(defaultState.seller),
        ...(saved.seller || {}),
        inventoryPeriod: [30, 60, 90].includes(Number(saved.seller?.inventoryPeriod)) ? Number(saved.seller.inventoryPeriod) : 30,
        products: (Array.isArray(saved.seller?.products) ? saved.seller.products : structuredClone(defaultState.seller.products)).map(normalizeInventoryProduct)
      },
      cart: Array.isArray(saved.cart) ? saved.cart : [],
      chatMessages: Array.isArray(saved.chatMessages) ? saved.chatMessages : structuredClone(defaultState.chatMessages),
      linkHistory: Array.isArray(saved.linkHistory) ? saved.linkHistory : [],
      shopSavedIds: Array.isArray(saved.shopSavedIds) ? saved.shopSavedIds : []
    };
  } catch {
    return structuredClone(defaultState);
  }
}

const authSession = { account: null, authenticated: false, mode: "login" };
let activeStateKey = STORAGE_KEY;
let state = loadState();
const hiddenBuyerStats = new Set();
const profileUiState = { profile: null, loading: false, loaded: false, loadedEmail: "", error: "", editing: false, privacyVisible: false };
window.profileUiState = profileUiState;
const money = value => new Intl.NumberFormat("vi-VN").format(Math.abs(Number(value) || 0)) + "₫";
const signedMoney = value => (value > 0 ? "+" : value < 0 ? "−" : "") + money(value);
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const buyerTitles = { overview: "Tổng quan", shop: "Shop", shopping: "Trợ lý mua sắm AI", finance: "Tài chính cá nhân", orders: "Giỏ hàng & đơn mua", settings: "Cài đặt", account: "Tài khoản & bảo mật", profile: "Trang cá nhân" };
const sellerTitles = { overview: "Tổng quan cửa hàng", inventory: "Quản lý hàng hóa", orders: "Quản lý đơn hàng", finance: "Tài chính cửa hàng", insights: "Trợ lý phân tích thị trường", settings: "Cài đặt", account: "Tài khoản & bảo mật", profile: "Trang cá nhân" };
const titles = () => state.role === "buyer" ? buyerTitles : sellerTitles;

function saveState() {
  if (!authSession.authenticated) return;
  try { localStorage.setItem(activeStateKey, JSON.stringify(state)); }
  catch (error) { console.warn("Không thể lưu dữ liệu demo vào trình duyệt.", error); }
}

function heading(kicker, title, description, action = "") {
  return `<div class="page-heading"><div><div class="page-kicker">${kicker}</div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}

function statCard(label, value, note, icon, tone = "", privacyKey = "") {
  const hidden = privacyKey && hiddenBuyerStats.has(privacyKey);
  const eyeIcon = hidden
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="m4 4 16 16"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const shownValue = hidden ? "******" : value;
  const shownNote = hidden ? "******" : note;
  const privacyButton = privacyKey
    ? `<button class="stat-visibility" type="button" data-money-visibility="${privacyKey}" aria-label="${hidden ? "Hiện số liệu" : "Ẩn số liệu"}" aria-pressed="${Boolean(hidden)}" title="${hidden ? "Hiện số liệu" : "Ẩn số liệu"}">${eyeIcon}</button>`
    : "";
  return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value-row"><div class="stat-value">${shownValue}</div>${privacyButton}</div><div class="stat-bottom ${tone}">${shownNote}</div></article>`;
}

function navConfig() {
  const primary = state.role === "seller"
    ? [
        { group: "CỬA HÀNG", items: [
          ["overview", "Tổng quan", "⌂"],
          ["inventory", "Quản lý hàng hóa", "▦"],
          ["orders", "Quản lý đơn hàng", "▤"],
          ["finance", "Tài chính cửa hàng", "◷"]
        ] },
        { group: "TRỢ LÝ AI", items: [
          ["insights", "Phân tích thị trường", "✳", "AI"]
        ] }
      ]
    : [{ group: "KHÔNG GIAN CỦA BẠN", items: [
        ["overview", "Tổng quan", "⌂"],
        ["shop", "Shop", "▣", "MỚI"],
        ["shopping", "Trợ lý mua sắm AI", "✳", "AI"],
        ["finance", "Tài chính cá nhân", "◷"],
        ["orders", "Đơn mua", "▤"]
      ] }];
  primary.push({ group: "TÙY CHỈNH", items: [["settings", "Cài đặt", "⚙"]] });
  return primary;
}

function accountInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function updateAccountUi() {
  const account = authSession.account;
  if (!account) return;
  const initials = accountInitials(account.fullName);
  const nameNode = document.getElementById("sidebarProfileName");
  const sidebarAvatar = document.getElementById("sidebarAvatar");
  const topAvatar = document.getElementById("accountMenuButton");
  const menuAvatar = document.getElementById("accountDropdownAvatar");
  if (nameNode) nameNode.textContent = account.fullName;
  if (sidebarAvatar) sidebarAvatar.textContent = initials;
  if (topAvatar) topAvatar.textContent = initials;
  if (menuAvatar) menuAvatar.textContent = initials;
  const menuName = document.getElementById("accountDropdownName");
  const menuEmail = document.getElementById("accountDropdownEmail");
  const menuRole = document.getElementById("accountDropdownRole");
  if (menuName) menuName.textContent = account.fullName;
  if (menuEmail) menuEmail.textContent = "Email được giữ riêng tư";
  if (menuRole) menuRole.textContent = account.role === "seller" ? "Tài khoản người bán" : "Tài khoản người mua";
  const roleSelect = document.getElementById("roleSelect");
  if (roleSelect) {
    roleSelect.value = account.role;
    roleSelect.disabled = true;
    roleSelect.title = "Vai trò gắn với tài khoản. Đăng xuất để đăng nhập tài khoản vai trò khác.";
  }
}

function renderSidebar() {
  const host = document.getElementById("sidebarNavigation");
  host.innerHTML = navConfig().map(group => `
    <div class="nav-caption">${group.group}</div>
    <nav class="side-nav">
      ${group.items.map(([page, label, icon, tag]) => `
        <button class="nav-item ${state.page === page ? "active" : ""}" type="button" data-page="${page}">
          <span class="nav-icon">${icon}</span><span>${label}</span>
          ${tag ? `<em class="nav-tag">${tag}</em>` : ""}
        </button>
      `).join("")}
    </nav>
  `).join("");

  document.getElementById("workspaceTitle").textContent = state.role === "seller" ? "Không gian cửa hàng" : "Không gian cá nhân";
  document.getElementById("workspaceSubtitle").textContent = state.role === "seller" ? "Quản lý hoạt động kinh doanh" : "Trải nghiệm mua sắm an toàn";
  document.getElementById("sidebarStatusTitle").textContent = state.role === "seller" ? "Cửa hàng đang hoạt động" : "Bạn đang được bảo vệ";
  document.getElementById("sidebarStatusText").textContent = state.role === "seller" ? "Theo dõi hàng hóa và đơn bán" : "Luôn kiểm soát quyết định mua hàng";
  document.getElementById("profileRole").textContent = state.role === "seller" ? "Người bán" : "Người mua";
  document.getElementById("footerRole").textContent = state.role === "seller" ? "Không gian người bán" : "Không gian người mua";
  document.getElementById("roleSelect").value = state.role;
  document.getElementById("roleSelect").disabled = Boolean(authSession.authenticated);
  updateAccountUi();
}

function buyerTransactions(limit = 5) {
  const entries = state.buyer.transactions.slice(0, limit);
  if (!entries.length) return `<div class="empty-state">Chưa có giao dịch nào được ghi nhận.</div>`;
  return `<div class="simple-list">${entries.map(item => `
    <div class="list-row">
      <span class="list-icon ${item.amount < 0 ? "refund" : "spend"}">${item.amount < 0 ? "↩" : "−"}</span>
      <div class="list-main"><b>${esc(item.name)}</b><small>${esc(item.category)} · ${esc(item.date)}</small></div>
      <strong class="list-amount ${item.amount < 0 ? "positive" : "negative"}">${signedMoney(-item.amount)}</strong>
    </div>
  `).join("")}</div>`;
}

function buyerOverview() {
  const b = state.buyer;
  const remaining = Math.max(0, b.monthlyBudget - b.monthlySpend);
  const diff = b.monthlySpend - b.previousPeriodSpend;
  const percent = b.previousPeriodSpend ? Math.round(Math.abs(diff) / b.previousPeriodSpend * 1000) / 10 : 0;
  const diffText = diff <= 0
    ? `Giảm ${money(Math.abs(diff))} (${percent}%) so với tháng trước`
    : `Tăng ${money(diff)} (${percent}%) so với tháng trước`;
  return `${heading("KHÔNG GIAN NGƯỜI MUA", "Chào bạn, hôm nay bạn cần gì?", "Theo dõi tiền của bạn, quản lý các khoản chi và mua sắm an toàn.")}
    <div class="stats-grid buyer-stats">
      ${statCard("Tổng tiền hiện có", money(b.balance), "Số dư hiện tại", "◉", "", "balance")}
      ${statCard("Chi tiêu tháng này", money(b.monthlySpend), "Tổng các khoản đã chi", "−", "", "monthlySpend")}
      ${statCard("Ngân sách còn lại", money(remaining), `Trong hạn mức ${money(b.monthlyBudget)}`, "◎", remaining < b.monthlyBudget * .2 ? "warning-text" : "", "remaining")}
      ${statCard("Chênh lệch chi tiêu", diff <= 0 ? `↓ ${percent}%` : `↑ ${percent}%`, diffText, "↕", diff <= 0 ? "positive-text" : "warning-text", "difference")}
    </div>
    <div class="buyer-dashboard-grid">
      <section class="panel">
        <div class="panel-heading"><div><h2>Giao dịch gần đây</h2><p>Các khoản thu, chi mới nhất của bạn</p></div><button class="text-button" data-go="finance">Xem chi tiết →</button></div>
        ${buyerTransactions(4)}
      </section>
      <section class="panel buyer-shortcuts">
        <div class="panel-heading"><div><h2>Bạn muốn làm gì?</h2><p>Truy cập nhanh các chức năng thường dùng</p></div></div>
        <button class="shortcut-row" data-go="shop"><span class="shortcut-icon pink">▣</span><span><b>Khám phá Shop</b><small>Lướt xem sản phẩm từ nhiều cửa hàng</small></span><strong>→</strong></button>
        <button class="shortcut-row" data-go="shopping"><span class="shortcut-icon lilac">✳</span><span><b>Tìm sản phẩm bằng AI</b><small>Mô tả nhu cầu hoặc tìm bằng hình ảnh</small></span><strong>→</strong></button>
        <button class="shortcut-row" data-go="orders"><span class="shortcut-icon blue">🛒</span><span><b>Xem giỏ hàng</b><small>Kiểm tra sản phẩm bạn đã thêm</small></span><strong>→</strong></button>
        <button class="shortcut-row" data-go="shopping"><span class="shortcut-icon lilac">⬡</span><span><b>Kiểm tra link trước khi mua</b><small>Dán link vào Trợ lý mua sắm AI để rà soát</small></span><strong>→</strong></button>
      </section>
    </div>`;
}

function buyerFinance() {
  const b = state.buyer;
  const remaining = Math.max(0, b.monthlyBudget - b.monthlySpend);
  const diff = b.monthlySpend - b.previousPeriodSpend;
  const ratio = Math.min(100, Math.round(b.monthlySpend / Math.max(1, b.monthlyBudget) * 100));
  const diffAmount = Math.abs(diff);
  return `${heading("TÀI CHÍNH CÁ NHÂN", "Tài chính của bạn", "Các con số quan trọng trong chu kỳ tháng — không dùng biểu đồ gây rối mắt.", `<span class="period-pill">◷ Chu kỳ: Tháng hiện tại</span>`)}
    <div class="stats-grid buyer-stats">
      ${statCard("Tổng tiền đang có", money(b.balance), "Số dư tài khoản mô phỏng", "◉", "", "balance")}
      ${statCard("Chi tiêu chu kỳ này", money(b.monthlySpend), "Từ đầu tháng đến hiện tại", "−", "", "monthlySpend")}
      ${statCard("Số dư ngân sách còn lại", money(remaining), `Đã dùng ${ratio}% ngân sách`, "◎", "", "remaining")}
      ${statCard("So với chu kỳ trước", diff <= 0 ? `Giảm ${money(diffAmount)}` : `Tăng ${money(diffAmount)}`, diff <= 0 ? "Bạn chi ít hơn kỳ trước" : "Bạn chi nhiều hơn kỳ trước", "↕", diff <= 0 ? "positive-text" : "warning-text", "difference")}
    </div>
    <div class="finance-buyer-grid">
      <section class="panel">
        <div class="panel-heading"><div><h2>So sánh hai chu kỳ</h2><p>So sánh tổng chi tiêu tháng này với tháng trước</p></div></div>
        <div class="comparison-box">
          <div class="comparison-row"><span>Chu kỳ trước</span><strong>${money(b.previousPeriodSpend)}</strong></div>
          <div class="comparison-row"><span>Chu kỳ hiện tại</span><strong>${money(b.monthlySpend)}</strong></div>
          <div class="comparison-result ${diff <= 0 ? "good" : "caution"}"><b>${diff <= 0 ? "Chi tiêu đã giảm" : "Chi tiêu đang tăng"}</b><strong>${diff <= 0 ? "−" : "+"}${money(diffAmount)}</strong></div>
        </div>
        <div class="budget-summary"><div class="budget-summary-top"><span>Ngân sách tháng</span><b>${money(b.monthlySpend)} / ${money(b.monthlyBudget)}</b></div><div class="progress-track"><i style="width:${ratio}%"></i></div><small>Còn lại ${money(remaining)} trong ngân sách bạn đặt.</small></div>
        <form class="inline-form budget-form" id="buyerBudgetForm"><label for="buyerBudgetInput">Điều chỉnh ngân sách tháng</label><div><input id="buyerBudgetInput" type="number" min="100000" step="100000" value="${b.monthlyBudget}" required><button class="button button-primary" type="submit">Lưu ngân sách</button></div></form>
      </section>
      <section class="panel"><div class="panel-heading"><div><h2>Lịch sử thu chi</h2><p>Các khoản phát sinh gần đây</p></div></div>${buyerTransactions(8)}</section>
    </div>
    <section class="panel spend-entry-panel">
      <div class="panel-heading"><div><h2>Ghi nhận một khoản chi</h2><p>Hệ thống sẽ đối chiếu với thói quen chi tiêu của bạn trước khi ghi nhận.</p></div><span class="status-pill">Theo dõi bất thường</span></div>
      <form id="buyerSpendForm" class="spend-entry-form"><label>Nội dung<input id="buyerSpendName" required maxlength="80" placeholder="Ví dụ: Mua quần áo"></label><label>Số tiền (VNĐ)<input id="buyerSpendAmount" type="number" min="1000" max="100000000" step="1000" required placeholder="Nhập số tiền"></label><button class="button button-primary" type="submit">Ghi nhận khoản chi</button></form>
      <p class="muted-note">Đây là cơ chế mô phỏng trên dữ liệu demo, không kết nối ngân hàng hoặc tự động đọc giao dịch thật.</p>
    </section>`;
}

const shopCatalog = [
  { id: "sh-01", name: "Tai nghe Bluetooth AirBeat Lite", category: "Điện tử", shop: "Tech House Official", platform: "shopee", platformName: "Shopee", price: 389000, oldPrice: 529000, rating: 4.9, sold: "12,4k", icon: "🎧", theme: "audio", badge: "Bán chạy", query: "tai nghe bluetooth AirBeat Lite" },
  { id: "sh-02", name: "Balo laptop chống nước 15.6 inch", category: "Phụ kiện", shop: "Mây Backpack", platform: "tiktok", platformName: "TikTok Shop", price: 249000, oldPrice: 329000, rating: 4.8, sold: "5,2k", icon: "🎒", theme: "bag", badge: "Giá tốt", query: "balo laptop chống nước 15.6 inch" },
  { id: "sh-03", name: "Bình giữ nhiệt inox 500ml", category: "Gia dụng", shop: "Nhà Xinh Store", platform: "lazada", platformName: "Lazada", price: 129000, oldPrice: 189000, rating: 4.9, sold: "8,1k", icon: "🥤", theme: "home", badge: "Yêu thích", query: "bình giữ nhiệt inox 500ml" },
  { id: "sh-04", name: "Chuột không dây Silent M350", category: "Điện tử", shop: "Góc Công Nghệ", platform: "tiki", platformName: "Tiki", price: 159000, oldPrice: 229000, rating: 4.8, sold: "3,6k", icon: "🖱️", theme: "tech", badge: "Chính hãng*", query: "chuột không dây silent M350" },
  { id: "sh-05", name: "Máy xay mini cầm tay", category: "Gia dụng", shop: "Bếp Nhỏ Official", platform: "shopee", platformName: "Shopee", price: 299000, oldPrice: 399000, rating: 4.7, sold: "2,8k", icon: "🥣", theme: "home", badge: "Ưu đãi", query: "máy xay mini cầm tay" },
  { id: "sh-06", name: "Áo khoác chống nắng unisex", category: "Thời trang", shop: "Daily Wear", platform: "tiktok", platformName: "TikTok Shop", price: 189000, oldPrice: 259000, rating: 4.8, sold: "9,7k", icon: "🧥", theme: "fashion", badge: "Hot trend", query: "áo khoác chống nắng unisex" },
  { id: "sh-07", name: "Củ sạc nhanh GaN 65W", category: "Điện tử", shop: "Phụ Kiện 24h", platform: "lazada", platformName: "Lazada", price: 219000, oldPrice: 319000, rating: 4.9, sold: "4,3k", icon: "🔌", theme: "tech", badge: "Giá tốt", query: "củ sạc nhanh GaN 65W" },
  { id: "sh-08", name: "Đèn học LED chống cận", category: "Học tập", shop: "Study Corner", platform: "tiki", platformName: "Tiki", price: 175000, oldPrice: 245000, rating: 4.8, sold: "1,9k", icon: "💡", theme: "study", badge: "Được quan tâm", query: "đèn học LED để bàn" },
  { id: "sh-09", name: "Túi tote canvas tối giản", category: "Thời trang", shop: "Mộc Accessories", platform: "shopee", platformName: "Shopee", price: 89000, oldPrice: 129000, rating: 4.9, sold: "7,5k", icon: "👜", theme: "fashion", badge: "Bán chạy", query: "túi tote canvas tối giản" },
  { id: "sh-10", name: "Giá đỡ laptop hợp kim nhôm", category: "Học tập", shop: "WorkSpace Lab", platform: "tiktok", platformName: "TikTok Shop", price: 149000, oldPrice: 219000, rating: 4.7, sold: "2,1k", icon: "💻", theme: "study", badge: "Thiết thực", query: "giá đỡ laptop hợp kim nhôm" },
  { id: "sh-11", name: "Bàn phím cơ mini 68 phím", category: "Điện tử", shop: "KeyMe Official", platform: "lazada", platformName: "Lazada", price: 599000, oldPrice: 749000, rating: 4.8, sold: "1,6k", icon: "⌨️", theme: "tech", badge: "Đáng chú ý", query: "bàn phím cơ mini 68 phím" },
  { id: "sh-12", name: "Hộp đựng đồ đa năng 3 tầng", category: "Gia dụng", shop: "Nhà Gọn Gàng", platform: "shopee", platformName: "Shopee", price: 115000, oldPrice: 159000, rating: 4.8, sold: "3,3k", icon: "🧺", theme: "home", badge: "Tiện ích", query: "hộp đựng đồ đa năng 3 tầng" }
];

const shopCategories = ["Tất cả", "Điện tử", "Phụ kiện", "Gia dụng", "Thời trang", "Học tập"];

function shopVisibleProducts() {
  const query = (state.shopQuery || "").trim().toLocaleLowerCase("vi");
  let products = shopCatalog.filter(product => {
    const matchesCategory = state.shopCategory === "Tất cả" || product.category === state.shopCategory;
    const searchText = `${product.name} ${product.category} ${product.shop} ${product.platformName}`.toLocaleLowerCase("vi");
    return matchesCategory && (!query || searchText.includes(query));
  });

  if (state.shopSort === "price-low") products.sort((a, b) => a.price - b.price);
  if (state.shopSort === "price-high") products.sort((a, b) => b.price - a.price);
  if (state.shopSort === "rating") products.sort((a, b) => b.rating - a.rating);
  if (state.shopSort === "sold") products.sort((a, b) => parseFloat(b.sold.replace(",", ".")) - parseFloat(a.sold.replace(",", ".")));
  return products;
}

function shopProductCard(product) {
  const discount = Math.max(0, Math.round((1 - product.price / product.oldPrice) * 100));
  const saved = state.shopSavedIds.includes(product.id);
  const inCart = state.cart.some(item => String(item.id) === String(product.id));
  const purchaseUrl = product.productUrl || marketplaceSearchUrl(product.platform, product.query || product.name);
  return `
    <article class="shop-product-card">
      <div class="shop-product-visual ${product.theme}">
        <span class="shop-product-badge">${esc(product.badge)}</span>
        <button class="shop-save-button ${saved ? "saved" : ""}" type="button" data-shop-save="${product.id}" aria-label="${saved ? "Bỏ lưu" : "Lưu sản phẩm"}" title="${saved ? "Bỏ lưu" : "Lưu sản phẩm"}">${saved ? "♥" : "♡"}</button>
        <span class="shop-product-emoji" aria-hidden="true">${product.icon}</span>
        <span class="shop-discount">-${discount}%</span>
      </div>
      <div class="shop-product-info">
        <div class="shop-product-source"><span class="shop-platform-dot ${product.platform}"></span>${esc(product.platformName)} <span>·</span> ${esc(product.shop)}</div>
        <h3>${esc(product.name)}</h3>
        <div class="shop-price-row"><strong>${money(product.price)}</strong><del>${money(product.oldPrice)}</del></div>
        <div class="shop-product-meta"><span>★ ${product.rating.toFixed(1)}</span><span>Đã bán ${esc(product.sold)}</span></div>
        <div class="shop-card-actions">
          <a class="shop-buy-link" href="${purchaseUrl}" target="_blank" rel="noopener noreferrer">Mua hàng <span>↗</span></a>
          <button class="shop-cart-button ${inCart ? "in-cart" : ""}" type="button" data-shop-add="${product.id}" aria-label="Thêm vào giỏ hàng" title="${inCart ? "Thêm tiếp vào giỏ hàng" : "Thêm vào giỏ hàng"}">🛒</button>
        </div>
      </div>
    </article>`;
}

function addShopProductToCart(productId) {
  const product = shopCatalog.find(item => String(item.id) === String(productId));
  if (!product) return;
  const existing = state.cart.find(item => String(item.id) === String(product.id));
  if (existing) {
    existing.qty = Number(existing.qty || 0) + 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      icon: product.icon,
      shop: product.shop,
      platform: product.platform,
      platformName: product.platformName
    });
  }
  saveState();
  render();
  toast(`Đã thêm “${product.name}” vào giỏ hàng.`);
}

function cartItemCount() {
  return state.cart.reduce((sum, item) => sum + Number(item.qty || 0), 0);
}

function updateShopGrid() {
  const grid = document.getElementById("shopProductGrid");
  const count = document.getElementById("shopResultCount");
  if (!grid) return;
  const products = shopVisibleProducts();
  grid.innerHTML = products.length
    ? products.map(shopProductCard).join("")
    : `<div class="shop-empty-state">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa hoặc danh mục khác.</div>`;
  if (count) count.textContent = `${products.length} sản phẩm gợi ý`;
}

function shopPage() {
  const products = shopVisibleProducts();
  const categories = shopCategories.map(category => `
    <button type="button" class="shop-category-chip ${state.shopCategory === category ? "active" : ""}" data-shop-category="${esc(category)}">${esc(category)}</button>
  `).join("");
  const cartCount = state.cart.reduce((sum, item) => sum + Number(item.qty || 0), 0);
  return `${heading("SHOP / KHÁM PHÁ SẢN PHẨM", "Lướt xem sản phẩm bạn yêu thích", "Khám phá nhiều mặt hàng từ các cửa hàng và nền tảng khác nhau trong cùng một nơi.", `<button type="button" class="shop-cart-top-button" data-go="orders">🛒 Giỏ hàng <span>${cartCount}</span></button>`)}
    <section class="shop-hero-banner">
      <div class="shop-hero-copy">
        <span class="shop-hero-kicker">PRIVACY-FIRST AI · SHOP</span>
        <h2>Mỗi ngày một lựa chọn<br><em>phù hợp với bạn.</em></h2>
        <p>Tìm món đồ cần thiết, xem nhanh giá tham khảo và chọn cửa hàng để tiếp tục tìm hiểu.</p>
        <button type="button" class="shop-hero-button" data-go="shopping">Nhờ AI tìm sản phẩm <span>→</span></button>
      </div>
      <div class="shop-hero-art" aria-hidden="true"><span class="shop-float-bag">🛍️</span><span class="shop-float-star">✦</span><span class="shop-float-heart">♡</span><span class="shop-float-box">📦</span></div>
    </section>
    <section class="shop-toolbar-panel">
      <div class="shop-toolbar-top">
        <div><h2>Khám phá cửa hàng</h2><p>Sản phẩm được trộn từ nhiều shop và sàn thương mại</p></div>
        <span class="shop-demo-tag">DỮ LIỆU MINH HỌA</span>
      </div>
      <div class="shop-search-row">
        <label class="shop-search-wrap"><span>⌕</span><input id="shopSearchInput" value="${esc(state.shopQuery || "")}" placeholder="Tìm sản phẩm, danh mục hoặc cửa hàng..."></label>
        <label class="shop-sort-wrap"><span>Sắp xếp</span><select id="shopSortSelect"><option value="recommended" ${state.shopSort === "recommended" ? "selected" : ""}>Gợi ý cho bạn</option><option value="sold" ${state.shopSort === "sold" ? "selected" : ""}>Bán chạy</option><option value="rating" ${state.shopSort === "rating" ? "selected" : ""}>Đánh giá cao</option><option value="price-low" ${state.shopSort === "price-low" ? "selected" : ""}>Giá thấp đến cao</option><option value="price-high" ${state.shopSort === "price-high" ? "selected" : ""}>Giá cao đến thấp</option></select></label>
      </div>
      <div class="shop-category-list">${categories}</div>
    </section>
    <div class="shop-section-heading"><div><h2>Dành cho bạn</h2><p id="shopResultCount">${products.length} sản phẩm gợi ý</p></div><span class="shop-multi-source">Nhiều cửa hàng · Nhiều nền tảng</span></div>
    <div class="shop-product-grid" id="shopProductGrid">${products.map(shopProductCard).join("")}</div>
    <p class="shop-footnote">Giá, lượt bán, xếp hạng và tên cửa hàng là dữ liệu minh họa. Nút “Mua hàng” mở trang tìm kiếm theo tên sản phẩm trên sàn tương ứng vì bản demo chưa có đường dẫn sản phẩm trực tiếp. Biểu tượng giỏ hàng lưu lựa chọn trong website này.</p>`;
}

function shoppingPage() {
  const messages = state.chatMessages.map(m => `<div class="chat-message ${m.from === "user" ? "user" : "assistant"}">${esc(m.text)}<small>${m.from === "user" ? "Bạn" : "Trợ lý mua sắm"}</small></div>`).join("");
  const platforms = [
    ["Shopee", "shopee", "S", "#F16B3A"],
    ["TikTok Shop", "tiktok", "♪", "#242424"],
    ["Lazada", "lazada", "L", "#7549D8"],
    ["Tiki", "tiki", "T", "#2589E8"]
  ];
  const scanHistory = (state.aiScanHistory || []).slice(0, 6).map(item => {
    const result = item.result || {};
    const score = Number(item.risk_score ?? result.risk_score ?? 0);
    const level = score >= 60 ? "high" : score >= 25 ? "warning" : "normal";
    const inputName = { url: "Đường link", text: "Tin nhắn", image: "Ảnh chụp" }[item.input_type] || "Nội dung";
    return `<div class="list-row link-history-row"><span class="list-icon ${level === "normal" ? "refund" : "spend"}">${level === "normal" ? "✓" : "!"}</span><div class="list-main"><b>${esc(inputName)} · ${score}/100</b><small>${esc(result.label || "Đã phân tích")} · ${esc(new Date(item.created_at).toLocaleString("vi-VN"))}</small></div><span class="status-chip ${level}">${esc(result.label || "Đã quét")}</span></div>`;
  }).join("");
  const linkHistory = scanHistory || `<p class="muted-note">Lịch sử quét sẽ xuất hiện tại đây sau lần phân tích đầu tiên.</p>`;

  return `${heading("AI SHOPPING ASSISTANT", "Tìm món đồ phù hợp với bạn", "Trò chuyện để tìm sản phẩm hoặc quét link, tin nhắn đáng ngờ trước khi mua.")}
    <div class="shopping-layout">
      <section class="panel shopping-chat-panel">
        <div class="assistant-heading"><div class="assistant-avatar">✳</div><div><b>AI Shopping Assistant</b><small>Trợ lý mua sắm và an toàn</small></div><span class="online-tag">Đang sẵn sàng</span></div>
        <div class="chat-messages shopping-messages" id="shoppingMessages">${messages}</div>
        <div class="prompt-chips"><button type="button" data-prompt="Tìm tai nghe Bluetooth dưới 500.000đ">Tai nghe dưới 500k</button><button type="button" data-prompt="Tìm balo laptop đi học, chống nước">Balo laptop</button><button type="button" data-prompt="So sánh điện thoại tầm trung pin tốt">Điện thoại pin tốt</button></div>
        <form id="shoppingChatForm" class="chat-composer"><input id="shoppingChatInput" placeholder="Bạn muốn tìm sản phẩm nào?" autocomplete="off"><button class="button button-primary" type="submit">Gửi ↑</button></form>
        <div class="image-search-area"><label class="upload-image-button" for="shoppingImageInput">▧ Tìm bằng hình ảnh</label><input type="file" id="shoppingImageInput" accept="image/*" hidden><span id="shoppingImageName">Chọn ảnh sản phẩm từ thiết bị</span><img id="shoppingImagePreview" alt="Ảnh sản phẩm xem trước" hidden></div>
        <div class="shopping-disclaimer"><b>Về dữ liệu và AI</b><p>Trợ lý dùng công cụ tìm kiếm, tóm tắt chi tiêu và quét nội dung. Danh mục Shop vẫn là dữ liệu minh họa; LLM cần được cấu hình ở máy chủ. Ảnh chỉ xem trước, chưa được nhận diện tự động.</p></div>
      </section>
      <aside class="shopping-right-column">
        <section class="panel shopping-link-panel">
          <div class="panel-heading shopping-side-heading"><div><h2>Quét rủi ro lừa đảo</h2><p>Phân tích link hoặc nội dung đáng ngờ trước khi phản hồi.</p></div><span class="link-shield small-shield">⬡</span></div>
          <form id="linkCheckForm" class="risk-scan-form">
            <label for="scanInputMode" class="shopping-link-label">Bạn muốn kiểm tra gì?</label>
            <select id="scanInputMode" class="scan-mode-select"><option value="url">Đường link</option><option value="text">Tin nhắn / nội dung</option><option value="image">Ảnh chụp đơn hàng hoặc tin nhắn</option></select>
            <div id="scanUrlFields" class="scan-fields"><label for="productLinkInput" class="shopping-link-label">Dán đường link</label><input id="productLinkInput" type="text" maxlength="2048" placeholder="https://..." autocomplete="url"></div>
            <div id="scanTextFields" class="scan-fields" hidden><label id="scanContentLabel" for="scanTextInput" class="shopping-link-label">Dán nội dung cần kiểm tra</label><textarea id="scanTextInput" maxlength="12000" rows="5" placeholder="Dán tin nhắn, đường link hoặc nội dung đáng ngờ..."></textarea></div>
            <div id="scanImageFields" class="scan-fields" hidden><label for="scanImageInput" class="shopping-link-label">Chọn ảnh để xem trước</label><input id="scanImageInput" type="file" accept="image/*"><img id="scanImagePreview" class="scan-image-preview" alt="Ảnh được chọn để quét" hidden><label for="scanImageTextInput" class="shopping-link-label">Nội dung đã trích xuất từ ảnh</label><textarea id="scanImageTextInput" maxlength="12000" rows="4" placeholder="Dán phần chữ đã OCR. Hãy che số điện thoại, email và số tài khoản trước khi gửi."></textarea><small class="scan-privacy-note">Ảnh chỉ xem trên thiết bị và không được tải lên. Chức năng OCR tự động chưa được tích hợp.</small></div>
            <button class="button button-primary scan-submit" type="submit">Phân tích rủi ro</button>
          </form>
          <div id="linkCheckResult" class="link-result" aria-live="polite"></div>
          <p class="shopping-security-note">Không tự động mở link. Số điện thoại, email và dãy số dài được che trước khi gửi nội dung đến LLM. Điểm rủi ro chỉ hỗ trợ sàng lọc.</p>
        </section>
        <section class="panel shopping-platform-panel">
          <div class="panel-heading"><div><h2>Nền tảng mua sắm</h2><p>Mở tìm kiếm trên nền tảng bạn muốn tham khảo</p></div></div>
          <div class="marketplace-list">${platforms.map(([name,key,letter,color]) => `<a class="marketplace-link" data-marketplace="${key}" target="_blank" rel="noopener noreferrer" href="#"><span class="marketplace-logo" style="--market-color:${color}">${letter}</span><span><b>${name}</b><small>Mở trang tìm kiếm</small></span><strong>↗</strong></a>`).join("")}</div>
        </section>
        <section class="panel shopping-history-panel"><div class="panel-heading"><div><h2>Lịch sử quét rủi ro</h2><p>Các lần quét gần đây của tài khoản này</p></div></div><div id="scanHistoryList">${linkHistory}</div></section>
      </aside>
    </div>`;
}
function buyerOrders() {
  const total = state.cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0), 0);
  const rows = state.cart.length ? state.cart.map((item, i) => `
    <tr>
      <td>GIỎ-${String(i + 1).padStart(3, "0")}</td>
      <td><div class="cart-product-cell"><span class="cart-product-icon">${esc(item.icon || "🛍️")}</span><div><b>${esc(item.name)}</b><small class="table-sub">${esc(item.platformName || item.platform || "Sản phẩm demo")} · ${esc(item.shop || "")}</small></div></div></td>
      <td>${money(item.price)}</td>
      <td><strong>${item.qty}</strong></td>
      <td>${money(item.price * item.qty)}</td>
      <td><button class="cart-remove-button" type="button" data-cart-remove="${i}" title="Xóa khỏi giỏ hàng">Xóa</button></td>
    </tr>
  `).join("") : `<tr><td colspan="6"><div class="empty-state">Giỏ hàng của bạn đang trống. Hãy quay lại Shop để thêm sản phẩm.</div></td></tr>`;
  return `${heading("GIỎ HÀNG / ĐƠN MUA", "Giỏ hàng của bạn", "Kiểm tra lại sản phẩm đã chọn trước khi chuyển sang nền tảng bán hàng.", `<button class="button button-primary" data-go="shop">Tiếp tục mua sắm</button>`)}
    <section class="panel table-panel"><div class="panel-heading table-panel-heading"><div><h2>Sản phẩm đã thêm</h2><p>${state.cart.reduce((sum, item) => sum + Number(item.qty || 0), 0)} sản phẩm trong giỏ hàng</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>MÃ</th><th>SẢN PHẨM</th><th>ĐƠN GIÁ</th><th>SỐ LƯỢNG</th><th>THÀNH TIỀN</th><th>THAO TÁC</th></tr></thead><tbody>${rows}</tbody></table></div></section>
    <section class="panel cart-total-panel"><div><span>Tổng tiền tạm tính</span><strong>${money(total)}</strong></div><p>Giỏ hàng chỉ lưu lựa chọn trong website demo. Khi nhấn mua hàng ở từng sản phẩm, website sẽ mở trang tìm kiếm tương ứng trên sàn; chưa tạo đơn hoặc thanh toán thật.</p></section>`;
}

function linkCheckPage() {
  return `${heading("AN TOÀN MUA SẮM", "Kiểm tra đường link trước khi mua", "Dán đường link sản phẩm người khác gửi để kiểm tra một số dấu hiệu rủi ro trong địa chỉ.")}
    <section class="panel link-check-panel"><div class="link-check-intro"><div class="link-shield">⬡</div><div><h2>AI Link Security Checker</h2><p>Kiểm tra cấu trúc URL, giao thức và một số dấu hiệu đáng ngờ. Không tự động mở đường link.</p></div></div>
      <form id="linkCheckForm"><label for="productLinkInput">Đường link bạn nhận được</label><div class="link-input-row"><input id="productLinkInput" type="text" maxlength="2048" placeholder="https://..." required><button class="button button-primary" type="submit">Kiểm tra link</button></div></form>
      <div id="linkCheckResult" class="link-result" aria-live="polite"></div>
      <p class="muted-note">Kết quả chỉ là sàng lọc sơ bộ từ cấu trúc URL. Muốn xác minh danh tiếng website và cảnh báo lừa đảo theo dữ liệu cập nhật cần kết nối dịch vụ bảo mật phía máy chủ.</p>
    </section>
    ${state.linkHistory.length ? `<section class="panel history-panel"><div class="panel-heading"><div><h2>Lịch sử kiểm tra gần đây</h2><p>Các đường link đã kiểm tra trong phiên này</p></div></div>${state.linkHistory.slice(0,5).map(item => `<div class="list-row"><span class="list-icon ${item.level === "normal" ? "refund" : "spend"}">${item.level === "normal" ? "✓" : "!"}</span><div class="list-main"><b>${esc(item.host)}</b><small>${esc(item.title)}</small></div><span class="status-chip ${item.level}">${item.level === "normal" ? "Ít dấu hiệu" : "Cần chú ý"}</span></div>`).join("")}</section>` : ""}`;
}

function productProfit(product) { return product.salePrice - product.costPrice; }
function sellerTotalCosts() { return state.seller.costOfGoods + state.seller.operatingCosts; }
function sellerProfit() { return state.seller.monthlyRevenue - sellerTotalCosts(); }

function sellerOverview() {
  const s = state.seller;
  const profit = sellerProfit();
  const inventoryAttention = s.products
    .map(product => ({ product, assessment: inventoryAssessment(product, Number(s.inventoryPeriod) || 30) }))
    .filter(item => item.assessment.level !== "healthy");
  return `${heading("KHÔNG GIAN NGƯỜI BÁN", "Tổng quan cửa hàng", "Theo dõi doanh thu, chi phí và lợi nhuận để kiểm soát hoạt động kinh doanh.", `<button class="button button-primary" data-go="inventory">Quản lý hàng hóa</button>`)}
    <div class="stats-grid seller-stats">
      ${statCard("Doanh thu bán được", money(s.monthlyRevenue), "Tổng tiền hàng đã bán trong kỳ", "↗")}
      ${statCard("Chi phí đã bỏ ra", money(sellerTotalCosts()), "Giá vốn + chi phí vận hành", "−")}
      ${statCard("Lợi nhuận tạm tính", money(profit), "Doanh thu trừ tổng chi phí", "◆", profit >= 0 ? "positive-text" : "warning-text")}
      ${statCard("Đơn cần xử lý", String(s.ordersPending), "Đơn hàng đang chờ xác nhận", "▤")}
    </div>
    <div class="seller-dashboard-grid">
      <section class="panel"><div class="panel-heading"><div><h2>Hàng hóa cần chú ý</h2><p>Mặt hàng sắp hết hoặc có dấu hiệu lưu kho lâu</p></div><button class="text-button" data-go="inventory">Xem danh mục →</button></div>
        ${inventoryAttention.length ? `<div class="simple-list">${inventoryAttention.slice(0, 5).map(({ product, assessment }) => `<div class="list-row"><span class="product-small-icon">▦</span><div class="list-main"><b>${esc(product.name)}</b><small>${esc(product.sku)} · Còn ${product.stock} sản phẩm</small></div><span class="status-chip ${assessment.level === "watch" ? "warning" : "low-stock"}">${esc(assessment.status)}</span></div>`).join("")}</div>` : `<div class="empty-state">Tồn kho đang ở mức ổn định.</div>`}
      </section>
      <section class="panel"><div class="panel-heading"><div><h2>Đơn hàng mới</h2><p>Những đơn cần cửa hàng xử lý</p></div><button class="text-button" data-go="orders">Tất cả →</button></div>
        <div class="simple-list">${s.orders.slice(0,3).map(o => `<div class="list-row"><span class="list-icon spend">▤</span><div class="list-main"><b>${esc(o.id)} · ${esc(o.customer)}</b><small>${esc(o.items)} · ${esc(o.date)}</small></div><span class="status-chip ${o.status === "Chờ xử lý" ? "pending" : "normal"}">${esc(o.status)}</span></div>`).join("")}</div>
      </section>
    </div>`;
}


function sellerInsightsPage() {
  const data = state.seller.marketInsights || structuredClone(defaultState.seller.marketInsights);
  const categories = data.categories || [];
  const brands = data.brands || [];
  const recommendations = data.recommendations || [];
  const messages = Array.isArray(state.seller.insightMessages) ? state.seller.insightMessages : [];
  const topCategory = [...categories].sort((a, b) => b.share - a.share)[0];
  const topBrand = [...brands].sort((a, b) => b.orders - a.orders)[0];
  const growthCategory = [...categories].sort((a, b) => b.change - a.change)[0];
  const messageMarkup = messages.map(item => `
    <div class="chat-message ${item.from === "user" ? "user" : "assistant"}">
      ${esc(item.text)}
      <small>${item.from === "user" ? "Bạn" : "Trợ lý phân tích thị trường"}</small>
    </div>
  `).join("");

  return `${heading("AI SELLER INTELLIGENCE / PHÂN TÍCH THỊ TRƯỜNG", "Trợ lý phân tích thị trường", "Hiểu nhóm hàng, thương hiệu và nhu cầu đang nổi bật để đưa ra quyết định nhập hàng và phát triển danh mục.", `<span class="status-chip pending">Dữ liệu minh họa</span>`)}
    <div class="insight-data-notice"><span>ⓘ</span><div><b>Phạm vi dữ liệu hiện tại</b><p>Các chỉ số bên dưới là dữ liệu mẫu để minh họa cách phân tích. Hệ thống chưa kết nối dữ liệu đơn hàng thực, dữ liệu khách hàng hoặc dữ liệu thị trường từ các sàn.</p></div></div>

    <div class="stats-grid seller-insight-stats">
      ${statCard("Nhóm hàng có nhu cầu cao", topCategory ? topCategory.name : "Chưa có dữ liệu", topCategory ? `${topCategory.share}% tỷ trọng đơn mẫu` : "Chờ dữ liệu", "▦")}
      ${statCard("Thương hiệu nổi bật", topBrand ? topBrand.name : "Chưa có dữ liệu", topBrand ? `${topBrand.orders} đơn mẫu` : "Chờ dữ liệu", "✳")}
      ${statCard("Nhóm tăng nhanh", growthCategory ? growthCategory.name : "Chưa có dữ liệu", growthCategory ? `Tăng ${growthCategory.change}% trong dữ liệu mẫu` : "Chờ dữ liệu", "↗", "positive-text")}
      ${statCard("Gợi ý cần xem xét", String(recommendations.length), "Nhập thử · Phát triển · Rà soát", "◎")}
    </div>

    <div class="seller-insight-grid">
      <section class="panel insight-panel">
        <div class="panel-heading"><div><h2>Khách hàng quan tâm lĩnh vực nào?</h2><p>Tỷ trọng đơn hàng theo nhóm sản phẩm · ${esc(data.period || "Chu kỳ mẫu")}</p></div><span class="status-chip">Nhóm hàng</span></div>
        <div class="insight-category-list">
          ${categories.map((item, index) => `
            <div class="insight-category-row">
              <div class="insight-category-heading"><b>${esc(item.name)}</b><strong>${Number(item.share)}%</strong></div>
              <div class="insight-meter"><i style="width:${Math.max(0, Math.min(100, Number(item.share)))}%"></i></div>
              <div class="insight-category-meta"><span>${Number(item.orders)} đơn mẫu</span><span class="${item.change >= 0 ? "positive" : "negative"}">${item.change >= 0 ? "↑" : "↓"} ${Math.abs(Number(item.change))}% so với kỳ trước</span></div>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="panel insight-panel">
        <div class="panel-heading"><div><h2>Thương hiệu được quan tâm</h2><p>Phân bố nhu cầu theo thương hiệu trong bộ dữ liệu mẫu</p></div><span class="status-chip">Thương hiệu</span></div>
        <div class="insight-brand-list">
          ${brands.map((brand, index) => `
            <div class="insight-brand-row">
              <span class="insight-brand-rank">${index + 1}</span>
              <div class="insight-brand-copy"><b>${esc(brand.name)}</b><small>${esc(brand.category)} · ${Number(brand.orders)} đơn mẫu</small></div>
              <span class="insight-brand-growth ${brand.change >= 0 ? "positive" : "negative"}">${brand.change >= 0 ? "+" : ""}${Number(brand.change)}%</span>
            </div>
          `).join("")}
        </div>
      </section>
    </div>

    <section class="panel insight-recommendations">
      <div class="panel-heading"><div><h2>Gợi ý hành động cho cửa hàng</h2><p>Tham khảo trước khi quyết định nhập thêm hoặc thay đổi danh mục</p></div><span class="status-chip pending">Đề xuất tham khảo</span></div>
      <div class="insight-recommendation-grid">
        ${recommendations.map(item => `
          <article class="insight-recommendation-card ${esc(item.type)}">
            <span class="insight-action-tag ${esc(item.type)}">${esc(item.action)}</span>
            <h3>${esc(item.title)}</h3>
            <p class="insight-rec-category">${esc(item.category)} · ${esc(item.brand)}</p>
            <p class="insight-rec-reason">${esc(item.reason)}</p>
            <button type="button" class="text-button" data-insight-prompt="Phân tích kỹ hơn về ${esc(item.title)}: nên nhập, phát triển hay tiếp tục kinh doanh?">Hỏi AI về đề xuất này →</button>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="panel seller-insight-chat-panel">
      <div class="assistant-heading">
        <div class="assistant-avatar">✳</div>
        <div><b>AI Market Assistant</b><small>Trợ lý tư vấn nhập hàng và danh mục kinh doanh</small></div>
        <span class="online-tag">DEMO DATA</span>
      </div>
      <div class="chat-messages seller-insight-messages" id="sellerInsightMessages">${messageMarkup}</div>
      <div class="prompt-chips">
        <button type="button" data-insight-prompt="Nhóm hàng nào đang có nhu cầu cao nhất?">Nhóm hàng nào đang tăng?</button>
        <button type="button" data-insight-prompt="Thương hiệu nào nên cân nhắc nhập thêm?">Thương hiệu nên nhập?</button>
        <button type="button" data-insight-prompt="Mặt hàng nào nên cân nhắc ngừng bán?">Mặt hàng nên rà soát?</button>
        <button type="button" data-insight-prompt="Gợi ý kế hoạch nhập hàng cho cửa hàng nhỏ với vốn hạn chế.">Gợi ý kế hoạch nhập hàng</button>
      </div>
      <form class="chat-composer" id="sellerInsightChatForm">
        <input id="sellerInsightChatInput" type="text" placeholder="Hỏi về xu hướng mua hàng, thương hiệu hoặc nhập hàng..." autocomplete="off" required>
        <button class="button button-primary" type="submit">Gửi</button>
      </form>
      <p class="muted-note">Trợ lý hiện trả lời dựa trên bộ dữ liệu minh họa ở trang này. Khi kết nối dữ liệu bán hàng thật, cần tổng hợp dữ liệu đã ẩn danh và chỉ phân tích theo nhóm, không hiển thị danh tính hoặc lịch sử mua của từng khách hàng.</p>
    </section>
  `;
}

function inventoryAssessment(product, periodDays = 30) {
  const stock = Math.max(0, Number(product.stock) || 0);
  const soldInPeriod = Math.max(0, Number(product.salesByPeriod?.[periodDays]) || 0);
  const averageDailySales = soldInPeriod / periodDays;
  const coverageDays = averageDailySales > 0 ? stock / averageDailySales : Infinity;
  const stockAgeDays = inventoryDaysSince(product.lastRestockedAt) ?? 0;
  const daysSinceLastSale = inventoryDaysSince(product.lastSoldAt);
  const lowStockThreshold = Number(product.lowStockThreshold ?? 8);

  let level = "healthy";
  let status = "Ổn định";
  let recommendation = "Tốc độ bán và lượng tồn hiện tại đang tương đối cân đối.";

  if (stock <= 0) {
    level = "empty";
    status = "Đã hết hàng";
    recommendation = "Kiểm tra nhu cầu và cân nhắc nhập lại để tránh bỏ lỡ đơn hàng.";
  } else if (stock <= lowStockThreshold || (soldInPeriod > 0 && coverageDays <= 7)) {
    level = "low";
    status = "Sắp hết hàng";
    recommendation = "Tốc độ bán có thể khiến cửa hàng hết hàng trong thời gian ngắn. Nên kiểm tra kế hoạch nhập bổ sung.";
  } else if ((soldInPeriod === 0 && stockAgeDays >= 30) || (coverageDays >= 60 && stockAgeDays >= 30)) {
    level = "risk";
    status = "Tồn lâu, cần xử lý";
    recommendation = "Lượng tồn đang cao so với tốc độ bán. Nên hạn chế nhập thêm, xem xét ưu đãi/combo hoặc điều chỉnh danh mục.";
  } else if (coverageDays >= 30 || (stockAgeDays >= 45 && daysSinceLastSale !== null && daysSinceLastSale >= 21)) {
    level = "watch";
    status = "Nên theo dõi";
    recommendation = "Theo dõi thêm tốc độ bán. Cân nhắc giảm lượng nhập ở đợt kế tiếp nếu nhu cầu không tăng.";
  }

  return {
    level, status, recommendation, stockAgeDays, daysSinceLastSale,
    soldInPeriod, averageDailySales, coverageDays
  };
}

function inventoryPage() {
  const products = state.seller.products;
  const periodDays = [30, 60, 90].includes(Number(state.seller.inventoryPeriod)) ? Number(state.seller.inventoryPeriod) : 30;
  const totalProducts = products.length;
  const totalImported = products.reduce((sum, p) => sum + p.qtyImported, 0);
  const totalSold = products.reduce((sum, p) => sum + p.qtySold, 0);
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const assessed = products.map(p => ({ product: p, assessment: inventoryAssessment(p, periodDays) }));
  const concerns = assessed.filter(item => ["empty", "low", "risk", "watch"].includes(item.assessment.level)).length;
  const riskCount = assessed.filter(item => ["empty", "low", "risk"].includes(item.assessment.level)).length;
  const periodLabel = `${periodDays} ngày gần nhất`;

  return `${heading("QUẢN LÝ CỬA HÀNG", "Danh mục hàng hóa", "Theo dõi lượng nhập, số đã bán, hàng còn lại và mức độ luân chuyển tồn kho.", `<button class="button button-primary" id="toggleProductForm">＋ Thêm mặt hàng</button>`)}
    <div class="inventory-summary inventory-summary-expanded">
      <span><b>${totalProducts}</b> mặt hàng</span>
      <span><b>${totalImported.toLocaleString("vi-VN")}</b> tổng số đã nhập</span>
      <span><b>${totalSold.toLocaleString("vi-VN")}</b> tổng số đã bán</span>
      <span><b>${totalStock.toLocaleString("vi-VN")}</b> số lượng còn lại</span>
      <span class="${riskCount ? "inventory-summary-alert" : ""}"><b>${concerns}</b> mặt hàng cần chú ý</span>
    </div>
    ${state.showProductForm ? productFormMarkup() : ""}
    <section class="panel inventory-insight-note">
      <div class="inventory-note-icon">◎</div>
      <div><b>Đánh giá tồn kho dựa trên tốc độ bán</b><p>Hệ thống so sánh lượng còn lại với số bán trong ${periodLabel.toLowerCase()}, đồng thời xem số ngày từ lần nhập gần nhất. Hàng có độ phủ tồn kho quá dài sẽ được đánh dấu để bạn cân nhắc giảm nhập, khuyến mãi hoặc điều chỉnh danh mục.</p></div>
    </section>
    <section class="panel table-panel inventory-table-panel">
      <div class="panel-heading table-panel-heading inventory-table-heading">
        <div><h2>Hàng hóa của cửa hàng</h2><p>Số còn lại = tổng số nhập − tổng số đã bán. Có thể nhập thêm hàng cho từng mặt hàng.</p></div>
        <div class="inventory-table-tools"><select id="inventoryPeriodSelect" class="inventory-period-select" aria-label="Chu kỳ đánh giá tồn kho"><option value="30" ${periodDays === 30 ? "selected" : ""}>30 ngày</option><option value="60" ${periodDays === 60 ? "selected" : ""}>60 ngày</option><option value="90" ${periodDays === 90 ? "selected" : ""}>90 ngày</option></select><input class="table-search" id="inventorySearch" placeholder="Tìm tên hoặc mã hàng..."></div>
      </div>
      <div class="table-wrap"><table class="data-table inventory-table"><thead><tr><th>MẶT HÀNG / GIÁ</th><th>TỔNG NHẬP</th><th>ĐÃ BÁN</th><th>CÒN LẠI</th><th>BÁN TRONG ${periodDays} NGÀY</th><th>ĐỘ TUỔI TỒN</th><th>ĐÁNH GIÁ TỒN KHO</th><th>THAO TÁC</th></tr></thead><tbody id="inventoryRows">${products.map(p => productRow(p, periodDays)).join("")}</tbody></table></div>
    </section>
    <p class="inventory-footnote">Lưu ý: Số liệu trong bản demo là dữ liệu mẫu hoặc do người bán nhập. Độ tuổi tồn kho được ước tính từ lần nhập gần nhất, chưa theo dõi từng lô hàng FIFO; đánh giá chỉ mang tính tham khảo.</p>`;
}

function productFormMarkup(product = null) {
  const editing = Boolean(product);
  const sales = product?.salesByPeriod || { 30: 0, 60: 0, 90: 0 };
  return `<section class="panel product-form-panel"><div class="panel-heading"><div><h2>${editing ? "Chỉnh sửa mặt hàng" : "Thêm mặt hàng mới"}</h2><p>Nhập tổng lượng hàng đã nhập và đã bán để hệ thống tự tính số lượng còn lại</p></div>${editing ? `<button class="text-button" type="button" data-cancel-edit>Đóng ×</button>` : ""}</div>
    <form id="${editing ? "editProductForm" : "addProductForm"}" data-product-id="${editing ? product.id : ""}" class="product-form-grid inventory-product-form">
      <label>Tên mặt hàng<input name="name" required maxlength="80" value="${editing ? esc(product.name) : ""}" placeholder="Ví dụ: Bình giữ nhiệt"></label>
      <label>Danh mục<input name="category" required maxlength="60" value="${editing ? esc(product.category) : ""}" placeholder="Ví dụ: Đồ gia dụng"></label>
      <label>Giá nhập / giá vốn (VNĐ)<input name="costPrice" type="number" min="0" step="1000" required value="${editing ? product.costPrice : ""}" placeholder="0"></label>
      <label>Giá bán (VNĐ)<input name="salePrice" type="number" min="0" step="1000" required value="${editing ? product.salePrice : ""}" placeholder="0"></label>
      <label>Tổng số lượng đã nhập<input name="qtyImported" type="number" min="0" step="1" required value="${editing ? product.qtyImported : "0"}"></label>
      <label>Tổng số lượng đã bán<input name="qtySold" type="number" min="0" step="1" required value="${editing ? product.qtySold : "0"}"></label>
      <label>Đã bán trong 30 ngày<input name="sold30" type="number" min="0" step="1" required value="${editing ? sales[30] : "0"}"></label>
      <label>Đã bán trong 60 ngày<input name="sold60" type="number" min="0" step="1" required value="${editing ? sales[60] : "0"}"></label>
      <label>Đã bán trong 90 ngày<input name="sold90" type="number" min="0" step="1" required value="${editing ? sales[90] : "0"}"></label>
      <label>Ngày nhập gần nhất<input name="lastRestockedAt" type="date" required value="${editing ? esc(product.lastRestockedAt) : inventoryDateDaysAgo(0)}"></label>
      <label>Ngưỡng tồn kho thấp<input name="lowStockThreshold" type="number" min="0" step="1" value="${editing ? product.lowStockThreshold : "8"}"></label>
      <label>Mã hàng (SKU)<input name="sku" maxlength="30" value="${editing ? esc(product.sku) : ""}" placeholder="Tự đặt mã hàng"></label>
      <label class="full-field">Mô tả ngắn<input name="note" maxlength="120" value="${editing ? esc(product.note) : ""}" placeholder="Thông tin ngắn về sản phẩm"></label>
      <div class="inventory-stock-preview full-field">Số lượng còn lại dự kiến: <strong id="inventoryStockPreview">${editing ? Math.max(0, product.qtyImported - product.qtySold) : 0} sản phẩm</strong></div>
      <div class="form-actions"><button class="button button-primary" type="submit">${editing ? "Lưu thay đổi" : "Thêm vào danh mục"}</button><button class="button button-quiet" type="button" data-cancel-edit>Hủy</button></div>
    </form>
  </section>`;
}

function productRow(product, periodDays = state.seller.inventoryPeriod || 30) {
  const p = normalizeInventoryProduct(product);
  const profit = productProfit(p);
  const assessment = inventoryAssessment(p, periodDays);
  const coverageText = Number.isFinite(assessment.coverageDays)
    ? `${Math.ceil(assessment.coverageDays)} ngày tồn dự kiến`
    : "Chưa có dữ liệu bán";
  const levelClass = assessment.level === "healthy" ? "normal" : assessment.level === "watch" ? "warning" : "low-stock";
  const ageText = assessment.stockAgeDays === 0 ? "Nhập hôm nay" : `Nhập gần nhất ${assessment.stockAgeDays} ngày trước`;
  return `<tr data-product-row="${p.id}">
      <td><div class="product-cell"><span class="product-small-icon">▦</span><div><b>${esc(p.name)}</b><small>${esc(p.category)} · ${esc(p.sku)}</small><small class="inventory-price-detail">Vốn ${money(p.costPrice)} · Bán ${money(p.salePrice)} · Lãi ${signedMoney(profit)}</small></div></div></td>
      <td><strong>${p.qtyImported.toLocaleString("vi-VN")}</strong></td>
      <td>${p.qtySold.toLocaleString("vi-VN")}</td>
      <td><strong class="inventory-remaining">${p.stock.toLocaleString("vi-VN")}</strong></td>
      <td><strong>${assessment.soldInPeriod.toLocaleString("vi-VN")}</strong><small class="table-sub">${periodDays} ngày · ${assessment.averageDailySales.toFixed(2).replace(".", ",")}/ngày</small></td>
      <td><span class="inventory-age">${ageText}</span><small class="table-sub">${coverageText}</small></td>
      <td><span class="status-chip ${levelClass}">${assessment.status}</span><small class="table-sub inventory-recommendation">${esc(assessment.recommendation)}</small></td>
      <td><div class="row-actions inventory-actions"><button type="button" class="mini-action" data-edit-product="${p.id}">Sửa</button><button type="button" class="mini-action restock" data-restock-product="${p.id}">＋ Nhập thêm</button><button type="button" class="mini-action delete" data-delete-product="${p.id}">Xóa</button></div></td>
    </tr>
    ${state.editingProductId === p.id ? `<tr class="edit-row"><td colspan="8">${productFormMarkup(p)}</td></tr>` : ""}`;
}

function sellerOrders() {
  const orders = state.seller.orders;
  return `${heading("QUẢN LÝ BÁN HÀNG", "Đơn hàng của cửa hàng", "Theo dõi yêu cầu mua, xác nhận và cập nhật trạng thái xử lý.")}
    <div class="stats-grid order-stats">
      ${statCard("Tổng đơn trong danh sách", String(orders.length), "Đơn mẫu đang hiển thị", "▤")}
      ${statCard("Chờ xử lý", String(orders.filter(o => o.status === "Chờ xử lý").length), "Cần kiểm tra và xác nhận", "◷")}
      ${statCard("Đang giao", String(orders.filter(o => o.status === "Đang giao").length), "Đang vận chuyển đến khách", "↗")}
    </div>
    <section class="panel table-panel"><div class="panel-heading table-panel-heading"><div><h2>Danh sách đơn hàng</h2><p>Thông tin đơn và trạng thái xử lý</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>MÃ ĐƠN</th><th>KHÁCH HÀNG</th><th>SẢN PHẨM</th><th>GIÁ TRỊ</th><th>NGÀY ĐẶT</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody>
      ${orders.map(o => `<tr><td><b>${esc(o.id)}</b></td><td>${esc(o.customer)}</td><td>${esc(o.items)}</td><td><strong>${money(o.total)}</strong></td><td>${esc(o.date)}</td><td><span class="status-chip ${o.status === "Chờ xử lý" ? "pending" : "normal"}">${esc(o.status)}</span></td><td>${o.status === "Chờ xử lý" ? `<button type="button" class="mini-action" data-accept-order="${esc(o.id)}">Xác nhận</button>` : `<span class="muted-cell">Đã cập nhật</span>`}</td></tr>`).join("")}
    </tbody></table></div></section>`;
}

function sellerFinance() {
  const s = state.seller;
  const totalCosts = sellerTotalCosts();
  const profit = sellerProfit();
  const margin = s.monthlyRevenue ? Math.round(profit / s.monthlyRevenue * 1000) / 10 : 0;
  return `${heading("TÀI CHÍNH CỬA HÀNG", "Doanh thu, chi phí & lợi nhuận", "Theo dõi tiền bán được, khoản đã bỏ ra và lợi nhuận tạm tính trong kỳ.")}
    <div class="stats-grid seller-finance-stats">
      ${statCard("Doanh thu bán được", money(s.monthlyRevenue), "Tổng giá trị hàng đã bán", "↗")}
      ${statCard("Tổng chi phí bỏ ra", money(totalCosts), "Giá vốn + chi phí vận hành", "−")}
      ${statCard("Lợi nhuận tạm tính", money(profit), "Doanh thu − tổng chi phí", "◆", profit >= 0 ? "positive-text" : "warning-text")}
      ${statCard("Tỷ suất lợi nhuận", `${margin}%`, "Lợi nhuận / doanh thu", "%")}
    </div>
    <div class="seller-finance-grid">
      <section class="panel"><div class="panel-heading"><div><h2>Các khoản chi phí</h2><p>Phân biệt giá vốn hàng hóa và chi phí vận hành</p></div></div>
        <div class="finance-line"><span><i class="finance-dot pink"></i>Chi phí nhập hàng / giá vốn</span><strong>${money(s.costOfGoods)}</strong></div>
        <div class="finance-line"><span><i class="finance-dot lilac"></i>Chi phí vận hành</span><strong>${money(s.operatingCosts)}</strong></div>
        <div class="finance-total-line"><span>Tổng chi phí</span><strong>${money(totalCosts)}</strong></div>
      </section>
      <section class="panel profit-panel"><div class="panel-heading"><div><h2>Kết quả kinh doanh</h2><p>Công thức tính lợi nhuận tạm tính</p></div></div>
        <div class="formula-line"><span>Doanh thu</span><b>${money(s.monthlyRevenue)}</b></div>
        <div class="formula-line"><span>Trừ chi phí</span><b>− ${money(totalCosts)}</b></div>
        <div class="profit-result"><span>Lợi nhuận</span><strong>${money(profit)}</strong></div>
      </section>
    </div>
    <section class="panel expense-adjust-panel"><div class="panel-heading"><div><h2>Cập nhật chi phí cửa hàng</h2><p>Điều chỉnh số liệu mẫu để xem lợi nhuận thay đổi</p></div><span class="status-pill">Dữ liệu demo</span></div>
      <form id="sellerFinanceForm" class="finance-edit-form"><label>Doanh thu bán được (VNĐ)<input name="revenue" type="number" min="0" step="1000" value="${s.monthlyRevenue}" required></label><label>Chi phí nhập hàng / giá vốn (VNĐ)<input name="goodsCost" type="number" min="0" step="1000" value="${s.costOfGoods}" required></label><label>Chi phí vận hành (VNĐ)<input name="operating" type="number" min="0" step="1000" value="${s.operatingCosts}" required></label><button class="button button-primary" type="submit">Cập nhật tài chính</button></form>
    </section>`;
}

function profilePage() {
  const en = state.preferences?.language === "en";
  const t = (vi, english) => en ? english : vi;
  const account = authSession.account || {};
  const profile = profileUiState.profile || {};
  const seller = state.role === "seller";
  const name = account.fullName || "";
  const phone = profile.phone || "";
  const role = seller ? t("Người bán", "Seller") : t("Người mua", "Buyer");
  const avatar = profile.avatarData
    ? `<img src="${esc(profile.avatarData)}" alt="${t("Ảnh đại diện", "Profile photo")}">`
    : esc(accountInitials(name));
  const digits = phone.replace(/\D/g, "");
  const maskedPhone = digits.length > 4 ? `${digits.slice(0, 2)}${"*".repeat(Math.max(4, digits.length - 4))}${digits.slice(-2)}` : (phone || "—");
  const shownPhone = maskedPhone;
  const formatDate = value => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? esc(value) : date.toLocaleDateString(en ? "en-US" : "vi-VN");
  };
  const rows = fields => fields.map(([label, value]) => `<div class="profile-info-field"><span>${label}</span><strong>${value || "—"}</strong></div>`).join("");
  const renderStats = (label, value, note = "") => `<article class="profile-stat-card"><span>${label}</span><strong>${value}</strong>${note ? `<small>${note}</small>` : ""}</article>`;
  const buyer = state.buyer || {};
  const sellerState = state.seller || {};
  const transactions = Array.isArray(buyer.transactions) ? buyer.transactions : [];
  const scans = Array.isArray(state.aiScanHistory) && state.aiScanHistory.length ? state.aiScanHistory : (Array.isArray(state.linkHistory) ? state.linkHistory : []);
  const levels = scans.reduce((counts, item) => {
    const score = Number(item.risk_score ?? item.score ?? item.riskScore);
    const level = item.level || item.result?.level || (Number.isFinite(score) ? (score >= 60 ? "danger" : score >= 25 ? "warning" : "safe") : "safe");
    if (level === "high" || level === "danger" || level === "dangerous") counts.danger += 1;
    else if (level === "warning" || level === "suspicious" || level === "suspect") counts.warning += 1;
    else counts.safe += 1;
    return counts;
  }, { safe: 0, warning: 0, danger: 0 });
  const products = Array.isArray(sellerState.products) ? sellerState.products : [];
  const pendingCount = Array.isArray(sellerState.orders)
    ? sellerState.orders.filter(order => /chờ|pending/i.test(String(order.status || ""))).length
    : Number(sellerState.ordersPending) || 0;
  const lowStockCount = products.filter(product => Number(product.stock) <= Number(product.lowStockThreshold ?? 5)).length;
  const ratings = products.map(product => Number(product.rating ?? product.averageRating)).filter(value => Number.isFinite(value) && value > 0);
  const averageRating = ratings.length ? (ratings.reduce((sum, value) => sum + value, 0) / ratings.length).toFixed(1) : "—";
  const budget = Number(buyer.monthlyBudget) || 0;
  const spend = Number(buyer.monthlySpend) || 0;
  const budgetRatio = budget ? Math.min(100, Math.round(spend / budget * 100)) : 0;
  const stats = seller ? [
    renderStats(t("Sản phẩm đang bán", "Active products"), products.length),
    renderStats(t("Đơn chờ xử lý", "Orders awaiting processing"), pendingCount),
    renderStats(t("Doanh thu tháng này", "Revenue this month"), money(sellerState.monthlyRevenue)),
    renderStats(t("Sản phẩm sắp hết", "Low-stock products"), lowStockCount),
    renderStats(t("Điểm đánh giá trung bình", "Average rating"), averageRating)
  ].join("") : [
    renderStats(t("Đơn đã mua", "Purchases"), transactions.filter(item => Number(item.amount) > 0).length),
    renderStats(t("Chi tiêu tháng này", "Spent this month"), money(spend)),
    renderStats(t("Ngân sách tháng", "Monthly budget"), `${money(budget)}`, `${budgetRatio}% ${t("đã sử dụng", "used")}`),
    renderStats(t("Sản phẩm đã lưu", "Saved products"), Array.isArray(state.shopSavedIds) ? state.shopSavedIds.length : 0),
    renderStats(t("Link an toàn", "Safe links"), levels.safe),
    renderStats(t("Link nghi ngờ", "Suspicious links"), levels.warning),
    renderStats(t("Link nguy hiểm", "Dangerous links"), levels.danger)
  ].join("");

  const contact = seller ? (profile.contactName || name) : name;
  const information = seller ? [
    [t("Tên cửa hàng", "Store name"), esc(profile.storeName || "")],
    [t("Mô tả", "Description"), esc(profile.storeDescription || "")],
    [t("Người phụ trách", "Contact person"), esc(contact)],
    [t("Số điện thoại", "Phone number"), esc(shownPhone)],
    [t("Địa chỉ kho", "Warehouse address"), esc(profile.warehouseAddress || "")],
    [t("Ngành hàng chính", "Main category"), esc(profile.mainCategory || "")],
    [t("Ngày mở cửa hàng", "Store opening date"), formatDate(profile.openedAt)],
    [t("Vai trò", "Role"), role]
  ] : [
    [t("Họ và tên", "Full name"), esc(name)],
    [t("Số điện thoại", "Phone number"), esc(shownPhone)],
    [t("Địa chỉ giao hàng mặc định", "Default shipping address"), esc(profile.shippingAddress || "")],
    [t("Ngày tham gia", "Joined"), formatDate(account.createdAt)],
    [t("Vai trò", "Role"), role]
  ];
  const status = profileUiState.loading
    ? `<div class="profile-load-status" role="status">${t("Đang tải hồ sơ…", "Loading profile…")}</div>`
    : profileUiState.error
    ? `<div class="profile-load-status warning" role="status">${t("Không kết nối được hồ sơ máy chủ; đang hiển thị dữ liệu tạm từ phiên hiện tại.", "Could not reach the profile service; showing temporary data from this session.")} ${esc(profileUiState.error)} <button class="text-button" id="profileRetryButton" type="button">${t("Thử lại", "Retry")}</button></div>`
      : "";
  const editForm = profileUiState.editing ? `
    <form id="profileEditForm" class="profile-edit-form">
      <div class="profile-form-grid">
        <label>${t("Tên hiển thị", "Display name")}<input name="fullName" value="${esc(name)}" minlength="2" maxlength="80" required autocomplete="nickname"></label>
        <label>${t("Số điện thoại", "Phone number")}<input name="phone" type="tel" value="${esc(phone)}" maxlength="24" autocomplete="tel" pattern="[+0-9()\\s-]{7,24}"></label>
        <label class="profile-image-field">${seller ? t("Logo cửa hàng", "Store logo") : t("Ảnh đại diện", "Profile photo")}<input id="profileAvatarInput" type="file" accept="image/png,image/jpeg,image/webp"><small>${t("PNG, JPEG hoặc WebP, tối đa 1 MB", "PNG, JPEG or WebP, up to 1 MB")}</small></label>
        <input type="hidden" name="avatarData" value="${esc(profile.avatarData || "")}">
        ${seller ? `
          <label>${t("Tên cửa hàng", "Store name")}<input name="storeName" value="${esc(profile.storeName || "")}" maxlength="120"></label>
          <label>${t("Người phụ trách", "Contact person")}<input name="contactName" value="${esc(profile.contactName || name)}" maxlength="80"></label>
          <label>${t("Ngành hàng chính", "Main category")}<input name="mainCategory" value="${esc(profile.mainCategory || "")}" maxlength="100"></label>
          <label>${t("Ngày mở cửa hàng", "Store opening date")}<input name="openedAt" type="date" value="${esc(profile.openedAt || "")}"></label>
          <label class="profile-form-wide">${t("Mô tả cửa hàng", "Store description")}<textarea name="storeDescription" maxlength="500" rows="3">${esc(profile.storeDescription || "")}</textarea></label>
          <label class="profile-form-wide">${t("Địa chỉ kho", "Warehouse address")}<textarea name="warehouseAddress" maxlength="300" rows="2">${esc(profile.warehouseAddress || "")}</textarea></label>
        ` : `<label class="profile-form-wide">${t("Địa chỉ giao hàng mặc định", "Default shipping address")}<textarea name="shippingAddress" maxlength="300" rows="2">${esc(profile.shippingAddress || "")}</textarea></label>`}
      </div>
      <div class="profile-form-message" id="profileFormMessage" role="status" hidden></div>
      <div class="profile-form-actions"><button class="button button-primary" type="submit">${t("Lưu thay đổi", "Save changes")}</button><button class="button button-quiet" id="profileCancelButton" type="button">${t("Hủy", "Cancel")}</button></div>
    </form>` : "";
  const title = seller ? t("Trang cá nhân người bán", "Seller profile") : t("Trang cá nhân người mua", "Buyer profile");
  const editLabel = seller ? t("Chỉnh sửa thông tin cửa hàng", "Edit store information") : t("Chỉnh sửa thông tin", "Edit profile");

  return `${heading(t("HỒ SƠ TÀI KHOẢN", "ACCOUNT PROFILE"), title, t("Thông tin, quyền riêng tư và hoạt động được tổng hợp từ dữ liệu tài khoản hiện có.", "Profile, privacy and activity are based on data already in this account."), `<button class="button button-primary profile-edit-button" id="profileEditButton" type="button">${editLabel}</button>`)}
    ${status}
    <div class="profile-content-grid">
      <section class="panel profile-details-panel">
        <div class="profile-identity">
          <div class="profile-page-avatar">${avatar}</div>
          <div><h2>${esc(seller ? (profile.storeName || name) : name)}</h2><span class="account-role-chip">${role}</span></div>
        </div>
        <div class="profile-fields">${rows(information)}</div>
      </section>
      <section class="panel profile-stats-panel">
        <div class="panel-heading"><div><h2>${t("Thống kê hoạt động", "Activity statistics")}</h2><p>${seller ? t("Tổng hợp từ sản phẩm, đơn hàng và tài chính hiện có.", "Based on existing products, orders and finance data.") : t("Tổng hợp từ giao dịch, ngân sách, sản phẩm đã lưu và lịch sử kiểm tra.", "Based on transactions, budget, saved items and scan history.")}</p></div></div>
        <div class="profile-stat-grid">${stats}</div>
      </section>
    </div>
    ${editForm}`;
}

function settingsPage() {
  const prefs = state.preferences || { language: "vi", interfaceScale: 100, theme: "light" };
  const scale = Number(prefs.interfaceScale || 100);
  return `${heading("TÙY CHỈNH / PREFERENCES", "Cài đặt ứng dụng", "Tùy chỉnh ngôn ngữ, kích cỡ giao diện và cách hiển thị theo nhu cầu.")}
    <div class="app-settings-grid">
      <section class="panel app-setting-card language-setting-card">
        <div class="app-setting-heading"><div><h2>Ngôn ngữ & khu vực</h2><p>Chọn ngôn ngữ hiển thị cho toàn bộ ứng dụng</p></div><span class="app-setting-icon">文</span></div>
        <label class="setting-field-label" for="appLanguageSelect">NGÔN NGỮ ỨNG DỤNG</label>
        <div class="language-select-wrap"><span class="language-code">${prefs.language === "en" ? "EN" : "VN"}</span><select id="appLanguageSelect"><option value="vi" ${prefs.language === "vi" ? "selected" : ""}>Tiếng Việt</option><option value="en" ${prefs.language === "en" ? "selected" : ""}>English</option></select><span class="select-chevron">⌄</span></div>
        <small class="setting-help">Ngôn ngữ sẽ áp dụng cho menu, thông báo, trang tài khoản và các màn hình ứng dụng.</small>
      </section>

      <section class="panel app-setting-card scale-setting-card">
        <div class="app-setting-heading"><div><h2>Kích cỡ giao diện</h2><p>Điều chỉnh kích thước chữ và các thành phần trên màn hình</p></div><span class="app-setting-icon">Aa</span></div>
        <div class="scale-presets">
          <button type="button" class="scale-preset ${scale === 90 ? "selected" : ""}" data-scale-preset="90"><span class="scale-preview small">A a A</span><b>Nhỏ</b><small>90% · Gọn, hiển thị nhiều nội dung</small></button>
          <button type="button" class="scale-preset ${scale === 100 ? "selected" : ""}" data-scale-preset="100"><span class="scale-preview">A a A</span><b>Tiêu chuẩn</b><small>100% · Cân bằng, dễ quan sát</small></button>
          <button type="button" class="scale-preset ${scale === 110 ? "selected" : ""}" data-scale-preset="110"><span class="scale-preview large">A a A</span><b>Lớn</b><small>110% · Chữ lớn, dễ đọc từ xa</small></button>
        </div>
        <div class="scale-range-row"><label for="uiScaleRange">TỶ LỆ HIỂN THỊ</label><input id="uiScaleRange" type="range" min="90" max="110" step="5" value="${scale}"><strong id="uiScaleValue">${scale}%</strong></div>
      </section>

      <section class="panel app-setting-card theme-setting-card">
        <div class="app-setting-heading"><div><h2>Giao diện sáng / tối</h2><p>Chọn chế độ hiển thị phù hợp với môi trường làm việc</p></div><span class="app-setting-icon">◐</span></div>
        <div class="theme-options">
          <button type="button" class="theme-option ${prefs.theme === "light" ? "selected" : ""}" data-theme-choice="light"><span class="theme-preview light-preview"><i></i><b></b><em></em></span><span class="theme-option-text"><strong>☀ Sáng</strong><small>Nền trắng, chữ rõ ràng</small></span><span class="theme-selected">Đang chọn</span></button>
          <button type="button" class="theme-option ${prefs.theme === "dark" ? "selected" : ""}" data-theme-choice="dark"><span class="theme-preview dark-preview"><i></i><b></b><em></em></span><span class="theme-option-text"><strong>☾ Tối</strong><small>Nền tối, giảm độ chói</small></span><span class="theme-selected">Đang chọn</span></button>
        </div>
      </section>

      <section class="panel app-setting-card account-security-shortcut">
        <div class="app-setting-heading"><div><h2>Bảo mật tài khoản</h2><p>Quản lý mật khẩu và thông tin đăng nhập của bạn</p></div><span class="app-setting-icon">♙</span></div>
        <div class="setting-security-row"><div><strong>Đổi mật khẩu</strong><small>Thay đổi mật khẩu tài khoản hiện tại</small></div><button type="button" class="button button-secondary" data-go="account">Mở tài khoản & bảo mật →</button></div>
      </section>
    </div>`;
}

function accountPage() {
  const account = authSession.account || {};
  const roleLabel = account.role === "seller" ? "Người bán" : "Người mua";
  return `${heading("TÀI KHOẢN / ACCOUNT SECURITY", "Tài khoản & bảo mật", "Quản lý thông tin tài khoản và thay đổi mật khẩu đăng nhập.")}
    <div class="account-settings-layout">
      <section class="panel account-profile-panel">
        <div class="account-profile-top"><span class="account-profile-avatar">${esc(accountInitials(account.fullName || ""))}</span><div><h2>${esc(account.fullName || "Tài khoản")}</h2><p>Email chỉ dùng để đăng nhập</p><span class="account-role-chip">${roleLabel}</span></div></div>
        <div class="account-info-line"><span>Họ và tên</span><strong>${esc(account.fullName || "—")}</strong></div>
        <div class="account-info-line"><span>Email đăng nhập</span><strong>Riêng tư</strong></div>
        <div class="account-info-line"><span>Loại tài khoản</span><strong>${roleLabel}</strong></div>
        <div class="account-info-line"><span>Trạng thái phiên</span><strong class="account-session-status">Đang đăng nhập</strong></div>
      </section>
      <section class="panel password-change-panel">
        <div class="panel-heading"><div><h2>Đổi mật khẩu</h2><p>Nhập mật khẩu hiện tại, sau đó thiết lập mật khẩu mới.</p></div><span class="app-setting-icon">▣</span></div>
        <form id="changePasswordForm" class="password-change-form">
          <label>Mật khẩu hiện tại<input type="password" name="currentPassword" autocomplete="current-password" minlength="8" required placeholder="Nhập mật khẩu hiện tại"></label>
          <label>Mật khẩu mới<input type="password" name="newPassword" autocomplete="new-password" minlength="8" required placeholder="Tối thiểu 8 ký tự"></label>
          <label>Xác nhận mật khẩu mới<input type="password" name="confirmNewPassword" autocomplete="new-password" minlength="8" required placeholder="Nhập lại mật khẩu mới"></label>
          <div id="changePasswordMessage" class="auth-form-message" hidden></div>
          <button class="button button-primary" type="submit">Cập nhật mật khẩu</button>
        </form>
        <div class="password-security-note"><strong>▣ Bảo vệ tài khoản</strong><p>Mật khẩu được xác minh trên máy chủ và chỉ lưu dưới dạng hash PBKDF2; mật khẩu gốc không được lưu.</p></div>
      </section>
    </div>`;
}

function applyAppPreferences() {
  const prefs = state.preferences || {};
  const language = prefs.language === "en" ? "en" : "vi";
  const scale = Math.min(110, Math.max(90, Number(prefs.interfaceScale) || 100));
  const theme = prefs.theme === "dark" ? "dark" : "light";
  document.documentElement.lang = language;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.setProperty("--interface-zoom", String(scale / 100));
}

const APP_TRANSLATIONS = {
  "Tên hiển thị": "Display name", "Tên người khác có thể thấy": "Name others can see",
  "Trang cá nhân": "My profile", "Mở trang cá nhân": "Open profile", "Mở menu tài khoản": "Open account menu",
  "Họ tên cần từ 2 đến 80 ký tự.": "Full name must be 2 to 80 characters.",
  "Số điện thoại chưa đúng định dạng.": "The phone number format is invalid.",
  "Một hoặc nhiều trường vượt quá độ dài cho phép.": "One or more fields exceed the allowed length.",
  "Ảnh đại diện cần là PNG, JPEG hoặc WebP và nhỏ hơn 1 MB.": "The profile image must be PNG, JPEG or WebP and smaller than 1 MB.",
  "Ngày mở cửa hàng chưa đúng định dạng.": "The store opening date is invalid.",
  "Ảnh cần là PNG, JPEG hoặc WebP và nhỏ hơn 1 MB.": "Choose a PNG, JPEG or WebP image smaller than 1 MB.",
  "Ảnh đã sẵn sàng để lưu.": "The image is ready to save.",
  "Không thể đọc ảnh trên thiết bị này.": "The image could not be read on this device.",
  "Đang lưu hồ sơ…": "Saving profile…", "Đã lưu thông tin hồ sơ.": "Profile saved.",
  "KHÔNG GIAN CỦA BẠN": "YOUR WORKSPACE", "CỬA HÀNG": "STORE", "TÙY CHỈNH": "PREFERENCES",
  "Tổng quan": "Overview", "Tổng quan cửa hàng": "Store overview", "Shop": "Shop",
  "Trợ lý mua sắm AI": "AI Shopping Assistant", "Tài chính cá nhân": "Personal Finance",
  "Đơn mua": "My Orders", "Quản lý hàng hóa": "Product Management", "Quản lý đơn hàng": "Order Management",
  "Tài chính cửa hàng": "Store Finance", "Cài đặt": "Settings", "Tài khoản & bảo mật": "Account & security",
  "Không gian cá nhân": "Personal workspace", "Không gian cửa hàng": "Store workspace",
  "Trải nghiệm mua sắm an toàn": "Safer shopping experience", "Quản lý hoạt động kinh doanh": "Manage business operations",
  "Bạn đang được bảo vệ": "You are protected", "Luôn kiểm soát quyết định mua hàng": "Stay in control of your purchases",
  "Cửa hàng đang hoạt động": "Your store is active", "Theo dõi hàng hóa và đơn bán": "Track products and sales",
  "Người mua": "Buyer", "Người bán": "Seller", "Vai trò": "Role", "Trợ giúp": "Help", "Thông báo": "Notifications",
  "Đăng nhập tài khoản khác": "Sign in to another account", "Tạo tài khoản mới": "Create a new account", "Đăng xuất": "Sign out",
  "Quyền riêng tư": "Privacy", "Giao diện bản demo": "Demo interface", "Không gian người mua": "Buyer workspace", "Không gian người bán": "Seller workspace",
  "Cài đặt ứng dụng": "Application settings", "Tùy chỉnh ngôn ngữ, kích cỡ giao diện và cách hiển thị theo nhu cầu.": "Customize the language, interface size and appearance to suit your needs.",
  "Ngôn ngữ & khu vực": "Language & region", "Chọn ngôn ngữ hiển thị cho toàn bộ ứng dụng": "Choose the display language for the entire application",
  "NGÔN NGỮ ỨNG DỤNG": "APPLICATION LANGUAGE", "Tiếng Việt": "Vietnamese", "Ngôn ngữ sẽ áp dụng cho menu, thông báo, trang tài khoản và các màn hình ứng dụng.": "The selected language applies to menus, notifications, account pages and application screens.",
  "Kích cỡ giao diện": "Interface size", "Điều chỉnh kích thước chữ và các thành phần trên màn hình": "Adjust text and interface element sizes",
  "Nhỏ": "Small", "Tiêu chuẩn": "Standard", "Lớn": "Large", "90% · Gọn, hiển thị nhiều nội dung": "90% · Compact, fits more content", "100% · Cân bằng, dễ quan sát": "100% · Balanced and comfortable", "110% · Chữ lớn, dễ đọc từ xa": "110% · Larger text, easier to read",
  "TỶ LỆ HIỂN THỊ": "DISPLAY SCALE", "Giao diện sáng / tối": "Light / dark appearance", "Chọn chế độ hiển thị phù hợp với môi trường làm việc": "Choose an appearance that suits your workspace",
  "Sáng": "Light", "Tối": "Dark", "☀ Sáng": "☀ Light", "☾ Tối": "☾ Dark", "Nền trắng, chữ rõ ràng": "White background, clear text", "Nền tối, giảm độ chói": "Dark background, reduced glare", "Đang chọn": "Selected",
  "Bảo mật tài khoản": "Account security", "Quản lý mật khẩu và thông tin đăng nhập của bạn": "Manage your password and sign-in information",
  "Đổi mật khẩu": "Change password", "Thay đổi mật khẩu tài khoản hiện tại": "Change the password for your current account", "Mở tài khoản & bảo mật →": "Open account & security →",
  "Quản lý thông tin tài khoản và thay đổi mật khẩu đăng nhập.": "Manage your account information and change your sign-in password.",
  "Họ và tên": "Full name", "Email đăng nhập": "Sign-in email", "Loại tài khoản": "Account type", "Trạng thái phiên": "Session status", "Đang đăng nhập": "Signed in",
  "Nhập mật khẩu hiện tại": "Enter current password", "Mật khẩu hiện tại": "Current password", "Mật khẩu mới": "New password", "Xác nhận mật khẩu mới": "Confirm new password", "Tối thiểu 8 ký tự": "At least 8 characters", "Nhập lại mật khẩu mới": "Re-enter new password", "Cập nhật mật khẩu": "Update password",
  "Nhập mật khẩu hiện tại, sau đó thiết lập mật khẩu mới.": "Enter your current password, then set a new password.",
  "▣ Bảo vệ tài khoản": "▣ Account protection", "Mật khẩu được xác minh trên máy chủ và chỉ lưu dưới dạng hash PBKDF2; mật khẩu gốc không được lưu.": "Passwords are verified on the server and stored only as PBKDF2 hashes; the original password is not stored.",
  "Chào bạn, hôm nay bạn cần gì?": "Hello! What can we help you with today?", "Theo dõi tiền của bạn, quản lý các khoản chi và mua sắm an toàn.": "Track your money, manage spending and shop safely.",
  "Giao dịch gần đây": "Recent transactions", "Các khoản thu, chi mới nhất của bạn": "Your latest income and expenses", "Xem chi tiết →": "View details →",
  "Bạn muốn làm gì?": "What would you like to do?", "Truy cập nhanh các chức năng thường dùng": "Quick access to frequently used features",
  "Khám phá Shop": "Explore Shop", "Lướt xem sản phẩm từ nhiều cửa hàng": "Browse products from multiple stores", "Tìm sản phẩm bằng AI": "Find products with AI", "Mô tả nhu cầu hoặc tìm bằng hình ảnh": "Describe what you need or search by image", "Xem giỏ hàng": "View cart", "Kiểm tra sản phẩm bạn đã thêm": "Review the products you added", "Kiểm tra link trước khi mua": "Check a link before buying", "Dán link vào Trợ lý mua sắm AI để rà soát": "Paste a link into AI Shopping Assistant to review it",
  "Tài chính của bạn": "Your finances", "Các con số quan trọng trong chu kỳ tháng — không dùng biểu đồ gây rối mắt.": "Key figures for this monthly period — without distracting charts.", "Tổng tiền đang có": "Available balance", "Chi tiêu chu kỳ này": "Spending this period", "Số dư ngân sách còn lại": "Remaining budget", "So với chu kỳ trước": "Compared with previous period", "Chu kỳ trước": "Previous period", "Chu kỳ hiện tại": "Current period", "Chi tiêu đã giảm": "Spending decreased", "Chi tiêu đang tăng": "Spending is increasing", "Điều chỉnh ngân sách tháng": "Adjust monthly budget", "Lưu ngân sách": "Save budget", "Lịch sử thu chi": "Transaction history", "Các khoản phát sinh gần đây": "Recent transactions", "Ghi nhận một khoản chi": "Record an expense", "Ghi nhận khoản chi": "Record expense", "Nội dung": "Description", "Số tiền (VNĐ)": "Amount (VND)",
  "Lướt xem sản phẩm bạn yêu thích": "Browse products you may like", "Giỏ hàng của bạn": "Your cart", "Tiếp tục mua sắm": "Continue shopping", "Sản phẩm đã thêm": "Added products", "Tổng tiền tạm tính": "Estimated total", "Mua hàng": "Buy now",
  "Tìm món đồ phù hợp với bạn": "Find the right product for you", "Trò chuyện để tìm sản phẩm, gửi ảnh tham khảo và kiểm tra đường link trước khi mua.": "Chat to find products, upload reference images and check links before buying.", "Kiểm tra đường link": "Link checker", "Dán đường link sản phẩm": "Paste product link", "Kiểm tra": "Check", "Lịch sử kiểm tra link": "Link check history",
  "Doanh thu bán được": "Sales revenue", "Tổng chi phí bỏ ra": "Total costs", "Lợi nhuận tạm tính": "Estimated profit", "Tỷ suất lợi nhuận": "Profit margin", "Các khoản chi phí": "Expenses", "Kết quả kinh doanh": "Business results", "Cập nhật tài chính": "Update finances", "Cập nhật số liệu tài chính cửa hàng.": "Store financial data updated.",
  "Danh mục hàng hóa": "Product catalog", "Thêm mặt hàng": "Add product", "Chỉnh sửa mặt hàng": "Edit product", "Xóa mặt hàng": "Delete product", "Tồn kho": "Inventory", "Giá vốn": "Cost price", "Giá bán": "Sale price",
  "Đơn hàng của cửa hàng": "Store orders", "Danh sách đơn hàng": "Order list", "Khách hàng": "Customer", "Trạng thái": "Status", "Xác nhận": "Confirm", "Chờ xử lý": "Pending", "Đang giao": "Shipping", "Hoàn tất": "Completed",
  "Chào mừng bạn": "Welcome", "Email": "Email", "Loại tài khoản": "Account type", "Nhập lại mật khẩu": "Re-enter password", "Đăng nhập để tiếp tục vào không gian của mình": "Sign in to continue to your workspace", "Đăng nhập": "Sign in", "Tạo tài khoản": "Create account", "Mật khẩu": "Password", "Nhập mật khẩu": "Enter password", "Tạo tài khoản và tiếp tục": "Create account and continue", "Đã có tài khoản?": "Already have an account?", "Chưa có tài khoản?": "Don't have an account?", "Tạo tài khoản mới": "Create a new account", "Hãy đăng nhập lại để tiếp tục.": "Please sign in again to continue.", "Mật khẩu mới cần có ít nhất 8 ký tự.": "The new password must be at least 8 characters.", "Mật khẩu mới và phần xác nhận không khớp.": "The new password and confirmation do not match.", "Mật khẩu mới phải khác mật khẩu hiện tại.": "The new password must be different from the current password.", "Không tìm thấy tài khoản đang đăng nhập.": "The signed-in account could not be found.", "Mật khẩu hiện tại không chính xác.": "The current password is incorrect.", "Đổi mật khẩu thành công. Lần đăng nhập tiếp theo hãy sử dụng mật khẩu mới.": "Password changed successfully. Use the new password the next time you sign in.", "Không thể đổi mật khẩu. Vui lòng thử lại.": "Unable to change password. Please try again."
};
Object.assign(APP_TRANSLATIONS, {
  "TRỢ LÝ AI": "AI ASSISTANT",
  "Phân tích thị trường": "Market insights",
  "Trợ lý phân tích thị trường": "Market intelligence assistant",
  "AI SELLER INTELLIGENCE / PHÂN TÍCH THỊ TRƯỜNG": "AI SELLER INTELLIGENCE / MARKET INSIGHTS",
  "Hiểu nhóm hàng, thương hiệu và nhu cầu đang nổi bật để đưa ra quyết định nhập hàng và phát triển danh mục.": "Understand product categories, brands and emerging demand to guide purchasing and assortment decisions.",
  "Phạm vi dữ liệu hiện tại": "Current data scope",
  "Các chỉ số bên dưới là dữ liệu mẫu để minh họa cách phân tích. Hệ thống chưa kết nối dữ liệu đơn hàng thực, dữ liệu khách hàng hoặc dữ liệu thị trường từ các sàn.": "The indicators below are sample data illustrating the analysis. The system is not yet connected to real orders, customer data or marketplace data.",
  "Nhóm hàng có nhu cầu cao": "Highest-demand category",
  "Thương hiệu nổi bật": "Notable brand",
  "Nhóm tăng nhanh": "Fastest-growing category",
  "Gợi ý cần xem xét": "Recommendations to review",
  "Khách hàng quan tâm lĩnh vực nào?": "Which categories are customers interested in?",
  "Tỷ trọng đơn hàng theo nhóm sản phẩm · ": "Order share by product category · ",
  "Nhóm hàng": "Categories",
  "Thương hiệu được quan tâm": "Brands receiving attention",
  "Phân bố nhu cầu theo thương hiệu trong bộ dữ liệu mẫu": "Demand by brand in the sample dataset",
  "Thương hiệu": "Brands",
  "Gợi ý hành động cho cửa hàng": "Action recommendations for your store",
  "Tham khảo trước khi quyết định nhập thêm hoặc thay đổi danh mục": "Review before restocking or changing your assortment",
  "Đề xuất tham khảo": "Suggested actions",
  "AI Market Assistant": "AI Market Assistant",
  "Trợ lý tư vấn nhập hàng và danh mục kinh doanh": "Assistant for inventory purchasing and assortment planning",
  "Nhóm hàng nào đang có nhu cầu cao nhất?": "Which product category has the highest demand?",
  "Thương hiệu nào nên cân nhắc nhập thêm?": "Which brands should I consider restocking?",
  "Mặt hàng nào nên cân nhắc ngừng bán?": "Which products should I consider discontinuing?",
  "Gợi ý kế hoạch nhập hàng cho cửa hàng nhỏ với vốn hạn chế.": "Suggest a restocking plan for a small store with limited capital.",
  "Hỏi AI về đề xuất này →": "Ask AI about this suggestion →",
  "Hỏi về xu hướng mua hàng, thương hiệu hoặc nhập hàng...": "Ask about purchase trends, brands or restocking...",
  "Dữ liệu minh họa": "Sample data",
  "Tăng": "Growing",
  "Ổn định": "Stable",
  "Giảm nhẹ": "Slight decline",
  "Thử nhập lô nhỏ": "Test with a small batch",
  "Phát triển tiếp": "Develop further",
  "Cân nhắc nhập thêm": "Review before restocking",
  "Rà soát, cân nhắc tiếp tục bán": "Review whether to keep selling",
  "Điện tử & phụ kiện": "Electronics & accessories",
  "Điện tử & gia dụng": "Electronics & home appliances",
  "Gia dụng thông minh": "Smart home & living",
  "Chăm sóc cá nhân": "Personal care",
  "Thời trang & phụ kiện": "Fashion & accessories",
  "Học tập & văn phòng": "Study & office",
  "Phụ kiện sạc & âm thanh": "Charging & audio accessories",
  "Thiết bị âm thanh": "Audio devices",
  "Phụ kiện máy tính": "Computer accessories",
  "Nguyễn Văn B": "Nguyen V. B",
  "Lê Thị C": "Le T. C",
  "Phạm Quốc D": "Pham Q. D",
  "KHÔNG GIAN NGƯỜI MUA": "BUYER WORKSPACE", "KHÔNG GIAN NGƯỜI BÁN": "SELLER WORKSPACE",
  "Tài chính cá nhân": "Personal finance", "Giỏ hàng & đơn mua": "Cart & orders",
  "Dành cho bạn": "For you", "Nhiều cửa hàng · Nhiều nền tảng": "Multiple stores · Multiple platforms",
  "Khám phá nhiều mặt hàng từ các cửa hàng và nền tảng khác nhau trong cùng một nơi.": "Discover products from different stores and marketplaces in one place.",
  "Tất cả": "All", "Điện tử": "Electronics", "Phụ kiện": "Accessories", "Gia dụng": "Home & living", "Thời trang": "Fashion", "Học tập": "Study",
  "Sắp xếp theo": "Sort by", "Gợi ý cho bạn": "Recommended", "Bán chạy": "Best sellers", "Đánh giá cao": "Top rated", "Giá thấp đến cao": "Price: low to high", "Giá cao đến thấp": "Price: high to low",
  "Tìm kiếm sản phẩm": "Search products", "Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa hoặc danh mục khác.": "No matching products. Try another keyword or category.",
  "Giỏ hàng": "Cart", "Thêm vào giỏ hàng": "Add to cart", "Mua hàng": "Buy now", "Đã lưu sản phẩm vào danh sách yêu thích.": "Product added to favorites.", "Đã bỏ sản phẩm khỏi mục đã lưu.": "Product removed from favorites.",
  "Tìm sản phẩm phù hợp với bạn": "Find products that suit you", "Tìm kiếm sản phẩm bằng mô tả hoặc hình ảnh": "Search for products by description or image", "Tải ảnh sản phẩm": "Upload a product image", "Chọn ảnh": "Choose image", "Gửi": "Send",
  "Gợi ý tìm kiếm": "Search suggestions", "Mở trang tìm kiếm": "Open search page", "Lịch sử tìm kiếm": "Search history", "Lịch sử kiểm tra gần đây": "Recent link checks",
  "Tài chính của bạn": "Your finances", "Tài chính cửa hàng": "Store finances", "Doanh thu, chi phí & lợi nhuận": "Revenue, costs & profit", "Theo dõi tiền bán được, khoản đã bỏ ra và lợi nhuận tạm tính trong kỳ.": "Track sales revenue, expenses and estimated profit for the current period.",
  "Tổng giá trị hàng đã bán": "Total value of goods sold", "Giá vốn + chi phí vận hành": "Cost of goods + operating expenses", "Lợi nhuận / doanh thu": "Profit / revenue", "Chi phí nhập hàng / giá vốn": "Inventory purchase cost / cost of goods", "Chi phí vận hành": "Operating expenses", "Tổng chi phí": "Total expenses", "Trừ chi phí": "Less expenses", "Lợi nhuận": "Profit",
  "Cập nhật chi phí cửa hàng": "Update store expenses", "Điều chỉnh số liệu mẫu để xem lợi nhuận thay đổi": "Adjust sample figures to see how profit changes", "Doanh thu bán được (VNĐ)": "Sales revenue (VND)", "Chi phí nhập hàng / giá vốn (VNĐ)": "Inventory cost / cost of goods (VND)", "Chi phí vận hành (VNĐ)": "Operating expenses (VND)",
  "Tổng quan cửa hàng": "Store overview", "Theo dõi doanh thu, chi phí và lợi nhuận để kiểm soát hoạt động kinh doanh.": "Track revenue, expenses and profit to manage your business.", "Quản lý hàng hóa": "Manage products", "Hàng hóa cần chú ý": "Products needing attention", "Các mặt hàng sắp hết số lượng": "Products running low on stock", "Đơn hàng mới": "New orders", "Những đơn cần cửa hàng xử lý": "Orders that need store attention", "Xem danh mục →": "View catalog →", "Tất cả →": "View all →",
  "Danh mục sản phẩm": "Product catalog", "Danh mục hàng hóa của cửa hàng": "Store product catalog", "Thêm mặt hàng mới": "Add a new product", "Nhập thông tin sản phẩm và chi phí nhập hàng": "Enter product details and purchase cost", "Tên mặt hàng": "Product name", "Danh mục": "Category", "Giá nhập (VNĐ)": "Purchase price (VND)", "Giá bán (VNĐ)": "Sale price (VND)", "Số lượng tồn kho": "Stock quantity", "Mã hàng (SKU)": "Product code (SKU)", "Mô tả ngắn": "Short description", "Thêm vào danh mục": "Add to catalog", "Lưu thay đổi": "Save changes", "Hủy": "Cancel", "Sửa": "Edit", "Xóa": "Delete",
  "Tổng đơn trong danh sách": "Total listed orders", "Đơn mẫu đang hiển thị": "Sample orders shown", "Cần kiểm tra và xác nhận": "Needs review and confirmation", "Đang vận chuyển đến khách": "Being delivered to customer", "Theo dõi yêu cầu mua, xác nhận và cập nhật trạng thái xử lý.": "Track purchase requests, confirm orders and update fulfillment status.", "MÃ ĐƠN": "ORDER ID", "KHÁCH HÀNG": "CUSTOMER", "SẢN PHẨM": "PRODUCT", "GIÁ TRỊ": "ORDER TOTAL", "NGÀY ĐẶT": "ORDER DATE", "THAO TÁC": "ACTIONS", "Đã cập nhật": "Updated",
  "Tài khoản & bảo mật": "Account & security", "Bảo mật đang được bật": "Security is enabled", "Đã bật": "Enabled", "Đang tắt": "Disabled", "Đã lưu": "Saved", "Cập nhật thành công": "Updated successfully",
  "Mật khẩu mới cần có ít nhất 8 ký tự.": "The new password must be at least 8 characters.", "Mật khẩu mới và phần xác nhận không khớp.": "The new password and confirmation do not match.", "Mật khẩu mới phải khác mật khẩu hiện tại.": "The new password must be different from the current password.", "Không tìm thấy tài khoản đang đăng nhập.": "The signed-in account could not be found.", "Mật khẩu hiện tại không chính xác.": "The current password is incorrect.", "Đổi mật khẩu thành công. Lần đăng nhập tiếp theo hãy sử dụng mật khẩu mới.": "Password changed successfully. Use the new password the next time you sign in.", "Không thể đổi mật khẩu. Vui lòng thử lại.": "Unable to change password. Please try again.",
  "Mua sắm và kinh doanh": "Shopping and business", "an tâm hơn mỗi ngày.": "with greater peace of mind.", "Mỗi lần mở lại trang web, bạn sẽ cần đăng nhập lại. Không lưu trạng thái đăng nhập trên thiết bị sau khi thoát.": "You must sign in again each time you reopen the app. Your signed-in state is not kept after leaving.",
  "Tài khoản riêng cho người mua và người bán": "Separate accounts for buyers and sellers", "Yêu cầu đăng nhập lại sau khi mở ứng dụng": "Sign-in required each time the app opens", "Dữ liệu demo được phân tách theo tài khoản trên trình duyệt": "Demo data is separated by account in this browser",
  "Trợ lý mua sắm và an toàn": "Shopping and safety assistant", "Quét rủi ro lừa đảo": "Fraud risk scan", "Phân tích link hoặc nội dung đáng ngờ trước khi phản hồi.": "Check suspicious links or messages before responding.", "Bạn muốn kiểm tra gì?": "What would you like to check?", "Tin nhắn / nội dung": "Message / text", "Ảnh chụp đơn hàng hoặc tin nhắn": "Order or message screenshot", "Dán phần chữ đã trích xuất từ ảnh để phân tích.": "Paste the text extracted from the image to analyze it.", "Dán nội dung cần phân tích": "Paste content to analyze", "Dán tin nhắn, đường link hoặc nội dung đáng ngờ...": "Paste a message, link or suspicious content...", "Chọn ảnh để xem trước": "Choose an image to preview", "Ảnh được chọn để quét": "Selected image for review", "Nội dung đã trích xuất từ ảnh": "Text extracted from image", "Dán phần chữ đã OCR. Hãy che số điện thoại, email và số tài khoản trước khi gửi.": "Paste OCR text. Mask phone numbers, email addresses and account numbers before sending.", "Ảnh chỉ xem trên thiết bị và không được tải lên. Chức năng OCR tự động chưa được tích hợp.": "The image stays on this device and is not uploaded. Automatic OCR is not available yet.", "Phân tích rủi ro": "Analyze risk", "Phân tích nội dung ảnh": "Analyze image text", "Phân tích tin nhắn": "Analyze message", "Kiểm tra đường link": "Check link", "Mức độ rủi ro": "RISK LEVEL", "Vì sao có điểm này?": "Why this score?", "Nên làm gì?": "What should I do?", "Đánh giá hiện dùng bộ quy tắc trên máy chủ.": "This result currently uses server side rules.", "Lịch sử quét rủi ro": "Risk scan history", "Các lần quét gần đây của tài khoản này": "Recent scans for this account", "Lịch sử quét sẽ xuất hiện tại đây sau lần phân tích đầu tiên.": "Your scans will appear here after the first analysis.", "Chưa có nội dung nào được quét.": "No content has been scanned yet.", "Đường link": "Link", "Ảnh chụp": "Screenshot", "Đã quét": "Scanned", "Đang phân tích nội dung…": "Analyzing content…", "Hãy dán phần chữ đã trích xuất từ ảnh để phân tích.": "Paste the text extracted from the image to analyze it.", "Hãy nhập nội dung cần phân tích.": "Enter content to analyze.", "Chọn ảnh hợp lệ có dung lượng tối đa 8 MB.": "Choose a valid image no larger than 8 MB.", "Không thể mở ảnh trên thiết bị này.": "This image could not be opened on this device.", "Không tải được lịch sử quét:": "Could not load scan history:",
  "Email chưa đúng định dạng.": "The email format is invalid.", "Vui lòng nhập họ tên hợp lệ.": "Please enter a valid full name.", "Mật khẩu cần có ít nhất 8 ký tự.": "Password must be at least 8 characters.", "Hai lần nhập mật khẩu không khớp.": "The passwords do not match.", "Mật khẩu không chính xác. Vui lòng thử lại.": "Incorrect password. Please try again.", "Không tìm thấy tài khoản này trên trình duyệt. Kiểm tra email hoặc tạo tài khoản mới.": "This account was not found in this browser. Check the email or create a new account.",
  "Đã thêm mặt hàng mới vào danh mục.": "New product added to the catalog.", "Đã cập nhật thông tin mặt hàng.": "Product details updated.", "Đã xóa mặt hàng khỏi danh mục.": "Product removed from the catalog.", "Đã cập nhật số liệu tài chính cửa hàng.": "Store financial data updated."
});

const APP_TRANSLATIONS_REVERSE = Object.fromEntries(Object.entries(APP_TRANSLATIONS).map(([vi, en]) => [en, vi]));

function applyTranslations() {
  const language = state.preferences?.language === "en" ? "en" : "vi";
  const dictionary = language === "en" ? APP_TRANSLATIONS : APP_TRANSLATIONS_REVERSE;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    const original = node.nodeValue;
    const trimmed = original.trim();
    if (!trimmed) return;
    if (dictionary[trimmed]) {
      node.nodeValue = original.replace(trimmed, dictionary[trimmed]);
    }
  });
  const attrTranslations = language === "en" ? APP_TRANSLATIONS : APP_TRANSLATIONS_REVERSE;
  document.querySelectorAll("input[placeholder], textarea[placeholder], button[title], button[aria-label], select[aria-label]").forEach(element => {
    ["placeholder", "title", "aria-label"].forEach(attribute => {
      const value = element.getAttribute(attribute);
      if (value && attrTranslations[value]) element.setAttribute(attribute, attrTranslations[value]);
    });
  });
}

function setAccountFormMessage(message, isError = true) {
  const node = document.getElementById("changePasswordMessage");
  if (!node) return;
  node.textContent = message;
  node.className = `auth-form-message ${isError ? "error" : "success"}`;
  node.hidden = false;
  applyTranslations();
}

async function handlePasswordChange(form) {
  const data = new FormData(form);
  const currentPassword = String(data.get("currentPassword") || "");
  const newPassword = String(data.get("newPassword") || "");
  const confirmPassword = String(data.get("confirmNewPassword") || "");

  if (newPassword.length < 8) return setAccountFormMessage("Mật khẩu mới cần có ít nhất 8 ký tự.");
  if (newPassword !== confirmPassword) return setAccountFormMessage("Mật khẩu mới và phần xác nhận không khớp.");
  if (currentPassword === newPassword) return setAccountFormMessage("Mật khẩu mới phải khác mật khẩu hiện tại.");

  const email = authSession.account?.email?.toLowerCase();
  const accounts = getAccounts();
  const index = accounts.findIndex(account => account.email.toLowerCase() === email);
  if (index < 0) return setAccountFormMessage("Không tìm thấy tài khoản đang đăng nhập.");

  const account = accounts[index];
  try {
    const currentHash = await derivePasswordHash(currentPassword, base64ToBytes(account.salt));
    if (!constantTimeEqual(currentHash, account.passwordHash)) {
      return setAccountFormMessage("Mật khẩu hiện tại không chính xác.");
    }

    const newSalt = crypto.getRandomValues(new Uint8Array(16));
    const newHash = await derivePasswordHash(newPassword, newSalt);
    accounts[index] = {
      ...account,
      salt: bytesToBase64(newSalt),
      passwordHash: newHash,
      passwordUpdatedAt: new Date().toISOString()
    };
    saveAccounts(accounts);
    form.reset();
    setAccountFormMessage("Đổi mật khẩu thành công. Lần đăng nhập tiếp theo hãy sử dụng mật khẩu mới.", false);
  } catch (error) {
    setAccountFormMessage(error.message || "Không thể đổi mật khẩu. Vui lòng thử lại.");
  }
}

function render() {
  const pageMap = state.role === "buyer"
    ? { overview: buyerOverview, shop: shopPage, shopping: shoppingPage, finance: buyerFinance, orders: buyerOrders, settings: settingsPage, account: accountPage, profile: profilePage }
    : { overview: sellerOverview, inventory: inventoryPage, orders: sellerOrders, finance: sellerFinance, insights: sellerInsightsPage, settings: settingsPage, account: accountPage, profile: profilePage };

  if (!pageMap[state.page]) state.page = "overview";
  renderSidebar();
  document.getElementById("content").innerHTML = pageMap[state.page]();
  document.getElementById("breadcrumbCurrent").textContent = titles()[state.page];
  if (state.role === "buyer" && state.page === "shopping") {
    document.querySelectorAll("[data-marketplace]").forEach(link => {
      link.href = marketplaceSearchUrl(link.dataset.marketplace, state.shoppingQuery || "san pham");
    });
  }
  document.getElementById("sidebar").classList.remove("mobile-open");
  applyAppPreferences();
  applyTranslations();
  saveState();
}

function toast(message, error = false) {
  const region = document.getElementById("toastRegion");
  const node = document.createElement("div");
  node.className = `toast ${error ? "error" : ""}`;
  node.textContent = message;
  region.appendChild(node);
  window.setTimeout(() => node.remove(), 3200);
}

function go(page) {
  if (!titles()[page]) return;
  state.page = page;
  state.editingProductId = null;
  render();
  if (page === "profile") window.loadPrivacyProfile?.();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showModal(title, text, summary, onConfirm, confirmText = "Tôi xác nhận") {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalText").textContent = text;
  document.getElementById("modalSummary").textContent = summary;
  document.getElementById("modalConfirm").textContent = confirmText;
  const backdrop = document.getElementById("modalBackdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.getElementById("modalConfirm").onclick = () => {
    closeModal();
    if (typeof onConfirm === "function") onConfirm();
  };
}

function closeModal() {
  const backdrop = document.getElementById("modalBackdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

function marketplaceSearchUrl(platform, query) {
  const q = encodeURIComponent(query.trim());
  const urls = {
    shopee: `https://shopee.vn/search?keyword=${q}`,
    tiktok: `https://www.tiktok.com/search?q=${q}`,
    lazada: `https://www.lazada.vn/catalog/?q=${q}`,
    tiki: `https://tiki.vn/search?q=${q}`
  };
  return urls[platform] || "#";
}

function findSearchTerms(text) {
  return text
    .replace(/^(mình|tôi|em|anh|chị)?\s*(muốn|cần|tìm|mua|kiếm)\s*/i, "")
    .replace(/(giúp mình|giúp tôi|nhé|với|ạ)$/i, "")
    .trim() || text.trim();
}

function sendShoppingMessage(text) {
  const query = text.trim();
  if (!query) return;
  state.chatMessages.push({ from: "user", text: query });
  const terms = findSearchTerms(query);
  state.shoppingQuery = terms;
  state.chatMessages.push({
    from: "ai",
    text: `Mình đã hiểu nhu cầu: “${terms}”. Bạn có thể mở kết quả tìm kiếm trên các sàn bên cạnh. Trong bản hiện tại, mình chưa lấy được giá, tồn kho hoặc đánh giá gian hàng theo thời gian thực; hãy kiểm tra người bán, phí vận chuyển và chính sách đổi trả trước khi mua.`
  });
  render();
}

function renderLinkResult(result) {
  const host = document.getElementById("linkCheckResult");
  if (!host) return;
  const icon = { normal: "✓", warning: "!", high: "⚠", invalid: "×" }[result.level] || "!";
  host.className = `link-result visible ${result.level}`;
  host.innerHTML = `
    <div class="result-header"><span class="result-icon">${icon}</span><div><b>${esc(result.title)}</b><small>${esc(result.subtitle)}</small></div></div>
    ${result.hostname ? `<div class="result-domain"><span>Tên miền</span><strong>${esc(result.hostname)}</strong></div>` : ""}
    <ul>${(result.findings || []).map(item => `<li>${esc(item)}</li>`).join("")}</ul>
    <p class="result-disclaimer">Kết quả chỉ sàng lọc cấu trúc URL, không xác nhận website an toàn tuyệt đối hoặc uy tín của người bán. Chưa kết nối cơ sở dữ liệu chống lừa đảo.</p>`;
}

function analyzeLink(input) {
  const raw = input.trim();
  const invalid = (title, subtitle, findings = []) => ({ level: "invalid", title, subtitle, findings });
  if (!raw) return invalid("Bạn chưa nhập đường link", "Dán URL cần kiểm tra vào ô phía trên.");
  if (raw.length > 2048) return invalid("Đường link quá dài", "Vui lòng kiểm tra lại địa chỉ.");
  if (!/^https?:\/\//i.test(raw)) return invalid("Đường link chưa hợp lệ", "URL phải bắt đầu bằng https:// hoặc http://.", ["Ví dụ: https://example.com/san-pham"]);

  let url;
  try { url = new URL(raw); } catch { return invalid("Không đọc được đường link", "URL không đúng định dạng."); }
  if (!(["http:", "https:"].includes(url.protocol))) return invalid("Giao thức không được hỗ trợ", "Chỉ nhận HTTP hoặc HTTPS.");

  const host = url.hostname.toLowerCase();
  const findings = [];
  let level = "normal";
  const shorteners = ["bit.ly", "tinyurl.com", "t.co", "cutt.ly", "rebrand.ly", "shorturl.at", "is.gd", "ow.ly", "buff.ly", "rb.gy"];
  if (url.username || url.password) {
    findings.push("URL chứa thông tin đăng nhập trong địa chỉ. Không nên sử dụng link này.");
    level = "high";
  }
  if (url.protocol === "http:") {
    findings.push("Website dùng HTTP, không có mã hóa TLS như HTTPS.");
    if (level !== "high") level = "warning";
  } else {
    findings.push("URL dùng HTTPS; điều này không tự chứng minh website đáng tin cậy.");
  }
  if (shorteners.includes(host)) {
    findings.push("Đây là link rút gọn, đích đến thật đang bị ẩn.");
    if (level !== "high") level = "warning";
  }
  if (host.split(".").some(part => part.startsWith("xn--"))) {
    findings.push("Tên miền có thành phần Punycode, cần kiểm tra nguy cơ giả mạo ký tự.");
    if (level !== "high") level = "warning";
  }
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(host) || host === "localhost" || host.endsWith(".local")) {
    findings.push("Địa chỉ dùng IP hoặc máy chủ nội bộ thay vì tên miền thương mại thông thường.");
    if (level !== "high") level = "warning";
  }
  const redirectKeys = ["url", "redirect", "redirect_url", "next", "target", "dest", "destination", "continue", "return"];
  for (const [key, value] of url.searchParams.entries()) {
    if (!redirectKeys.includes(key.toLowerCase())) continue;
    try {
      const target = new URL(value, url.origin);
      if (target.hostname !== host) {
        findings.push("URL có tham số chuyển hướng sang tên miền khác.");
        if (level !== "high") level = "warning";
        break;
      }
    } catch {
      findings.push("URL có tham số chuyển hướng khó xác minh.");
      if (level !== "high") level = "warning";
      break;
    }
  }
  const titlesByLevel = {
    normal: ["Chưa thấy dấu hiệu bất thường cơ bản", "Chỉ phân tích cấu trúc URL, chưa xác minh danh tiếng website."],
    warning: ["Cần thận trọng với đường link này", "Có một hoặc nhiều dấu hiệu cần kiểm tra thêm."],
    high: ["Phát hiện dấu hiệu rủi ro cao", "Không nên truy cập hoặc nhập thông tin cá nhân." ]
  };
  return { level, title: titlesByLevel[level][0], subtitle: titlesByLevel[level][1], hostname: host, findings };
}

function updateInventorySearch(query) {
  const body = document.getElementById("inventoryRows");
  if (!body) return;
  const q = query.toLowerCase();
  const filtered = state.seller.products.filter(p => `${p.name} ${p.category} ${p.sku}`.toLowerCase().includes(q));
  const periodDays = Number(state.seller.inventoryPeriod) || 30;
  body.innerHTML = filtered.length ? filtered.map(p => productRow(p, periodDays)).join("") : `<tr><td colspan="8"><div class="empty-state">Không tìm thấy mặt hàng phù hợp.</div></td></tr>`;
}

// ----------------- Event handling -----------------
document.addEventListener("click", event => {
  const visibilityButton = event.target.closest("[data-money-visibility]");
  if (visibilityButton) {
    const key = visibilityButton.dataset.moneyVisibility;
    if (hiddenBuyerStats.has(key)) hiddenBuyerStats.delete(key);
    else hiddenBuyerStats.add(key);
    render();
    document.querySelector(`[data-money-visibility="${key}"]`)?.focus();
    return;
  }
  if (event.target.closest("#profileEditButton")) {
    profileUiState.editing = true;
    render();
    document.querySelector("#profileEditForm input[name='fullName']")?.focus();
    return;
  }
  if (event.target.closest("#profileCancelButton")) {
    profileUiState.editing = false;
    profileUiState.error = "";
    render();
    return;
  }
  if (event.target.closest("#profileRetryButton")) {
    window.loadPrivacyProfile?.(true);
    return;
  }

  if (event.target.closest("#pfSpendNotMe")) {
    const item = state.pendingBuyerSpend;
    if (item) state.buyer.flaggedTransactions.unshift({ ...item, date: new Date().toLocaleString("vi-VN") });
    state.pendingBuyerSpend = null;
    closeModal();
    saveState();
    toast("Đã ghi nhận khoản chi cần kiểm tra. Nếu đây là giao dịch thật, hãy liên hệ ngân hàng.", true);
    return;
  }
  if (event.target.closest("#pfSpendYes")) { showSpendAuthChoice(); return; }
  if (event.target.closest("#pfAuthPassword")) { showSpendPassword(); return; }
  if (event.target.closest("#pfAuthFace")) { showSpendFaceDemo(); return; }
  if (event.target.closest("#pfFaceDemoConfirm")) { completePendingBuyerSpend(); return; }

  const pageButton = event.target.closest("[data-page], [data-go]");
  if (pageButton) {
    const page = pageButton.dataset.page || pageButton.dataset.go;
    go(page);
    return;
  }

  const editButton = event.target.closest("[data-edit-product]");
  if (editButton) {
    state.editingProductId = Number(editButton.dataset.editProduct);
    state.showProductForm = false;
    render();
    return;
  }

  const restockButton = event.target.closest("[data-restock-product]");
  if (restockButton) {
    const id = Number(restockButton.dataset.restockProduct);
    const product = state.seller.products.find(item => item.id === id);
    if (!product) return;
    setCustomModal(`
      <button class="modal-close" id="modalClose" type="button" aria-label="Đóng">×</button>
      <div class="modal-icon">＋</div>
      <div class="eyebrow">NHẬP KHO</div>
      <h2>Ghi nhận nhập thêm hàng</h2>
      <p>${esc(product.name)} · Tồn hiện tại: ${product.stock} sản phẩm</p>
      <form id="restockProductForm" data-product-id="${product.id}">
        <label class="restock-modal-label">Số lượng nhập thêm<input id="restockQuantity" name="quantity" type="number" min="1" max="1000000" step="1" required placeholder="Nhập số lượng"></label>
        <div class="modal-actions"><button class="button button-quiet" type="button" id="modalCancel">Hủy</button><button class="button button-primary" type="submit">Xác nhận nhập kho</button></div>
      </form>
    `);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-product]");
  if (deleteButton) {
    const id = Number(deleteButton.dataset.deleteProduct);
    const product = state.seller.products.find(p => p.id === id);
    if (!product) return;
    showModal("Xóa mặt hàng?", "Mặt hàng sẽ bị xóa khỏi danh mục demo của cửa hàng.", `${product.name} · Tồn kho: ${product.stock}`, () => {
      state.seller.products = state.seller.products.filter(p => p.id !== id);
      state.editingProductId = null;
      render();
      toast("Đã xóa mặt hàng khỏi danh mục.");
    }, "Xóa mặt hàng");
    return;
  }

  if (event.target.closest("#toggleProductForm")) {
    state.showProductForm = !state.showProductForm;
    state.editingProductId = null;
    render();
    return;
  }

  if (event.target.closest("[data-cancel-edit]")) {
    state.editingProductId = null;
    state.showProductForm = false;
    render();
    return;
  }

  const acceptButton = event.target.closest("[data-accept-order]");
  if (acceptButton) {
    const order = state.seller.orders.find(o => o.id === acceptButton.dataset.acceptOrder);
    if (!order) return;
    showModal("Xác nhận đơn hàng", "Bạn xác nhận cửa hàng sẽ tiếp nhận và xử lý đơn này?", `${order.id} · ${order.customer} · ${money(order.total)}`, () => {
      order.status = "Đang xử lý";
      state.seller.ordersPending = Math.max(0, state.seller.ordersPending - 1);
      render();
      toast("Đã cập nhật trạng thái đơn hàng.");
    }, "Xác nhận đơn");
    return;
  }

  const addToCartButton = event.target.closest("[data-shop-add]");
  if (addToCartButton) {
    addShopProductToCart(addToCartButton.dataset.shopAdd);
    return;
  }

  const removeCartButton = event.target.closest("[data-cart-remove]");
  if (removeCartButton) {
    const index = Number(removeCartButton.dataset.cartRemove);
    if (Number.isInteger(index) && state.cart[index]) {
      const [removed] = state.cart.splice(index, 1);
      saveState();
      render();
      toast(`Đã xóa “${removed.name}” khỏi giỏ hàng.`);
    }
    return;
  }

  const shopCategoryButton = event.target.closest("[data-shop-category]");
  if (shopCategoryButton) {
    state.shopCategory = shopCategoryButton.dataset.shopCategory;
    render();
    return;
  }

  const shopSaveButton = event.target.closest("[data-shop-save]");
  if (shopSaveButton) {
    const productId = shopSaveButton.dataset.shopSave;
    const saved = state.shopSavedIds.includes(productId);
    state.shopSavedIds = saved
      ? state.shopSavedIds.filter(id => id !== productId)
      : [...state.shopSavedIds, productId];
    saveState();
    render();
    toast(saved ? "Đã bỏ sản phẩm khỏi mục đã lưu." : "Đã lưu sản phẩm vào danh sách yêu thích.");
    return;
  }

  const prompt = event.target.closest("[data-prompt]");
  if (prompt) {
    sendShoppingMessage(prompt.dataset.prompt);
    return;
  }

  if (event.target.closest("#modalClose") || event.target.closest("#modalCancel") || event.target.id === "modalBackdrop") {
    closeModal();
  }
});

document.addEventListener("change", event => {
  if (event.target.id !== "profileAvatarInput") return;
  const file = event.target.files?.[0];
  if (!file) return;
  const message = document.getElementById("profileFormMessage");
  const fail = text => {
    if (message) { message.textContent = text; message.className = "profile-form-message error"; message.hidden = false; applyTranslations(); }
    event.target.value = "";
  };
  if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 1024 * 1024) return fail("Ảnh cần là PNG, JPEG hoặc WebP và nhỏ hơn 1 MB.");
  const reader = new FileReader();
  reader.onload = () => {
    const value = String(reader.result || "");
    const hidden = document.querySelector("#profileEditForm input[name='avatarData']");
    if (hidden) hidden.value = value;
    const preview = document.querySelector(".profile-page-avatar");
    if (preview) preview.innerHTML = `<img src="${esc(value)}" alt="Ảnh đại diện">`;
    if (message) { message.textContent = "Ảnh đã sẵn sàng để lưu."; message.className = "profile-form-message"; message.hidden = false; applyTranslations(); }
  };
  reader.onerror = () => fail("Không thể đọc ảnh trên thiết bị này.");
  reader.readAsDataURL(file);
});

document.addEventListener("change", event => {
  if (event.target.id === "scanInputMode") {
    const mode = event.target.value;
    document.getElementById("scanUrlFields").hidden = mode !== "url";
    document.getElementById("scanTextFields").hidden = mode !== "text";
    document.getElementById("scanImageFields").hidden = mode !== "image";
    const button = document.querySelector("#linkCheckForm button[type=submit]");
    if (button) button.textContent = mode === "url" ? "Kiểm tra đường link" : mode === "image" ? "Phân tích nội dung ảnh" : "Phân tích tin nhắn";
    return;
  }

  if (event.target.id === "scanImageInput") {
    const file = event.target.files?.[0];
    const preview = document.getElementById("scanImagePreview");
    if (!file) { if (preview) preview.hidden = true; return; }
    if (!file.type.startsWith("image/") || file.size > 8 * 1024 * 1024) {
      event.target.value = "";
      toast("Chọn ảnh hợp lệ có dung lượng tối đa 8 MB.", true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { if (preview) { preview.src = reader.result; preview.hidden = false; } };
    reader.onerror = () => toast("Không thể mở ảnh trên thiết bị này.", true);
    reader.readAsDataURL(file);
    return;
  }

  if (event.target.id === "inventoryPeriodSelect") {
    const value = Number(event.target.value);
    if ([30, 60, 90].includes(value)) {
      state.seller.inventoryPeriod = value;
      render();
    }
    return;
  }

  if (event.target.id === "roleSelect") {
    if (authSession.account) event.target.value = authSession.account.role;
    toast("Vai trò được gắn với tài khoản. Đăng xuất và đăng nhập tài khoản khác để đổi vai trò.");
  }

  if (event.target.id === "shoppingImageInput") {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast("Vui lòng chọn một file hình ảnh.", true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const preview = document.getElementById("shoppingImagePreview");
      const name = document.getElementById("shoppingImageName");
      if (preview) { preview.src = reader.result; preview.hidden = false; }
      if (name) name.textContent = file.name + " · Đã chọn ảnh";
      toast("Đã tải ảnh xem trước. Nhận diện AI thật cần kết nối dịch vụ Vision.");
    };
    reader.onerror = () => toast("Không thể đọc file ảnh.", true);
    reader.readAsDataURL(file);
  }
});

document.addEventListener("input", event => {
  if (event.target.form && ["addProductForm", "editProductForm"].includes(event.target.form.id) && ["qtyImported", "qtySold"].includes(event.target.name)) {
    const form = event.target.form;
    const imported = Math.max(0, Number(form.elements.qtyImported?.value) || 0);
    const sold = Math.max(0, Number(form.elements.qtySold?.value) || 0);
    const preview = form.querySelector("#inventoryStockPreview");
    if (preview) preview.textContent = `${Math.max(0, imported - sold).toLocaleString("vi-VN")} sản phẩm${sold > imported ? " · Số đã bán đang vượt số đã nhập" : ""}`;
  }
  if (event.target.id === "inventorySearch") updateInventorySearch(event.target.value);
  if (event.target.id === "shopSearchInput") {
    state.shopQuery = event.target.value;
    updateShopGrid();
    saveState();
  }
});

document.addEventListener("change", event => {
  if (event.target.id === "shopSortSelect") {
    state.shopSort = event.target.value;
    render();
  }
});

document.addEventListener("submit", event => {
  if (event.target.id === "pfSpendPasswordForm") {
    event.preventDefault();
    const value = document.getElementById("pfSpendPassword").value;
    if (!value.trim()) { toast("Vui lòng nhập mật khẩu demo.", true); return; }
    completePendingBuyerSpend();
    return;
  }

  if (event.target.id === "shoppingChatForm") {
    event.preventDefault();
    const input = document.getElementById("shoppingChatInput");
    sendShoppingMessage(input.value);
    return;
  }

  if (event.target.id === "linkCheckForm") {
    event.preventDefault();
    const input = document.getElementById("productLinkInput");
    const result = analyzeLink(input.value);
    renderLinkResult(result);
    if (result.hostname) {
      state.linkHistory.unshift({ host: result.hostname, level: result.level, title: result.title });
      state.linkHistory = state.linkHistory.slice(0, 10);
      saveState();
    }
    return;
  }

  if (event.target.id === "buyerBudgetForm") {
    event.preventDefault();
    const value = Number(document.getElementById("buyerBudgetInput").value);
    if (!Number.isFinite(value) || value < 100000) { toast("Ngân sách phải từ 100.000₫ trở lên.", true); return; }
    state.buyer.monthlyBudget = value;
    render();
    toast("Đã cập nhật ngân sách tháng.");
    return;
  }

  if (event.target.id === "buyerSpendForm") {
    event.preventDefault();
    const name = document.getElementById("buyerSpendName").value.trim();
    const amount = Number(document.getElementById("buyerSpendAmount").value);
    if (!name || !Number.isFinite(amount) || amount < 1000 || amount > 100000000) { toast("Vui lòng nhập nội dung và số tiền hợp lệ.", true); return; }
    const previousDays = state.buyer.weeklyDailySpend.slice(0, 6);
    const avg = previousDays.reduce((sum, n) => sum + n, 0) / Math.max(1, previousDays.length);
    const variance = previousDays.reduce((sum, n) => sum + Math.pow(n - avg, 2), 0) / Math.max(1, previousDays.length);
    const std = Math.sqrt(variance);
    const threshold = Math.max(avg * 1.65, avg + std * 2, avg + 100000);
    const projectedToday = state.buyer.weeklyDailySpend[6] + amount;
    if (projectedToday > threshold) {
      state.pendingBuyerSpend = { name, amount, threshold };
      showSpendConfirmation();
    } else {
      recordBuyerSpend(name, amount);
      toast("Khoản chi nằm trong mức thông thường và đã được ghi nhận trong demo.");
    }
    return;
  }

  if (event.target.id === "restockProductForm") {
    event.preventDefault();
    const id = Number(event.target.dataset.productId);
    const product = state.seller.products.find(item => item.id === id);
    const quantity = Math.floor(Number(new FormData(event.target).get("quantity")));
    if (!product || !Number.isFinite(quantity) || quantity < 1 || quantity > 1000000) {
      toast("Vui lòng nhập số lượng hợp lệ.", true);
      return;
    }
    product.qtyImported += quantity;
    product.stock = Math.max(0, product.qtyImported - product.qtySold);
    product.lastRestockedAt = inventoryDateDaysAgo(0);
    closeModal();
    render();
    toast(`Đã ghi nhận nhập thêm ${quantity} sản phẩm ${product.name}.`);
    return;
  }

  if (event.target.id === "addProductForm" || event.target.id === "editProductForm") {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const qtyImported = Math.floor(Number(data.get("qtyImported")));
    const qtySold = Math.floor(Number(data.get("qtySold")));
    const salesByPeriod = {
      30: Math.floor(Number(data.get("sold30"))),
      60: Math.floor(Number(data.get("sold60"))),
      90: Math.floor(Number(data.get("sold90")))
    };
    const product = {
      name: String(data.get("name") || "").trim(),
      category: String(data.get("category") || "").trim(),
      costPrice: Number(data.get("costPrice")),
      salePrice: Number(data.get("salePrice")),
      qtyImported,
      qtySold,
      stock: qtyImported - qtySold,
      salesByPeriod,
      lastRestockedAt: String(data.get("lastRestockedAt") || ""),
      lowStockThreshold: Math.floor(Number(data.get("lowStockThreshold") || 0)),
      sku: String(data.get("sku") || "").trim() || `SKU-${Date.now().toString().slice(-6)}`,
      note: String(data.get("note") || "").trim()
    };
    const numericValues = [product.costPrice, product.salePrice, qtyImported, qtySold, ...Object.values(salesByPeriod), product.lowStockThreshold];
    const validCounts = [qtyImported, qtySold, ...Object.values(salesByPeriod), product.lowStockThreshold].every(value => Number.isInteger(value) && value >= 0);
    const validPeriodOrder = salesByPeriod[30] <= salesByPeriod[60] && salesByPeriod[60] <= salesByPeriod[90] && salesByPeriod[90] <= qtySold;
    if (!product.name || !product.category || !numericValues.every(Number.isFinite) || product.costPrice < 0 || product.salePrice < 0 || !validCounts || qtySold > qtyImported || !validPeriodOrder || !product.lastRestockedAt) {
      toast("Vui lòng kiểm tra số nhập, số đã bán và số bán theo kỳ. Cần đảm bảo: 30 ngày ≤ 60 ngày ≤ 90 ngày ≤ tổng đã bán ≤ tổng đã nhập.", true);
      return;
    }
    if (form.id === "editProductForm") {
      const id = Number(form.dataset.productId);
      const index = state.seller.products.findIndex(p => p.id === id);
      if (index >= 0) {
        const previous = state.seller.products[index];
        state.seller.products[index] = {
          ...previous,
          ...product,
          lastSoldAt: qtySold > previous.qtySold ? inventoryDateDaysAgo(0) : previous.lastSoldAt
        };
      }
      toast("Đã cập nhật số nhập, số bán và tồn kho.");
    } else {
      state.seller.products.unshift({
        id: Date.now(),
        ...product,
        lastSoldAt: qtySold > 0 ? inventoryDateDaysAgo(0) : null
      });
      toast("Đã thêm mặt hàng và khởi tạo dữ liệu tồn kho.");
    }
    state.showProductForm = false;
    state.editingProductId = null;
    render();
    return;
  }

  if (event.target.id === "sellerFinanceForm") {
    event.preventDefault();
    const data = new FormData(event.target);
    const values = [Number(data.get("revenue")), Number(data.get("goodsCost")), Number(data.get("operating"))];
    if (!values.every(v => Number.isFinite(v) && v >= 0)) { toast("Các khoản tài chính phải là số không âm.", true); return; }
    [state.seller.monthlyRevenue, state.seller.costOfGoods, state.seller.operatingCosts] = values;
    render();
    toast("Đã cập nhật số liệu tài chính cửa hàng.");
  }
});

function setCustomModal(content) {
  const backdrop = document.getElementById("modalBackdrop");
  const modal = backdrop.querySelector(".modal");
  modal.innerHTML = content;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}

function showSpendConfirmation() {
  const item = state.pendingBuyerSpend;
  if (!item) return;
  setCustomModal(`
    <button class="modal-close" id="modalClose" type="button" aria-label="Đóng">×</button>
    <div class="modal-icon">!</div>
    <div class="eyebrow">CẢNH BÁO CHI TIÊU BẤT THƯỜNG</div>
    <h2>Đây có phải giao dịch của bạn?</h2>
    <p>Khoản chi này cao hơn mức chi tiêu thông thường của bạn. Hãy kiểm tra trước khi ghi nhận.</p>
    <div class="modal-summary">Nội dung: ${esc(item.name)}<br>Số tiền: ${money(item.amount)}<br>Ngưỡng tham chiếu: ${money(item.threshold)}</div>
    <div class="modal-actions">
      <button class="button button-quiet" id="pfSpendNotMe" type="button">Không phải tôi</button>
      <button class="button button-primary" id="pfSpendYes" type="button">Đúng, là tôi</button>
    </div>
  `);
}

function showSpendAuthChoice() {
  setCustomModal(`
    <button class="modal-close" id="modalClose" type="button" aria-label="Đóng">×</button>
    <div class="modal-icon">◆</div>
    <div class="eyebrow">XÁC MINH NGƯỜI DÙNG</div>
    <h2>Chọn phương thức xác thực</h2>
    <p>Chọn một phương thức để hoàn tất bước xác minh giao dịch trong bản demo.</p>
    <button class="auth-choice" id="pfAuthPassword" type="button"><span>▣</span><span><b>Mật khẩu</b><small>Nhập mật khẩu tài khoản</small></span></button>
    <button class="auth-choice" id="pfAuthFace" type="button"><span>◎</span><span><b>Xác thực khuôn mặt</b><small>Mô phỏng luồng sinh trắc học</small></span></button>
    <p class="muted-note">Các lựa chọn hiện chỉ mô phỏng giao diện, chưa xác thực danh tính thật.</p>
  `);
}

function showSpendPassword() {
  setCustomModal(`
    <button class="modal-close" id="modalClose" type="button" aria-label="Đóng">×</button>
    <div class="modal-icon">▣</div>
    <div class="eyebrow">XÁC THỰC MẬT KHẨU · DEMO</div>
    <h2>Nhập mật khẩu</h2>
    <p>Nhập một giá trị bất kỳ để mô phỏng bước xác minh. Không sử dụng mật khẩu thật của bạn trong bản demo.</p>
    <form id="pfSpendPasswordForm">
      <input class="modal-input" id="pfSpendPassword" type="password" placeholder="Mật khẩu demo" autocomplete="off" required>
      <button class="button button-primary full-button" type="submit">Xác minh</button>
    </form>
    <p class="muted-note">Bản này không gửi hoặc kiểm tra mật khẩu với máy chủ.</p>
  `);
}

function showSpendFaceDemo() {
  setCustomModal(`
    <button class="modal-close" id="modalClose" type="button" aria-label="Đóng">×</button>
    <div class="modal-icon">◎</div>
    <div class="eyebrow">XÁC THỰC SINH TRẮC HỌC · DEMO</div>
    <h2>Xác thực khuôn mặt</h2>
    <p>Đây là màn hình mô phỏng. Trang web chưa mở camera và chưa nhận diện khuôn mặt.</p>
    <div class="face-demo">◎</div>
    <button class="button button-primary full-button" id="pfFaceDemoConfirm" type="button">Hoàn tất mô phỏng</button>
  `);
}

function completePendingBuyerSpend() {
  const item = state.pendingBuyerSpend;
  if (!item) return;
  state.pendingBuyerSpend = null;
  closeModal();
  recordBuyerSpend(item.name, item.amount);
}

function recordBuyerSpend(name, amount) {
  state.buyer.monthlySpend += amount;
  state.buyer.balance = Math.max(0, state.buyer.balance - amount);
  state.buyer.weeklyDailySpend[6] += amount;
  state.buyer.transactions.unshift({
    id: Date.now(), name, category: "Chi tiêu", amount, date: "Vừa ghi nhận · Demo"
  });
  render();
  toast("Đã ghi nhận giao dịch trong dữ liệu demo.");
}

// Header and utility actions
document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("mobile-open");
});
document.getElementById("helpButton").addEventListener("click", () => toast("Chọn vai trò Người mua hoặc Người bán ở góc trên bên phải để đổi không gian làm việc."));
document.getElementById("notificationButton").addEventListener("click", () => toast("Bạn chưa có thông báo mới."));
document.getElementById("sidebarProfileOpenButton").addEventListener("click", () => go("profile"));
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCancel").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", event => { if (event.target.id === "modalBackdrop") closeModal(); });

/* ==========================================================
   LOCAL DEMO ACCOUNT SECURITY
   - Passwords are PBKDF2 hashes, never stored as plain text.
   - Authentication session exists only in JavaScript memory.
   - Reload / reopen / logout requires signing in again.
   - This is a browser-only prototype, not production auth.
========================================================== */

const AUTH_ACCOUNTS_KEY = "privacyFirstAI_accounts_v1";
const AUTH_MIGRATION_KEY = "privacyFirstAI_legacy_migrated_v1";
const AUTH_PBKDF2_ITERATIONS = 180000;

function getAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(AUTH_ACCOUNTS_KEY) || "[]");
    return Array.isArray(accounts) ? accounts : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
}

function bytesToBase64(bytes) {
  let binary = "";
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

function base64ToBytes(value) {
  return Uint8Array.from(atob(value), char => char.charCodeAt(0));
}

async function derivePasswordHash(password, saltBytes) {
  if (!window.crypto?.subtle) {
    throw new Error("Trình duyệt chưa hỗ trợ mã hóa an toàn. Hãy mở website bằng Live Server (localhost) hoặc HTTPS.");
  }
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: saltBytes,
    iterations: AUTH_PBKDF2_ITERATIONS,
    hash: "SHA-256"
  }, material, 256);
  return bytesToBase64(new Uint8Array(bits));
}

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index++) difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}

function authStateKey(email) {
  return `${STORAGE_KEY}::account::${encodeURIComponent(email.toLowerCase())}`;
}

function activateAccount(account) {
  const userKey = authStateKey(account.email);

  // One-time migration: preserve the existing demo workspace for the first account.
  if (!localStorage.getItem(userKey) && localStorage.getItem(AUTH_MIGRATION_KEY) !== "done") {
    const legacyState = localStorage.getItem(STORAGE_KEY);
    if (legacyState) localStorage.setItem(userKey, legacyState);
    localStorage.setItem(AUTH_MIGRATION_KEY, "done");
  }

  activeStateKey = userKey;
  state = loadState(activeStateKey);
  state.role = account.role;
  state.page = "overview";
  state.showProductForm = false;
  state.editingProductId = null;

  authSession.account = {
    email: account.email,
    fullName: account.fullName,
    role: account.role
  };
  authSession.authenticated = true;

  const appShell = document.querySelector(".app-shell");
  if (appShell) appShell.inert = false;
  document.getElementById("authGate").hidden = true;
  document.getElementById("authGate").setAttribute("aria-hidden", "true");
  document.getElementById("accountDropdown").hidden = true;
  render();
  toast(`Xin chào ${account.fullName}! Bạn đã đăng nhập thành công.`);
}

function setAuthMessage(message, isError = true) {
  const node = document.getElementById("authFormMessage");
  if (!node) return;
  node.textContent = message;
  node.className = `auth-form-message ${isError ? "error" : "success"}`;
  node.hidden = false;
}

function renderAuthGate(mode = "login", message = "") {
  authSession.mode = mode;
  const gate = document.getElementById("authGate");
  const appShell = document.querySelector(".app-shell");
  const loginTab = document.getElementById("authLoginTab");
  const registerTab = document.getElementById("authRegisterTab");
  const host = document.getElementById("authFormHost");

  gate.hidden = false;
  gate.setAttribute("aria-hidden", "false");
  if (appShell) appShell.inert = true;
  document.getElementById("accountDropdown").hidden = true;
  document.getElementById("accountMenuButton").setAttribute("aria-expanded", "false");
  loginTab.classList.toggle("active", mode === "login");
  registerTab.classList.toggle("active", mode === "register");

  if (mode === "register") {
    host.innerHTML = `
      <form id="authRegisterForm" class="auth-form">
        <label>${t("Tên hiển thị", "Display name")}<input name="fullName" type="text" autocomplete="nickname" placeholder="${t("Tên người khác có thể thấy", "Name others can see")}" maxlength="80" required></label>
        <label>Email<input name="email" type="email" autocomplete="email" placeholder="name@example.com" maxlength="160" required></label>
        <label>Loại tài khoản<select name="role" required><option value="buyer">Người mua</option><option value="seller">Người bán</option></select></label>
        <label>Mật khẩu<input name="password" type="password" autocomplete="new-password" placeholder="Tối thiểu 8 ký tự" minlength="8" required></label>
        <label>Nhập lại mật khẩu<input name="confirmPassword" type="password" autocomplete="new-password" placeholder="Nhập lại mật khẩu" minlength="8" required></label>
        <div class="auth-form-message ${message ? "success" : ""}" id="authFormMessage" ${message ? "" : "hidden"}>${esc(message)}</div>
        <button class="button button-primary auth-submit" type="submit">Tạo tài khoản và tiếp tục</button>
      </form>
      <p class="auth-switch-hint">Đã có tài khoản? <button type="button" data-auth-mode="login">Đăng nhập</button></p>
    `;
  } else {
    host.innerHTML = `
      <form id="authLoginForm" class="auth-form">
        <label>Email<input name="email" type="email" autocomplete="username" placeholder="Nhập email đã đăng ký" maxlength="160" required></label>
        <label>Mật khẩu<input name="password" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu" required></label>
        <div class="auth-form-message ${message ? "success" : ""}" id="authFormMessage" ${message ? "" : "hidden"}>${esc(message)}</div>
        <button class="button button-primary auth-submit" type="submit">Đăng nhập</button>
      </form>
      <p class="auth-switch-hint">Chưa có tài khoản? <button type="button" data-auth-mode="register">Tạo tài khoản mới</button></p>
    `;
  }
  applyTranslations();
}

function initializeAuthentication() {
  const appShell = document.querySelector(".app-shell");
  if (appShell) appShell.inert = true;
  const accounts = getAccounts();
  renderAuthGate(accounts.length ? "login" : "register");
}

function closeAccountMenu() {
  const menu = document.getElementById("accountDropdown");
  const triggers = [document.getElementById("accountMenuMoreButton"), document.getElementById("sidebarMoreButton")];
  if (menu) menu.hidden = true;
  triggers.forEach(trigger => trigger?.setAttribute("aria-expanded", "false"));
}

function toggleAccountMenu(trigger) {
  const menu = document.getElementById("accountDropdown");
  const willOpen = menu.hidden;
  menu.hidden = !willOpen;
  [document.getElementById("accountMenuMoreButton"), document.getElementById("sidebarMoreButton")]
    .forEach(button => button?.setAttribute("aria-expanded", String(willOpen)));
  if (willOpen && trigger?.dataset.keyboard === "true") menu.querySelector("button")?.focus();
}

function logoutAndRequireLogin(message = "Bạn đã đăng xuất. Hãy đăng nhập lại để tiếp tục.") {
  closeAccountMenu();
  authSession.authenticated = false;
  authSession.account = null;
  activeStateKey = STORAGE_KEY;
  state = loadState();
  const appShell = document.querySelector(".app-shell");
  if (appShell) appShell.inert = true;
  renderAuthGate("login", message);
}

// The account avatar opens the profile; the adjacent ellipsis opens account actions.
document.getElementById("accountMenuButton").addEventListener("click", () => go("profile"));
[document.getElementById("accountMenuMoreButton"), document.getElementById("sidebarMoreButton")].forEach(trigger => {
  trigger.addEventListener("click", event => {
    event.stopPropagation();
    event.currentTarget.dataset.keyboard = String(event.detail === 0);
    toggleAccountMenu(event.currentTarget);
  });
});

document.addEventListener("click", event => {
  if (!event.target.closest("#accountDropdown") && !event.target.closest("#accountMenuMoreButton") && !event.target.closest("#sidebarMoreButton")) closeAccountMenu();

  const authModeButton = event.target.closest("[data-auth-mode]");
  if (authModeButton) {
    renderAuthGate(authModeButton.dataset.authMode);
    return;
  }

  if (event.target.closest("#menuLoginButton")) {
    logoutAndRequireLogin("Nhập email và mật khẩu để đăng nhập tài khoản khác.");
    return;
  }

  if (event.target.closest("#menuProfileButton")) {
    closeAccountMenu();
    go("profile");
    return;
  }

  if (event.target.closest("#menuSettingsButton")) {
    closeAccountMenu();
    go("settings");
    return;
  }

  if (event.target.closest("#menuAccountSettingsButton")) {
    closeAccountMenu();
    go("account");
    return;
  }

  if (event.target.closest("#menuRegisterButton")) {
    authSession.authenticated = false;
    authSession.account = null;
    const appShell = document.querySelector(".app-shell");
    if (appShell) appShell.inert = true;
    renderAuthGate("register", "Tạo tài khoản mới. Sau khi đăng ký, bạn sẽ chuyển sang tài khoản vừa tạo.");
    return;
  }

  if (event.target.closest("#menuLogoutButton")) {
    logoutAndRequireLogin();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.getElementById("accountDropdown").hidden) {
    closeAccountMenu();
    document.getElementById("accountMenuMoreButton").focus();
  }
});

// Registration and login forms.
document.addEventListener("submit", async event => {
  if (event.target.id === "authRegisterForm") {
    event.preventDefault();
    const data = new FormData(event.target);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const role = String(data.get("role") || "buyer");
    const password = String(data.get("password") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");

    if (fullName.length < 2) return setAuthMessage("Vui lòng nhập họ tên hợp lệ.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setAuthMessage("Email chưa đúng định dạng.");
    if (!['buyer', 'seller'].includes(role)) return setAuthMessage("Vui lòng chọn loại tài khoản hợp lệ.");
    if (password.length < 8) return setAuthMessage("Mật khẩu cần có ít nhất 8 ký tự.");
    if (password !== confirmPassword) return setAuthMessage("Hai lần nhập mật khẩu không khớp.");

    const accounts = getAccounts();
    if (accounts.some(account => account.email.toLowerCase() === email)) {
      return setAuthMessage("Email này đã được đăng ký trên trình duyệt hiện tại. Hãy đăng nhập.");
    }

    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const passwordHash = await derivePasswordHash(password, salt);
      const account = {
        id: (window.crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
        fullName,
        email,
        role,
        salt: bytesToBase64(salt),
        passwordHash,
        createdAt: new Date().toISOString()
      };
      accounts.push(account);
      saveAccounts(accounts);
      activateAccount(account);
    } catch (error) {
      setAuthMessage(error.message || "Không thể tạo tài khoản. Hãy thử lại.");
    }
    return;
  }

  if (event.target.id === "authLoginForm") {
    event.preventDefault();
    const data = new FormData(event.target);
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    const account = getAccounts().find(item => item.email.toLowerCase() === email);

    if (!account) return setAuthMessage("Không tìm thấy tài khoản này trên trình duyệt. Kiểm tra email hoặc tạo tài khoản mới.");
    if (!password) return setAuthMessage("Vui lòng nhập mật khẩu.");

    try {
      const computedHash = await derivePasswordHash(password, base64ToBytes(account.salt));
      if (!constantTimeEqual(computedHash, account.passwordHash)) {
        return setAuthMessage("Mật khẩu không chính xác. Vui lòng thử lại.");
      }
      activateAccount(account);
    } catch (error) {
      setAuthMessage(error.message || "Không thể xác minh tài khoản. Hãy thử lại.");
    }
  }
});

// A browser refresh or a newly opened tab starts without an authenticated session.
// If the browser restores this page from its back-forward cache, lock it again.
window.addEventListener("pagehide", () => {
  if (authSession.authenticated) {
    authSession.authenticated = false;
    authSession.account = null;
    const gate = document.getElementById("authGate");
    if (gate) {
      gate.hidden = false;
      gate.setAttribute("aria-hidden", "false");
      renderAuthGate("login", "Phiên làm việc đã kết thúc. Vui lòng đăng nhập lại.");
    }
    const appShell = document.querySelector(".app-shell");
    if (appShell) appShell.inert = true;
  }
});

window.addEventListener("pageshow", event => {
  if (event.persisted) logoutAndRequireLogin("Vui lòng đăng nhập lại để tiếp tục.");
});


// Application preferences: language, interface scale and theme.
document.addEventListener("change", event => {
  if (event.target.id === "appLanguageSelect") {
    state.preferences.language = event.target.value === "en" ? "en" : "vi";
    localStorage.setItem(APP_PREFERENCES_KEY, JSON.stringify(state.preferences));
    render();
    toast(state.preferences.language === "en" ? "Language updated." : "Đã cập nhật ngôn ngữ ứng dụng.");
    return;
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "uiScaleRange") {
    const scale = Number(event.target.value);
    state.preferences.interfaceScale = scale;
    applyAppPreferences();
    const label = document.getElementById("uiScaleValue");
    if (label) label.textContent = `${scale}%`;
    document.querySelectorAll("[data-scale-preset]").forEach(button => {
      button.classList.toggle("selected", Number(button.dataset.scalePreset) === scale);
    });
    localStorage.setItem(APP_PREFERENCES_KEY, JSON.stringify(state.preferences));
    saveState();
  }
});

document.addEventListener("click", event => {
  const scaleButton = event.target.closest("[data-scale-preset]");
  if (scaleButton) {
    state.preferences.interfaceScale = Number(scaleButton.dataset.scalePreset);
    localStorage.setItem(APP_PREFERENCES_KEY, JSON.stringify(state.preferences));
    render();
    return;
  }
  const themeButton = event.target.closest("[data-theme-choice]");
  if (themeButton) {
    state.preferences.theme = themeButton.dataset.themeChoice === "dark" ? "dark" : "light";
    localStorage.setItem(APP_PREFERENCES_KEY, JSON.stringify(state.preferences));
    render();
    toast(state.preferences.theme === "dark" ? "Đã bật giao diện tối." : "Đã bật giao diện sáng.");
  }
});

document.addEventListener("submit", async event => {
  if (event.target.id === "changePasswordForm") {
    event.preventDefault();
    await handlePasswordChange(event.target);
  }
});

// Authentication is required every time the app page is opened or refreshed.
render();
document.getElementById("authLoginTab")?.addEventListener("click", () => renderAuthGate("login"));
document.getElementById("authRegisterTab")?.addEventListener("click", () => renderAuthGate("register"));
initializeAuthentication();


// Seller market-insights assistant (sample-data prototype).
function sendSellerInsightMessage(text) {
  const query = String(text || "").trim();
  if (!query) return;
  if (!Array.isArray(state.seller.insightMessages)) state.seller.insightMessages = [];
  state.seller.insightMessages.push({ from: "user", text: query });
  const q = query.toLocaleLowerCase("vi");
  const data = state.seller.marketInsights || defaultState.seller.marketInsights;
  const categories = data.categories || [];
  const brands = data.brands || [];
  const recs = data.recommendations || [];
  let answer = "Mình có thể phân tích theo nhóm hàng, thương hiệu và danh mục sản phẩm. Hãy hỏi cụ thể về nhu cầu, thương hiệu hoặc quyết định nhập hàng. Lưu ý: câu trả lời hiện dựa trên dữ liệu minh họa, chưa phải số liệu bán hàng thực tế.";

  if (/nhóm hàng|lĩnh vực|danh mục|category|nhu cầu cao|đang tăng/.test(q)) {
    const top = [...categories].sort((a, b) => b.share - a.share).slice(0, 3);
    answer = "Trong bộ dữ liệu minh họa, các nhóm có tỷ trọng đơn cao là: " + top.map((x, i) => `${i + 1}) ${x.name} (${x.share}%, biến động ${x.change >= 0 ? "+" : ""}${x.change}%)`).join("; ") + ". Nên đối chiếu xu hướng này với doanh số, biên lợi nhuận và tồn kho của chính cửa hàng trước khi nhập thêm.";
  } else if (/thương hiệu|hãng|brand/.test(q)) {
    const top = [...brands].sort((a, b) => b.orders - a.orders).slice(0, 3);
    answer = "Các thương hiệu có số đơn mẫu nổi bật gồm: " + top.map((x, i) => `${i + 1}) ${x.name} (${x.orders} đơn mẫu, ${x.change >= 0 ? "+" : ""}${x.change}%)`).join("; ") + ". Đây không phải bảng xếp hạng thị trường thật và không bảo đảm doanh số tương lai. Hãy kiểm tra nguồn cung, chính sách bảo hành và mức giá nhập.";
  } else if (/ngừng bán|dừng bán|nên bán tiếp|cân nhắc|thanh lý|tồn kho/.test(q)) {
    const review = recs.filter(x => x.type === "review");
    answer = review.length
      ? "Nhóm nên rà soát trước khi tiếp tục nhập là: " + review.map(x => `${x.title} (${x.category})`).join(", ") + ". Trước khi ngừng bán, hãy xem thêm số ngày tồn kho, tỷ lệ hoàn/đổi, biên lợi nhuận và phản hồi khách hàng; không nên quyết định chỉ dựa vào một kỳ dữ liệu mẫu."
      : "Chưa có đủ dữ liệu để đề xuất mặt hàng cần dừng bán. Hãy đánh giá tốc độ bán, tồn kho, lợi nhuận và tỷ lệ hoàn hàng trong nhiều chu kỳ.";
  } else if (/nhập hàng|nhập thêm|vốn hạn chế|nhập thử|phát triển/.test(q)) {
    answer = "Gợi ý thận trọng: (1) ưu tiên nhóm có tín hiệu nhu cầu tăng và phù hợp tệp khách hiện tại; (2) thử nhập lô nhỏ thay vì dồn vốn; (3) đặt ngưỡng đánh giá sau 2–4 tuần dựa trên tốc độ bán và biên lợi nhuận; (4) chỉ tăng lượng nhập khi dữ liệu của cửa hàng xác nhận nhu cầu. Các nhóm tham khảo trong dữ liệu demo: " + recs.map(x => `${x.title} – ${x.action}`).join("; ") + ".";
  } else if (/lợi nhuận|biên lợi nhuận|giá vốn/.test(q)) {
    answer = "Để quyết định nên phát triển sản phẩm nào, hãy kết hợp nhu cầu với lợi nhuận trên từng sản phẩm: giá bán trừ giá vốn, phí sàn, vận chuyển, quảng cáo và chi phí hoàn/đổi. Dữ liệu demo hiện chưa có đủ các khoản phí thực tế, nên chưa thể kết luận sản phẩm nào sinh lời tốt nhất.";
  }

  state.seller.insightMessages.push({ from: "ai", text: answer });
  saveState();
  render();
  const messages = document.getElementById("sellerInsightMessages");
  if (messages) messages.scrollTop = messages.scrollHeight;
}

document.addEventListener("click", event => {
  const promptButton = event.target.closest("[data-insight-prompt]");
  if (promptButton) {
    sendSellerInsightMessage(promptButton.dataset.insightPrompt);
  }
});

document.addEventListener("submit", event => {
  if (event.target.id === "sellerInsightChatForm") {
    event.preventDefault();
    const input = document.getElementById("sellerInsightChatInput");
    if (!input) return;
    const value = input.value;
    sendSellerInsightMessage(value);
  }
});
