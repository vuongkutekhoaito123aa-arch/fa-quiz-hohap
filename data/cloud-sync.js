// ============================================================================
// Web Trắc Nghiệm — Supabase Auth, Cloud Sync & Admin Management Client
// Token-based session auth backed by RLS-locked Postgres tables + bcrypt RPCs
// ============================================================================

(function () {
  "use strict";

  const SUPABASE_URL = "https://aklavsmamkbuqktmsimu.supabase.co";
  const SUPABASE_KEY = "sb_publishable_EQJOwokcJ4zZeVULXZeIog_HK1K5ZQx";
  const SESSION_STORAGE_KEY = "faquiz_auth_session_v2";
  const LEGACY_PIN_KEY = "faquiz_cloud_account_v1";

  // Remove legacy PIN account storage key if present
  try {
    localStorage.removeItem(LEGACY_PIN_KEY);
  } catch {
    // Ignore storage issues
  }

  async function callRpc(fnName, body, keepalive) {
    const resp = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body || {}),
      keepalive: Boolean(keepalive)
    });
    if (!resp.ok) {
      let msg = `HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        if (errJson && errJson.message) msg = errJson.message;
      } catch {
        // Ignore parse error
      }
      throw new Error(msg);
    }
    return resp.json();
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (obj && typeof obj.token === "string" && obj.token.length >= 32) {
        return obj;
      }
      return null;
    } catch {
      return null;
    }
  }

  function saveSession(session) {
    try {
      if (!session) localStorage.removeItem(SESSION_STORAGE_KEY);
      else localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage issues
    }
  }

  async function login(username, password) {
    const res = await callRpc("fa_auth_login", {
      p_username: String(username || "").trim().toLowerCase(),
      p_password: String(password || "")
    });
    if (res && res.ok && res.token && res.user) {
      const sess = {
        token: res.token,
        user: res.user,
        lastSyncAt: res.updated_at || new Date().toISOString()
      };
      saveSession(sess);
      return {
        ok: true,
        session: sess,
        data: res.data || {},
        updatedAt: res.updated_at,
        serverNow: res.server_now || null
      };
    }
    return {
      ok: false,
      expired: Boolean(res && res.expired),
      error: (res && res.error) || "Đăng nhập thất bại."
    };
  }

  async function me(token) {
    if (!token) return { ok: false, error: "Chưa đăng nhập." };
    const res = await callRpc("fa_auth_me", { p_token: token });
    if (res && res.ok && res.user) {
      const sess = {
        token,
        user: res.user,
        lastSyncAt: res.updated_at || new Date().toISOString()
      };
      saveSession(sess);
      return {
        ok: true,
        session: sess,
        data: res.data || {},
        updatedAt: res.updated_at,
        serverNow: res.server_now || null
      };
    }
    return {
      ok: false,
      expired: Boolean(res && res.expired),
      error: (res && res.error) || "Phiên đăng nhập đã hết hạn."
    };
  }

  async function logout(token) {
    saveSession(null);
    if (!token) return { ok: true };
    try {
      return await callRpc("fa_auth_logout", { p_token: token });
    } catch {
      return { ok: true };
    }
  }

  async function saveData(token, payload, keepalive) {
    if (!token) return { ok: false, error: "Chưa đăng nhập." };
    const res = await callRpc("fa_auth_save_data", { p_token: token, p_data: payload }, keepalive);
    if (res && res.ok) {
      const cur = loadSession();
      if (cur && cur.token === token) {
        cur.lastSyncAt = res.updated_at || new Date().toISOString();
        saveSession(cur);
      }
    }
    return res;
  }

  async function changeOwnPassword(token, oldPassword, newPassword) {
    return callRpc("fa_auth_change_own_password", {
      p_token: token,
      p_old_password: String(oldPassword || ""),
      p_new_password: String(newPassword || "")
    });
  }

  // ---- Admin-only RPCs (enforced server-side by role = 'admin') ----
  async function adminListUsers(token) {
    return callRpc("fa_admin_list_users", { p_token: token });
  }

  async function adminCreateUser(token, username, displayName, password, role, note, expiresAt) {
    return callRpc("fa_admin_create_user", {
      p_token: token,
      p_username: String(username || "").trim().toLowerCase(),
      p_display_name: String(displayName || "").trim(),
      p_password: String(password || ""),
      p_role: role || "student",
      p_note: String(note || "").trim(),
      p_expires_at: expiresAt || null
    });
  }

  async function adminSetExpiry(token, targetId, expiresAt) {
    return callRpc("fa_admin_set_expiry", {
      p_token: token,
      p_target_id: targetId,
      p_expires_at: expiresAt || null
    });
  }

  async function adminResetPassword(token, targetId, newPassword) {
    return callRpc("fa_admin_reset_password", {
      p_token: token,
      p_target_id: targetId,
      p_new_password: String(newPassword || "")
    });
  }

  async function adminToggleActive(token, targetId, isActive) {
    return callRpc("fa_admin_toggle_active", {
      p_token: token,
      p_target_id: targetId,
      p_is_active: Boolean(isActive)
    });
  }

  async function adminDeleteUser(token, targetId) {
    return callRpc("fa_admin_delete_user", {
      p_token: token,
      p_target_id: targetId
    });
  }

  window.FAQUIZ_AUTH = {
    loadSession,
    saveSession,
    login,
    me,
    logout,
    saveData,
    changeOwnPassword,
    adminListUsers,
    adminCreateUser,
    adminSetExpiry,
    adminResetPassword,
    adminToggleActive,
    adminDeleteUser
  };
})();
