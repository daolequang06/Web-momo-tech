/* Connect the browser workspace to the local SQLite API. */
(() => {
  const API = `${(window.PRIVACY_FIRST_AI_API_BASE || `${location.protocol}//${location.host}`).replace(/\/$/, "")}/api`;
  let token = null;
  let saveTimer = null;
  let saving = Promise.resolve();

  function addPasswordVisibilityControls(root = document) {
    const inputs = [];
    if (root instanceof Element && root.matches('input[type="password"]')) inputs.push(root);
    if (root.querySelectorAll) inputs.push(...root.querySelectorAll('input[type="password"]'));
    inputs.forEach(input => {
      if (input.dataset.visibilityReady) return;
      input.dataset.visibilityReady = "true";
      const wrapper = document.createElement("span");
      wrapper.className = "password-field";
      input.parentNode.insertBefore(wrapper, input);
      wrapper.append(input);

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "password-visibility-toggle";
      const eyeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
      const eyeOffIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"></path><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3 3.8M6.2 6.3C3.5 8.1 2 12 2 12s3.6 7 10 7a10 10 0 0 0 3-.5"></path></svg>';
      toggle.innerHTML = eyeIcon;
      toggle.setAttribute("aria-label", "Hiện mật khẩu");
      toggle.setAttribute("aria-pressed", "false");
      toggle.addEventListener("click", () => {
        const showPassword = input.type === "password";
        input.type = showPassword ? "text" : "password";
        toggle.innerHTML = showPassword ? eyeOffIcon : eyeIcon;
        toggle.setAttribute("aria-label", showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu");
        toggle.setAttribute("aria-pressed", String(showPassword));
        input.focus();
      });
      wrapper.append(toggle);
    });
  }

  addPasswordVisibilityControls();
  new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node instanceof Element) addPasswordVisibilityControls(node);
    }));
  }).observe(document.body, { childList: true, subtree: true });

  document.addEventListener("submit", async event => {
    const form = event.target;
    if (form.id === "linkCheckForm") {
      event.preventDefault(); event.stopImmediatePropagation();
      const mode = document.getElementById("scanInputMode")?.value || "url";
      const url = document.getElementById("productLinkInput")?.value.trim() || "";
      const text = mode === "image"
        ? document.getElementById("scanImageTextInput")?.value.trim() || ""
        : document.getElementById("scanTextInput")?.value.trim() || "";
      const resultNode = document.getElementById("linkCheckResult");
      if ((mode === "url" && !url) || (mode !== "url" && !text)) {
        if (resultNode) { resultNode.className = "link-result visible warning"; resultNode.textContent = mode === "image" ? "Hãy dán phần chữ đã trích xuất từ ảnh để phân tích." : "Hãy nhập nội dung cần phân tích."; }
        return;
      }
      const submit = form.querySelector("button[type=submit]");
      if (submit) submit.disabled = true;
      if (resultNode) { resultNode.className = "link-result visible warning"; resultNode.textContent = "Đang phân tích nội dung…"; }
      try {
        const result = await request("/ai/scan", { method: "POST", body: JSON.stringify(mode === "url" ? { url } : { text }) });
        if (resultNode) {
          resultNode.className = `link-result visible ${result.risk_score >= 60 ? "high" : result.risk_score >= 25 ? "warning" : "normal"}`;
          resultNode.innerHTML = `<div class="risk-score-row"><div><span class="risk-score-label">MỨC ĐỘ RỦI RO</span><strong>${result.risk_score}<small>/100</small></strong></div><span class="risk-label">${esc(result.label)}</span></div><div class="risk-score-track"><i style="width:${Math.max(0, Math.min(100, Number(result.risk_score) || 0))}%"></i></div><p class="risk-notice">${esc(result.notice || "")}</p><h3>Vì sao có điểm này?</h3><ul>${(result.reasons || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul><h3>Nên làm gì?</h3><ul>${(result.recommended_actions || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>${result.llm_fallback ? '<small class="scan-fallback-note">Đánh giá hiện dùng bộ quy tắc trên máy chủ.</small>' : ''}`;
        }
        await loadAiHistory();
      } catch (error) { if (resultNode) { resultNode.className = "link-result visible high"; resultNode.textContent = error.message || "Không thể phân tích."; } }
      finally { if (submit) submit.disabled = false; }
      return;
    }
    if (form.id === "shoppingChatForm") {
      event.preventDefault(); event.stopImmediatePropagation();
      const field = document.getElementById("shoppingChatInput");
      const message = field?.value.trim(); if (!message) return;
      state.chatMessages.push({ from: "user", text: message });
      state.chatMessages.push({ from: "ai", text: "Đang xử lý…" }); render();
      try {
        const result = await request("/ai/assistant", { method: "POST", body: JSON.stringify({ message, workspaceState: state }) });
        state.chatMessages[state.chatMessages.length - 1].text = result.reply;
      } catch (error) { state.chatMessages[state.chatMessages.length - 1].text = error.message || "Trợ lý tạm thời chưa khả dụng."; }
      saveState(); render();
      return;
    }
  }, true);

  async function request(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });
    const payload = await response.json().catch(() => ({}));
    if (response.status === 401 && token && payload.error === "Phiên đăng nhập không hợp lệ.") {
      token = null;
      logoutAndRequireLogin("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
    }
    if (!response.ok) throw new Error(payload.error || `Lỗi máy chủ (${response.status}).`);
    return payload;
  }

  window.loadPrivacyProfile = async function loadPrivacyProfile(force = false) {
    const ui = window.profileUiState;
    const account = authSession.account;
    if (!ui || !token || !account || ui.loading) return;
    if (!force && ui.loaded && ui.loadedEmail === account.email) return;
    ui.loading = true;
    ui.error = "";
    render();
    try {
      const result = await request("/profile");
      ui.profile = result.profile || {};
      ui.loaded = true;
      ui.loadedEmail = account.email;
      authSession.account = { ...authSession.account, ...(result.account || {}) };
      updateAccountUi();
    } catch (error) {
      // Keep the profile page usable with the current in-memory session and app state.
      ui.profile ||= {};
      ui.loaded = true;
      ui.loadedEmail = account.email;
      ui.error = error.message || "Profile service unavailable.";
    } finally {
      ui.loading = false;
      if (state.page === "profile") render();
    }
  };

  document.addEventListener("submit", async event => {
    const form = event.target;
    if (form.id !== "profileEditForm") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      shippingAddress: String(data.get("shippingAddress") || "").trim(),
      avatarData: String(data.get("avatarData") || ""),
      storeName: String(data.get("storeName") || "").trim(),
      storeDescription: String(data.get("storeDescription") || "").trim(),
      contactName: String(data.get("contactName") || "").trim(),
      warehouseAddress: String(data.get("warehouseAddress") || "").trim(),
      mainCategory: String(data.get("mainCategory") || "").trim(),
      openedAt: String(data.get("openedAt") || "").trim()
    };
    const button = form.querySelector("button[type=submit]");
    const message = document.getElementById("profileFormMessage");
    if (button) button.disabled = true;
    if (message) { message.textContent = state.preferences?.language === "en" ? "Saving profile…" : "Đang lưu hồ sơ…"; message.className = "profile-form-message"; message.hidden = false; }
    try {
      await request("/profile", { method: "PUT", body: JSON.stringify(payload) });
      const ui = window.profileUiState;
      ui.profile = { ...ui.profile, ...payload };
      ui.loaded = true;
      ui.loadedEmail = authSession.account.email;
      ui.error = "";
      ui.editing = false;
      authSession.account = { ...authSession.account, fullName: payload.fullName };
      updateAccountUi();
      render();
      toast(state.preferences?.language === "en" ? "Profile saved." : "Đã lưu thông tin hồ sơ.");
    } catch (error) {
      const ui = window.profileUiState;
      ui.profile = { ...ui.profile, ...payload };
      ui.error = error.message || "Profile could not be saved.";
      if (message) { message.textContent = ui.error; message.className = "profile-form-message error"; message.hidden = false; applyTranslations(); }
    } finally {
      if (button?.isConnected) button.disabled = false;
    }
  }, true);

  async function loadAiHistory() {
    if (!token) return;
    try {
      const response = await request("/ai/history?limit=10");
      state.aiScanHistory = response.items || [];
      saveState();
      const host = document.getElementById("scanHistoryList");
      if (host && state.page === "shopping") {
        const rows = state.aiScanHistory.map(item => {
          const result = item.result || {};
          const score = Number(item.risk_score ?? result.risk_score ?? 0);
          const level = score >= 60 ? "high" : score >= 25 ? "warning" : "normal";
          const inputName = { url: "Đường link", text: "Tin nhắn", image: "Ảnh chụp" }[item.input_type] || "Nội dung";
          return `<div class="list-row link-history-row"><span class="list-icon ${level === "normal" ? "refund" : "spend"}">${level === "normal" ? "✓" : "!"}</span><div class="list-main"><b>${esc(inputName)} · ${score}/100</b><small>${esc(result.label || "Đã phân tích")} · ${esc(new Date(item.created_at).toLocaleString("vi-VN"))}</small></div><span class="status-chip ${level}">${esc(result.label || "Đã quét")}</span></div>`;
        }).join("");
        host.innerHTML = rows || '<p class="muted-note">Chưa có nội dung nào được quét.</p>';
      }
    } catch (error) { console.warn("Không tải được lịch sử quét:", error); }
  }

  function authError(error) {
    const messages = {
      "Email này đã được đăng ký.": "Email này đã được đăng ký. Hãy đăng nhập.",
      "Email hoặc mật khẩu không chính xác.": "Email hoặc mật khẩu không chính xác. Vui lòng thử lại.",
      "Không tìm thấy tài khoản.": "Không tìm thấy tài khoản. Hãy tạo tài khoản mới."
    };
    return messages[error.message] || error.message || "Không thể kết nối SQLite API. Hãy khởi động máy chủ bằng start-sqlite.ps1.";
  }

  function reportError(error) {
    console.error("SQLite API:", error);
    if (authSession.authenticated) toast("Không thể lưu vào SQLite. Hãy kiểm tra máy chủ.");
  }

  // Save app data per account on the server instead of browser Local Storage.
  saveState = function saveStateToSqlite() {
    if (!authSession.authenticated || !token) return;
    clearTimeout(saveTimer);
    const snapshot = JSON.stringify(state);
    saveTimer = setTimeout(() => {
      saving = saving.then(() => request("/state", { method: "PUT", body: snapshot })).catch(reportError);
    }, 300);
  };

  const originalPasswordChange = handlePasswordChange;
  handlePasswordChange = async function changePasswordInSqlite(form) {
    const data = new FormData(form);
    const currentPassword = String(data.get("currentPassword") || "");
    const newPassword = String(data.get("newPassword") || "");
    const confirmPassword = String(data.get("confirmNewPassword") || "");
    if (newPassword.length < 8) return setAccountFormMessage("Mật khẩu mới cần có ít nhất 8 ký tự.");
    if (newPassword !== confirmPassword) return setAccountFormMessage("Mật khẩu mới và phần xác nhận không khớp.");
    if (currentPassword === newPassword) return setAccountFormMessage("Mật khẩu mới phải khác mật khẩu hiện tại.");
    try {
      await request("/password", { method: "POST", body: JSON.stringify({ currentPassword, newPassword }) });
      form.reset();
      setAccountFormMessage("Đổi mật khẩu thành công.", false);
    } catch (error) { setAccountFormMessage(error.message || "Không thể đổi mật khẩu."); }
  };

  async function enterAccount(account, sessionToken) {
    token = sessionToken;
    Object.assign(window.profileUiState, { profile: null, loading: false, loaded: false, loadedEmail: "", error: "", editing: false, privacyVisible: false });
    activateAccount(account);
    try {
      const remoteState = await request("/state");
      if (remoteState.state) {
        state = { ...structuredClone(defaultState), ...remoteState.state };
        state.role = account.role;
        activeStateKey = `sqlite:${account.email}`;
        render();
      } else {
        saveState();
      }
      await loadAiHistory();
    } catch (error) { reportError(error); }
  }

  // Capture the existing prototype's auth form handler and submit to SQLite instead.
  document.addEventListener("submit", async event => {
    const form = event.target;
    if (form.id !== "authRegisterForm" && form.id !== "authLoginForm") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const data = new FormData(form);
    const register = form.id === "authRegisterForm";
    const accountEmail = String(data.get("email") || "").trim().toLowerCase();
    if (register) {
      const fullName = String(data.get("fullName") || "").trim();
      const password = String(data.get("password") || "");
      if (fullName.length < 2) return setAuthMessage("Vui lòng nhập họ tên hợp lệ.");
      if (password.length < 8) return setAuthMessage("Mật khẩu cần có ít nhất 8 ký tự.");
      if (password !== String(data.get("confirmPassword") || "")) return setAuthMessage("Hai lần nhập mật khẩu không khớp.");
    }
    const button = form.querySelector("button[type=submit]");
    if (button) button.disabled = true;
    try {
      const result = await request(register ? "/register" : "/login", {
        method: "POST",
        body: JSON.stringify(register ? {
          fullName: String(data.get("fullName") || "").trim(),
          email: accountEmail,
          role: String(data.get("role") || "buyer"),
          password: String(data.get("password") || "")
        } : {
          email: accountEmail,
          password: String(data.get("password") || "")
        })
      });
      await enterAccount({ ...result.account, email: accountEmail }, result.token);
    } catch (error) {
      setAuthMessage(authError(error));
      if (button) button.disabled = false;
    }
  }, true);

  const originalLogout = logoutAndRequireLogin;
  logoutAndRequireLogin = function logoutFromSqlite(message) {
    clearTimeout(saveTimer);
    if (token) request("/logout", { method: "POST" }).catch(() => {});
    token = null;
    Object.assign(window.profileUiState, { profile: null, loading: false, loaded: false, loadedEmail: "", error: "", editing: false, privacyVisible: false });
    originalLogout(message);
  };

  request("/health").then(info => {
    // The health check can finish after login; never cover an authenticated session.
    if (!authSession.authenticated) renderAuthGate("login");
  }).catch(error => {
    console.error("SQLite API chưa chạy:", error);
    renderAuthGate("login", "SQLite API chưa chạy. Hãy mở VS Code và chạy start-sqlite.ps1 trước khi đăng nhập.");
  });
})();
