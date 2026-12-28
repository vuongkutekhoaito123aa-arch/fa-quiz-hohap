// ============================================================================
// Web Trắc Nghiệm — Supabase Cloud Sync Client (Name + 4-Digit PIN)
// Zero-dependency REST RPC client with RLS-protected Supabase backend
// ============================================================================

(function () {
  "use strict";

  const SUPABASE_URL = "https://aklavsmamkbuqktmsimu.supabase.co";
  const SUPABASE_KEY = "sb_publishable_EQJOwokcJ4zZeVULXZeIog_HK1K5ZQx";
  const ACCOUNT_STORAGE_KEY = "faquiz_cloud_account_v1";

  // Normalize display name into a clean stable user_key (accent-stripped, lowercase)
  function normalizeUserKey(name) {
    return String(name || "")
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/gi, "d")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 64);
  }

  // Pure-JS SHA-256 fallback (for non-HTTPS/file:// contexts where crypto.subtle may be absent)
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const utf8 = unescape(encodeURIComponent(ascii));
    const asciiBitLength = utf8.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    let msg = utf8 + "\x80";
    while ((msg.length % 64) - 56) msg += "\x00";
    for (let i = 0; i < msg.length; i++) {
      const j = msg.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashPin(userKey, pin) {
    const raw = `faquiz_v1:${userKey}:${pin}`;
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
      try {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch {
        return sha256Fallback(raw);
      }
    }
    return sha256Fallback(raw);
  }

  async function callRpc(fnName, body, keepalive) {
    const resp = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body),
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

  function loadAccount() {
    try {
      const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (obj && obj.userKey && obj.pinHash && obj.displayName) return obj;
      return null;
    } catch {
      return null;
    }
  }

  function saveAccount(acc) {
    try {
      if (!acc) localStorage.removeItem(ACCOUNT_STORAGE_KEY);
      else localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(acc));
    } catch {
      // Ignore storage issues
    }
  }

  async function auth(displayName, pin) {
    const cleanName = String(displayName || "").trim();
    const cleanPin = String(pin || "").trim();
    if (cleanName.length < 2 || cleanName.length > 40) {
      return { ok: false, error: "Tên tài khoản cần từ 2 đến 40 ký tự." };
    }
    if (!/^\d{4}$/.test(cleanPin)) {
      return { ok: false, error: "Mã PIN phải gồm đúng 4 chữ số (0–9)." };
    }
    const userKey = normalizeUserKey(cleanName);
    if (userKey.length < 2) {
      return { ok: false, error: "Tên cần có ít nhất 2 chữ cái hoặc chữ số." };
    }
    const pinHash = await hashPin(userKey, cleanPin);
    const res = await callRpc("fa_quiz_auth", {
      p_user_key: userKey,
      p_display_name: cleanName,
      p_pin_hash: pinHash
    });
    if (!res || !res.ok) {
      return { ok: false, error: (res && res.error) || "Không thể đăng nhập lúc này." };
    }
    const account = {
      userKey: res.user_key || userKey,
      displayName: res.display_name || cleanName,
      pinHash,
      lastSyncAt: res.updated_at || new Date().toISOString()
    };
    saveAccount(account);
    return {
      ok: true,
      isNew: Boolean(res.is_new),
      account,
      cloudData: res.data || {},
      updatedAt: res.updated_at
    };
  }

  async function saveData(account, payload, keepalive) {
    if (!account || !account.userKey || !account.pinHash) {
      return { ok: false, error: "Chưa đăng nhập." };
    }
    const res = await callRpc(
      "fa_quiz_save",
      {
        p_user_key: account.userKey,
        p_pin_hash: account.pinHash,
        p_data: payload
      },
      keepalive
    );
    if (res && res.ok) {
      account.lastSyncAt = res.updated_at || new Date().toISOString();
      saveAccount(account);
    }
    return res;
  }

  async function loadData(account) {
    if (!account || !account.userKey || !account.pinHash) {
      return { ok: false, error: "Chưa đăng nhập." };
    }
    const res = await callRpc("fa_quiz_load", {
      p_user_key: account.userKey,
      p_pin_hash: account.pinHash
    });
    if (res && res.ok) {
      account.displayName = res.display_name || account.displayName;
      account.lastSyncAt = res.updated_at || account.lastSyncAt;
      saveAccount(account);
    }
    return res;
  }

  window.FAQUIZ_CLOUD = {
    normalizeUserKey,
    loadAccount,
    saveAccount,
    auth,
    saveData,
    loadData
  };
})();
