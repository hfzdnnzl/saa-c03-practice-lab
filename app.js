/* ==========================================================================
   SAA-C03 Practice Lab — application
   Vanilla JS, localStorage history, no external dependencies.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SAA_DATA;
  if (!DATA) {
    document.body.innerHTML = '<div class="noscript">The question bank could not be loaded.</div>';
    return;
  }

  const { meta, domains, topics, questions } = DATA;
  const services = DATA.services || [];
  const serviceCategories = DATA.serviceCategories || [];
  const whyNot = DATA.whyNot || {};

  const STORAGE_KEY = "saa-c03-practice-lab:v1";
  const AUTH_STORAGE_KEY = "saa-c03-practice-lab:auth:v1";
  const OAUTH_STORAGE_KEY = "saa-c03-practice-lab:oauth:v1";
  const USER_STORAGE_PREFIX = "saa-c03-practice-lab:user:";
  const CLOUD = window.SAA_CLOUD || {};
  const CLOUD_ENABLED = Boolean(
    String(CLOUD.clientId || "").trim() &&
    String(CLOUD.cognitoDomain || "").trim() &&
    String(CLOUD.apiBaseUrl || "").trim()
  );

  const MODE_META = {
    quick: {
      label: "Quick test",
      completeLabel: "Quick test complete",
      icon: "i-quick"
    },
    domain: {
      label: "Domain test",
      completeLabel: "Domain test complete",
      icon: "i-domain"
    },
    topic: {
      label: "Topic test",
      completeLabel: "Topic test complete",
      icon: "i-topic"
    },
    full: {
      label: "Full final",
      completeLabel: "Full final complete",
      icon: "i-final"
    }
  };

  const SCREEN_META = {
    overview: { eyebrow: "Study lab", title: "Overview", nav: "overview" },
    quick: { eyebrow: "Quick test", title: "Quick Test", nav: "quick" },
    domain: { eyebrow: "Domain tests", title: "Domain Tests", nav: "domain" },
    topic: { eyebrow: "Topic tests", title: "Topic Tests", nav: "topic" },
    full: { eyebrow: "Full final", title: "Full Final", nav: "full" },
    strength: { eyebrow: "Strength analysis", title: "Strength Analysis", nav: "strength" },
    history: { eyebrow: "Attempt history", title: "History", nav: "history" },
    data: { eyebrow: "Data & portability", title: "Data", nav: "data" }
  };

  const DOMAIN_DESCRIPTIONS = {
    security:
      "Identity, permissions, network boundaries, encryption and detection — the 30% of the exam that also shapes many other questions.",
    resilience:
      "Designs that remove single points of failure, recover inside the required RTO/RPO and keep components loosely coupled.",
    performance:
      "Choose the storage, compute, database, network and data pipeline that fit the access pattern, then remove the bottleneck.",
    cost: "Buy the right capacity, lifecycle data, shrink data-transfer paths and use the cost toolkit to see where money goes."
  };

  const HISTORY_FILTERS = [
    { id: "all", label: "All" },
    { id: "quick", label: "Quick" },
    { id: "domain", label: "Domain" },
    { id: "topic", label: "Topic" },
    { id: "full", label: "Full final" }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const domainMap = new Map(domains.map((domain) => [domain.id, domain]));
  const topicMap = new Map(topics.map((topic) => [topic.id, topic]));
  const serviceMap = new Map(services.map((service) => [service.id, service]));
  const questionMap = new Map(questions.map((question) => [question.id, question]));
  const questionsByDomain = new Map(domains.map((domain) => [domain.id, questions.filter((q) => q.domain === domain.id)]));
  const questionsByTopic = new Map(topics.map((topic) => [topic.id, questions.filter((q) => q.topic === topic.id)]));
  const questionsByService = new Map(services.map((service) => [service.id, questions.filter((q) => q.service === service.id)]));
  const singleQuestions = questions.filter((question) => question.type === "single");

  function buildTopicStrengthWindows() {
    const result = new Map();
    for (const domain of domains) {
      const window = Number(domain.strengthWindow) || 0;
      const domainTopics = topics.filter((topic) => topic.domain === domain.id);
      const rows = domainTopics.map((topic) => ({
        topic,
        count: (questionsByTopic.get(topic.id) || []).length
      }));
      const total = rows.reduce((sum, row) => sum + row.count, 0);
      if (!window || !total) {
        rows.forEach((row) => result.set(row.topic.id, 0));
        continue;
      }
      const allocated = rows.map((row) => {
        const raw = (row.count * window) / total;
        const base = Math.floor(raw);
        return { ...row, raw, size: base, remainder: raw - base };
      });
      let remaining = window - allocated.reduce((sum, row) => sum + row.size, 0);
      allocated
        .slice()
        .sort((a, b) => b.remainder - a.remainder || b.count - a.count || a.topic.id.localeCompare(b.topic.id))
        .forEach((row) => {
          if (remaining > 0) {
            row.size += 1;
            remaining -= 1;
          }
        });
      allocated.forEach((row) => result.set(row.topic.id, row.size));
    }
    return result;
  }

  const topicStrengthWindows = buildTopicStrengthWindows();

  function buildServiceStrengthWindows() {
    const result = new Map();
    for (const service of services) {
      const count = (questionsByService.get(service.id) || []).length;
      if (!count) {
        result.set(service.id, 0);
        continue;
      }
      // 30% of the service's bank is three times its expected scored-question
      // frequency in the 65-question exam. Keep at least one answer per service.
      result.set(service.id, Math.min(count, Math.max(1, Math.round(count * 0.3))));
    }
    return result;
  }

  const serviceStrengthWindows = buildServiceStrengthWindows();

  const state = {
    attempts: [],
    activeTest: null,
    lastResult: null,
    resultOrigin: "overview",
    testOrigin: "overview",
    currentScreen: "overview",
    currentNav: "overview",
    historyFilter: "all",
    reviewFilter: "all",
    topicDetailOpen: false,
    serviceDetailOpen: false,
    timerId: null,
    toastTimer: null,
    storageOk: true,
    importStatus: "",
    auth: {
      configured: CLOUD_ENABLED,
      user: null,
      tokens: null,
      syncStatus: CLOUD_ENABLED ? "signed-out" : "unconfigured",
      syncError: "",
      lastSyncedAt: null,
      justSignedIn: false,
      returnTo: "overview",
      callbackError: "",
      refreshing: null,
      syncPromise: null
    }
  };

  /* ------------------------------------------------------------------------
     Formatting and utility
     ------------------------------------------------------------------------ */

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[character];
    });
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function arraysEqual(left, right) {
    if (left.length !== right.length) return false;
    for (let i = 0; i < left.length; i += 1) {
      if (left[i] !== right[i]) return false;
    }
    return true;
  }

  function formatDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(date);
  }

  function formatDateTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(date);
  }

  function formatClock(totalSeconds) {
    const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remaining = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
    }
    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  }

  function formatDurationWords(totalSeconds) {
    const seconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ${seconds % 60}s`;
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function makeId(prefix = "att") {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `${prefix}-${window.crypto.randomUUID()}`;
    }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function plural(count, singular, pluralWord) {
    return `${count} ${count === 1 ? singular : pluralWord || `${singular}s`}`;
  }

  function icon(name, className = "icon") {
    return `<svg class="${className}" aria-hidden="true"><use href="#${name}"></use></svg>`;
  }

  function showToast(message, tone = "default") {
    const toast = $("#toast");
    if (!toast) return;
    window.clearTimeout(state.toastTimer);
    toast.textContent = message;
    toast.classList.toggle("is-error", tone === "error");
    toast.classList.add("is-visible");
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     Cloud account and history sync
     ------------------------------------------------------------------------ */

  function cloudConfigured() {
    return CLOUD_ENABLED;
  }

  function cloudBaseDomain() {
    return String(CLOUD.cognitoDomain || "").trim().replace(/\/+$/, "");
  }

  function cloudApiBase() {
    return String(CLOUD.apiBaseUrl || "").trim().replace(/\/+$/, "");
  }

  function cloudClientId() {
    return String(CLOUD.clientId || "").trim();
  }

  function cloudScope() {
    return String(CLOUD.scope || "openid email profile").trim();
  }

  function getRedirectUri() {
    return String(CLOUD.redirectUri || "").trim() || `${window.location.origin}/`;
  }

  function getStorageKey() {
    return state.auth.user ? `${USER_STORAGE_PREFIX}${state.auth.user.sub}:v1` : STORAGE_KEY;
  }

  function isCloudSignedIn() {
    return Boolean(CLOUD_ENABLED && state.auth.tokens && state.auth.user);
  }

  function isSignedInAs(userId) {
    return Boolean(userId && isCloudSignedIn() && state.auth.user.sub === userId);
  }

  function base64UrlEncode(bytes) {
    let binary = "";
    for (let index = 0; index < bytes.length; index += 1) {
      binary += String.fromCharCode(bytes[index]);
    }
    return window.btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function randomUrlSafe(bytes = 32) {
    if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
      throw new Error("This browser cannot start a secure sign-in.");
    }
    const values = new Uint8Array(bytes);
    window.crypto.getRandomValues(values);
    return base64UrlEncode(values);
  }

  async function pkceChallenge(verifier) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Sign-in requires a secure HTTPS origin.");
    }
    const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
    return base64UrlEncode(new Uint8Array(digest));
  }

  function decodeJwtPayload(token) {
    const parts = String(token || "").split(".");
    if (parts.length < 2) throw new Error("Invalid sign-in token.");
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const binary = window.atob(padded);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function userFromIdToken(idToken) {
    const claims = decodeJwtPayload(idToken);
    if (!claims.sub) throw new Error("The sign-in token is missing a subject.");
    return {
      sub: claims.sub,
      email: claims.email || claims["cognito:username"] || "",
      name: claims.name || claims.email || claims["cognito:username"] || "Account"
    };
  }

  function readAuthSession() {
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      if (!session || !session.accessToken || !session.idToken) return null;
      return session;
    } catch (error) {
      return null;
    }
  }

  function writeAuthSession(session) {
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    } catch (error) {
      console.warn("Could not persist the sign-in session", error);
    }
  }

  function clearAuthSessionStorage() {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (error) {
      // The in-memory state is cleared even if storage is unavailable.
    }
  }

  function readOAuthTransaction() {
    try {
      const raw = window.sessionStorage.getItem(OAUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function writeOAuthTransaction(transaction) {
    try {
      window.sessionStorage.setItem(OAUTH_STORAGE_KEY, JSON.stringify(transaction));
    } catch (error) {
      throw new Error("This browser could not store a temporary sign-in state.");
    }
  }

  function clearOAuthTransaction() {
    try {
      window.sessionStorage.removeItem(OAUTH_STORAGE_KEY);
    } catch (error) {
      // Nothing else to do.
    }
  }

  function cleanAuthCallbackUrl() {
    const clean = `${window.location.origin}${window.location.pathname}`;
    window.history.replaceState({}, document.title, clean);
  }

  function applySession(session) {
    if (!session || !session.accessToken || !session.idToken) {
      throw new Error("The sign-in session is incomplete.");
    }
    const user = userFromIdToken(session.idToken);
    state.auth.tokens = session;
    state.auth.user = user;
    return user;
  }

  function activateTokenSession(data, previous = null) {
    const accessToken = data.access_token || (previous && previous.accessToken);
    const idToken = data.id_token || (previous && previous.idToken);
    const refreshToken = data.refresh_token || (previous && previous.refreshToken);
    if (!accessToken || !idToken) throw new Error("The sign-in response was incomplete.");
    const expiresIn = Number(data.expires_in);
    const session = {
      accessToken,
      idToken,
      refreshToken: refreshToken || "",
      expiresAt: Date.now() + (Number.isFinite(expiresIn) ? expiresIn : 3600) * 1000,
      scope: data.scope || (previous && previous.scope) || ""
    };
    applySession(session);
    writeAuthSession(session);
    return session;
  }

  function clearSignedInState() {
    state.auth.tokens = null;
    state.auth.user = null;
    state.auth.refreshing = null;
    state.auth.syncPromise = null;
    state.auth.syncError = "";
    state.auth.syncStatus = CLOUD_ENABLED ? "signed-out" : "unconfigured";
    clearAuthSessionStorage();
  }

  async function refreshSession() {
    const current = state.auth.tokens;
    if (!current || !current.refreshToken) {
      throw new Error("Your session has expired. Sign in again.");
    }
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      client_id: cloudClientId(),
      refresh_token: current.refreshToken
    });
    const response = await fetch(`${cloudBaseDomain()}/oauth2/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error_description || data.error || "Could not refresh the sign-in session.");
    }
    return activateTokenSession(data, current);
  }

  async function ensureFreshSession() {
    if (!state.auth.tokens) throw new Error("Sign in to use cloud sync.");
    if (Date.now() < state.auth.tokens.expiresAt - 60000) return state.auth.tokens;
    if (!state.auth.refreshing) {
      state.auth.refreshing = refreshSession().finally(() => {
        state.auth.refreshing = null;
      });
    }
    return state.auth.refreshing;
  }

  function handleAuthFailure() {
    clearSignedInState();
    state.attempts = loadAttempts();
    sortAttempts();
    renderAllDataViews();
    showToast("Session expired. Sign in again.", "error");
  }

  async function handleAuthCallback() {
    const query = new URLSearchParams(window.location.search);
    const code = query.get("code");
    const error = query.get("error");
    if (!code && !error) return false;

    const transaction = readOAuthTransaction();
    clearOAuthTransaction();
    cleanAuthCallbackUrl();

    if (error) {
      throw new Error(query.get("error_description") || "Sign-in was cancelled or failed.");
    }
    if (!transaction || !code || query.get("state") !== transaction.state) {
      throw new Error("Sign-in could not be verified. Please try again.");
    }

    const body = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: cloudClientId(),
      code,
      redirect_uri: transaction.redirectUri || getRedirectUri(),
      code_verifier: transaction.verifier
    });
    const response = await fetch(`${cloudBaseDomain()}/oauth2/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error_description || data.error || "Could not complete sign-in.");
    }
    if (transaction.nonce) {
      const claims = decodeJwtPayload(data.id_token);
      if (claims.nonce !== transaction.nonce) {
        throw new Error("Sign-in could not be verified. Please try again.");
      }
    }
    activateTokenSession(data);
    state.auth.justSignedIn = true;
    state.auth.returnTo = transaction.returnTo || "overview";
    state.auth.syncStatus = "idle";
    return true;
  }

  async function prepareAuth() {
    state.auth.configured = CLOUD_ENABLED;
    state.auth.syncStatus = CLOUD_ENABLED ? "signed-out" : "unconfigured";
    if (!CLOUD_ENABLED) return;

    try {
      const handled = await handleAuthCallback();
      if (handled && state.auth.tokens) return;
    } catch (error) {
      state.auth.callbackError = error.message || "Sign-in failed. Please try again.";
    }

    const stored = readAuthSession();
    if (!stored) return;
    try {
      applySession(stored);
      state.auth.syncStatus = "idle";
      await ensureFreshSession();
    } catch (error) {
      clearSignedInState();
      state.auth.callbackError = "Your session expired. Sign in again.";
    }
  }

  async function startSignIn() {
    if (!CLOUD_ENABLED) {
      showToast("Cloud sign-in is not configured in this build.", "error");
      return;
    }
    if (state.activeTest) {
      showToast("Finish or exit the current test before signing in.", "error");
      return;
    }
    try {
      const verifier = randomUrlSafe(32);
      const challenge = await pkceChallenge(verifier);
      const transaction = {
        verifier,
        state: randomUrlSafe(16),
        nonce: randomUrlSafe(16),
        redirectUri: getRedirectUri(),
        returnTo: ["overview", "quick", "domain", "topic", "full", "strength", "history", "data"].includes(state.currentScreen)
          ? state.currentScreen
          : "overview"
      };
      writeOAuthTransaction(transaction);
      const params = new URLSearchParams({
        response_type: "code",
        client_id: cloudClientId(),
        redirect_uri: transaction.redirectUri,
        scope: cloudScope(),
        state: transaction.state,
        code_challenge: challenge,
        code_challenge_method: "S256",
        nonce: transaction.nonce
      });
      window.location.assign(`${cloudBaseDomain()}/oauth2/authorize?${params.toString()}`);
    } catch (error) {
      showToast(error.message || "Could not start sign-in.", "error");
    }
  }

  function signOut() {
    if (state.activeTest) {
      showToast("Finish or exit the current test before signing out.", "error");
      return;
    }
    clearSignedInState();
    state.auth.justSignedIn = false;
    state.attempts = loadAttempts();
    sortAttempts();
    renderAllDataViews();
    if (CLOUD_ENABLED) {
      const params = new URLSearchParams({
        client_id: cloudClientId(),
        logout_uri: getRedirectUri()
      });
      window.location.assign(`${cloudBaseDomain()}/logout?${params.toString()}`);
    } else {
      showToast("Signed out.");
    }
  }

  async function cloudRequest(path, { method = "GET", payload = null } = {}) {
    if (!CLOUD_ENABLED) throw new Error("Cloud sync is not configured.");
    let session = await ensureFreshSession();
    const request = (token) => fetch(`${cloudApiBase()}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(payload !== null ? { "Content-Type": "application/json" } : {})
      },
      body: payload !== null ? JSON.stringify(payload) : undefined
    });
    let response = await request(session.accessToken);
    if (response.status === 401) {
      try {
        session = await refreshSession();
      } catch (error) {
        handleAuthFailure();
        throw new Error("Session expired. Sign in again.");
      }
      response = await request(session.accessToken);
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || `Cloud request failed (${response.status}).`);
    }
    return data;
  }

  async function fetchCloudAttempts() {
    const result = await cloudRequest("/attempts");
    return Array.isArray(result.attempts) ? result.attempts : [];
  }

  async function uploadAttemptsToCloud(attempts) {
    if (!isCloudSignedIn() || !Array.isArray(attempts) || !attempts.length) return 0;
    let saved = 0;
    for (let index = 0; index < attempts.length; index += 100) {
      const batch = attempts.slice(index, index + 100);
      const result = await cloudRequest("/attempts", { method: "POST", payload: { attempts: batch } });
      saved += Number(result.saved) || 0;
    }
    return saved;
  }

  function mergeAttemptCollections(...collections) {
    const merged = new Map();
    for (const collection of collections) {
      for (const attempt of collection || []) {
        if (attempt && typeof attempt.id === "string" && attempt.id) {
          merged.set(attempt.id, attempt);
        }
      }
    }
    return Array.from(merged.values()).sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());
  }

  async function syncCloudHistory({ silent = false } = {}) {
    if (!isCloudSignedIn()) return;
    if (state.auth.syncPromise) return state.auth.syncPromise;
    const userId = state.auth.user.sub;
    state.auth.syncStatus = "syncing";
    state.auth.syncError = "";
    renderAuthUi();
    state.auth.syncPromise = (async () => {
      try {
        const remote = await fetchCloudAttempts();
        if (!isSignedInAs(userId)) return;
        const local = loadAttempts();
        const remoteIds = new Set(remote.map((attempt) => attempt && attempt.id).filter(Boolean));
        const localOnly = local.filter((attempt) => attempt && attempt.id && !remoteIds.has(attempt.id));
        const merged = mergeAttemptCollections(local, remote);
        state.attempts = merged;
        sortAttempts();
        saveAttempts();
        if (localOnly.length) await uploadAttemptsToCloud(localOnly);
        if (!isSignedInAs(userId)) return;
        state.auth.syncStatus = "synced";
        state.auth.lastSyncedAt = new Date().toISOString();
        renderAllDataViews();
        if (!silent) showToast("Cloud history synced.");
      } catch (error) {
        if (isSignedInAs(userId)) {
          state.auth.syncStatus = "error";
          state.auth.syncError = error.message || "Cloud sync failed.";
          renderAuthUi();
          if (!silent) showToast("Cloud sync failed. Local history is still available.", "error");
        }
      } finally {
        state.auth.syncPromise = null;
      }
    })();
    return state.auth.syncPromise;
  }

  async function pushAttemptsToCloud(attempts, { silent = false } = {}) {
    if (!isCloudSignedIn() || !Array.isArray(attempts) || !attempts.length) return;
    const userId = state.auth.user.sub;
    state.auth.syncStatus = "syncing";
    state.auth.syncError = "";
    renderAuthUi();
    try {
      await uploadAttemptsToCloud(attempts);
      if (!isSignedInAs(userId)) return;
      state.auth.syncStatus = "synced";
      state.auth.lastSyncedAt = new Date().toISOString();
      renderAuthUi();
    } catch (error) {
      if (isSignedInAs(userId)) {
        state.auth.syncStatus = "error";
        state.auth.syncError = error.message || "Cloud sync failed.";
        renderAuthUi();
        if (!silent) showToast("Saved locally. Cloud sync failed; it will retry on the next sync.", "error");
      }
    }
  }

  async function migrateGuestAttempts({ confirmFirst = true } = {}) {
    if (!isCloudSignedIn()) return;
    const guest = loadAttempts(STORAGE_KEY);
    if (!guest.length) {
      showToast("There are no guest attempts to move.");
      return;
    }
    if (confirmFirst) {
      const proceed = window.confirm(`Move ${plural(guest.length, "local guest attempt")} into this cloud account?`);
      if (!proceed) return;
    }
    const existing = new Set(state.attempts.map((attempt) => attempt.id));
    const newAttempts = guest.filter((attempt) => !existing.has(attempt.id));
    state.attempts = mergeAttemptCollections(state.attempts, guest);
    sortAttempts();
    saveAttempts();
    if (state.storageOk) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        console.warn("Could not clear guest history", error);
      }
    }
    renderAllDataViews();
    if (newAttempts.length) await pushAttemptsToCloud(newAttempts, { silent: true });
    showToast(`Moved ${plural(guest.length, "attempt")} into your cloud account.`);
  }

  /* ------------------------------------------------------------------------
     Storage
     ------------------------------------------------------------------------ */

  function checkStorage() {
    try {
      const key = "__saa_lab_probe__";
      window.localStorage.setItem(key, "1");
      window.localStorage.removeItem(key);
      return true;
    } catch (error) {
      return false;
    }
  }

  function sortAttempts() {
    state.attempts.sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());
  }

  function loadAttempts(storageKey = getStorageKey()) {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.attempts) ? parsed.attempts : [];
      return list.filter((attempt) => attempt && Array.isArray(attempt.items) && typeof attempt.mode === "string");
    } catch (error) {
      console.warn("Could not read saved history", error);
      return [];
    }
  }

  function saveAttempts(storageKey = getStorageKey()) {
    if (!state.storageOk) return;
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ schemaVersion: meta.schemaVersion, savedAt: new Date().toISOString(), attempts: state.attempts })
      );
    } catch (error) {
      state.storageOk = false;
      console.warn("Could not save history", error);
      showToast("Local storage is unavailable. History will not persist.", "error");
    }
  }

  /* ------------------------------------------------------------------------
     Attempt construction and normalization
     ------------------------------------------------------------------------ */

  function titleForMode(mode, scope, items = []) {
    if (mode === "quick") return "Quick Test";
    if (mode === "full") return "Full Final Test";
    if (mode === "domain") {
      const domain = domainMap.get(scope && scope.domainId);
      if (domain) return `${domain.name} · Domain Test`;
      const domainsInItems = new Set(items.map((item) => item.domain));
      if (domainsInItems.size === 1) {
        const fallbackDomain = domainMap.get(Array.from(domainsInItems)[0]);
        if (fallbackDomain) return `${fallbackDomain.name} · Domain Test`;
      }
      return "Domain Test";
    }
    if (mode === "topic") {
      const topic = topicMap.get(scope && scope.topicId);
      if (topic) return `${topic.name} · Topic Test`;
      const topicsInItems = new Set(items.map((item) => item.topic));
      if (topicsInItems.size === 1) {
        const fallbackTopic = topicMap.get(Array.from(topicsInItems)[0]);
        if (fallbackTopic) return `${fallbackTopic.name} · Topic Test`;
      }
      return "Topic Test";
    }
    return "Practice test";
  }

  function normalizeScope(mode, rawScope, items) {
    if (mode === "quick" || mode === "full") return {};
    if (mode === "domain") {
      let domainId = rawScope && rawScope.domainId;
      if (!domainId) {
        const domainsInItems = new Set(items.map((item) => item.domain));
        if (domainsInItems.size === 1) domainId = Array.from(domainsInItems)[0];
      }
      return domainMap.has(domainId) ? { domainId } : null;
    }
    if (mode === "topic") {
      let topicId = rawScope && rawScope.topicId;
      if (!topicId) {
        const topicsInItems = new Set(items.map((item) => item.topic));
        if (topicsInItems.size === 1) topicId = Array.from(topicsInItems)[0];
      }
      return topicMap.has(topicId) ? { topicId } : null;
    }
    return null;
  }

  function buildBreakdowns(items) {
    const domainBreakdown = domains
      .map((domain) => {
        const relevant = items.filter((item) => item.domain === domain.id);
        if (!relevant.length) return null;
        const correct = relevant.filter((item) => item.isCorrect).length;
        return {
          domainId: domain.id,
          domainName: domain.name,
          shortName: domain.shortName,
          total: relevant.length,
          answered: relevant.filter((item) => item.answered).length,
          correct,
          percent: Math.round((correct / relevant.length) * 100)
        };
      })
      .filter(Boolean);

    const topicBreakdown = topics
      .map((topic) => {
        const relevant = items.filter((item) => item.topic === topic.id);
        if (!relevant.length) return null;
        const correct = relevant.filter((item) => item.isCorrect).length;
        return {
          topicId: topic.id,
          topicName: topic.name,
          domainId: topic.domain,
          total: relevant.length,
          answered: relevant.filter((item) => item.answered).length,
          correct,
          percent: Math.round((correct / relevant.length) * 100)
        };
      })
      .filter(Boolean);

    return { domainBreakdown, topicBreakdown };
  }

  function buildAttempt({ id, mode, title, scope, startedAt, completedAt, timeSpentSec, timeLimitSec, items }) {
    const questionCount = items.length;
    const answeredCount = items.filter((item) => item.answered).length;
    const correctCount = items.filter((item) => item.isCorrect).length;
    const { domainBreakdown, topicBreakdown } = buildBreakdowns(items);

    return {
      id: id || makeId("att"),
      mode,
      title,
      scope: scope || {},
      questionBankVersion: meta.bankVersion,
      schemaVersion: meta.schemaVersion,
      startedAt,
      completedAt,
      timeSpentSec: Math.max(0, Math.round(Number(timeSpentSec) || 0)),
      timeLimitSec: timeLimitSec ? Math.round(Number(timeLimitSec)) : null,
      questionCount,
      answeredCount,
      correctCount,
      percent: questionCount ? Math.round((correctCount / questionCount) * 100) : 0,
      domainBreakdown,
      topicBreakdown,
      items
    };
  }

  function normalizeImportedAttempt(raw) {
    if (!raw || typeof raw !== "object" || !MODE_META[raw.mode]) return null;
    if (!Array.isArray(raw.items) || raw.items.length === 0) return null;

    const items = [];
    for (const rawItem of raw.items) {
      if (!rawItem || typeof rawItem !== "object" || !questionMap.has(rawItem.questionId)) return null;
      const question = questionMap.get(rawItem.questionId);
      if (!Array.isArray(rawItem.selected)) return null;
      const selected = Array.from(
        new Set(rawItem.selected.filter((value) => Number.isInteger(value) && value >= 0 && value < question.options.length))
      ).sort((a, b) => a - b);
      const answered = selected.length > 0;
      items.push({
        questionId: question.id,
        domain: question.domain,
        topic: question.topic,
        service: question.service,
        selected,
        answered,
        isCorrect: answered && arraysEqual(selected, question.correct)
      });
    }

    const completedMs = Date.parse(raw.completedAt);
    if (!Number.isFinite(completedMs)) return null;
    const startedMs = Number.isFinite(Date.parse(raw.startedAt)) ? Date.parse(raw.startedAt) : completedMs;
    const scope = normalizeScope(raw.mode, raw.scope, items);
    if (!scope) return null;

    const title =
      typeof raw.title === "string" && raw.title.trim()
        ? raw.title.trim().slice(0, 140)
        : titleForMode(raw.mode, scope, items);
    const id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim().slice(0, 120) : makeId("att");
    const timeLimit = Number(raw.timeLimitSec);
    const elapsed =
      Number.isFinite(Number(raw.timeSpentSec)) && Number(raw.timeSpentSec) >= 0
        ? Number(raw.timeSpentSec)
        : Math.max(0, Math.round((completedMs - startedMs) / 1000));

    return buildAttempt({
      id,
      mode: raw.mode,
      title,
      scope,
      startedAt: new Date(startedMs).toISOString(),
      completedAt: new Date(completedMs).toISOString(),
      timeSpentSec: elapsed,
      timeLimitSec: Number.isFinite(timeLimit) && timeLimit > 0 ? timeLimit : null,
      items
    });
  }

  /* ------------------------------------------------------------------------
     Question selection
     ------------------------------------------------------------------------ */

  function computeQuickQuota(total) {
    const entries = domains.map((domain) => ({
      id: domain.id,
      exact: (total * domain.weight) / 100
    }));
    const quotas = new Map(entries.map((entry) => [entry.id, Math.floor(entry.exact)]));
    let remaining = total - Array.from(quotas.values()).reduce((sum, value) => sum + value, 0);
    const ranked = entries.slice().sort((a, b) => (b.exact - Math.floor(b.exact)) - (a.exact - Math.floor(a.exact)));
    let index = 0;
    while (remaining > 0) {
      const entry = ranked[index % ranked.length];
      quotas.set(entry.id, quotas.get(entry.id) + 1);
      remaining -= 1;
      index += 1;
    }
    return quotas;
  }

  function quickQuotaText() {
    const quotas = computeQuickQuota(meta.quickCount);
    return domains.map((domain) => quotas.get(domain.id)).join(" / ");
  }

  function getQuickUsage() {
    const usage = new Map();
    for (const attempt of state.attempts) {
      if (attempt.mode !== "quick") continue;
      for (const item of attempt.items) {
        usage.set(item.questionId, (usage.get(item.questionId) || 0) + 1);
      }
    }
    return usage;
  }

  function selectQuickQuestions() {
    const quota = computeQuickQuota(meta.quickCount);
    const quickAttempts = state.attempts
      .filter((attempt) => attempt.mode === "quick")
      .slice()
      .sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());
    const recentIds = new Set(
      quickAttempts
        .slice(-2)
        .flatMap((attempt) => attempt.items.map((item) => item.questionId))
    );
    const usage = getQuickUsage();
    const selected = [];
    const selectedIds = new Set();

    for (const domain of domains) {
      const target = quota.get(domain.id) || 0;
      const pool = singleQuestions.filter((question) => question.domain === domain.id && !selectedIds.has(question.id));
      let eligible = pool.filter((question) => !recentIds.has(question.id));
      if (eligible.length < target) eligible = pool;
      eligible = shuffle(eligible).sort((a, b) => (usage.get(a.id) || 0) - (usage.get(b.id) || 0));
      for (const question of eligible.slice(0, target)) {
        selected.push(question);
        selectedIds.add(question.id);
      }
    }

    if (selected.length < meta.quickCount) {
      const fallback = shuffle(singleQuestions.filter((question) => !selectedIds.has(question.id))).sort(
        (a, b) => (usage.get(a.id) || 0) - (usage.get(b.id) || 0)
      );
      for (const question of fallback) {
        if (selected.length >= meta.quickCount) break;
        selected.push(question);
        selectedIds.add(question.id);
      }
    }

    return shuffle(selected.slice(0, meta.quickCount));
  }

  function selectDomainQuestions(domainId) {
    const domain = domainMap.get(domainId);
    if (!domain) return [];
    return shuffle(questionsByDomain.get(domainId) || []).slice(0, domain.testSize);
  }

  function getTopicTestSize(topicId) {
    const count = (questionsByTopic.get(topicId) || []).length;
    if (!count) return 0;
    return Math.min(15, Math.max(5, Math.round(count * 0.5)));
  }

  function selectTopicQuestions(topicId) {
    const target = getTopicTestSize(topicId);
    return shuffle(questionsByTopic.get(topicId) || []).slice(0, target);
  }

  function selectFullQuestions() {
    const selected = [];
    for (const domain of domains) {
      selected.push(...selectDomainQuestions(domain.id));
    }
    return shuffle(selected);
  }

  /* ------------------------------------------------------------------------
     Strength
     ------------------------------------------------------------------------ */

  function getAllAnswerRecords() {
    const attempts = state.attempts
      .slice()
      .sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());
    const records = [];
    for (const attempt of attempts) {
      for (const item of attempt.items) {
        if (!item.answered) continue;
        const question = questionMap.get(item.questionId);
        const domain = item.domain || (question && question.domain);
        const topic = item.topic || (question && question.topic);
        const service = item.service || (question && question.service);
        if (!domain) continue;
        records.push({
          questionId: item.questionId,
          domain,
          topic,
          service,
          isCorrect: Boolean(item.isCorrect),
          completedAt: attempt.completedAt
        });
      }
    }
    return records;
  }

  function getStrength(records, window = 0) {
    const total = records.length;
    const correct = records.filter((record) => record.isCorrect).length;
    const percent = total ? Math.round((correct / total) * 100) : null;
    let label = "No data";
    let tone = "empty";
    if (total > 0) {
      if (total < 3) {
        label = "Early signal";
        tone = "early";
      } else if (percent >= 80) {
        label = "Strong";
        tone = "strong";
      } else if (percent >= 60) {
        label = "Building";
        tone = "building";
      } else {
        label = "Focus area";
        tone = "low";
      }
    }
    return { total, correct, percent, label, tone, window };
  }

  function getStrengthMaps() {
    const records = getAllAnswerRecords();
    const domainStrength = new Map();
    const topicStrength = new Map();
    const serviceStrength = new Map();
    for (const domain of domains) {
      const window = Number(domain.strengthWindow) || 0;
      const relevant = records.filter((record) => record.domain === domain.id);
      domainStrength.set(domain.id, getStrength(window ? relevant.slice(-window) : [], window));
    }
    for (const topic of topics) {
      const window = topicStrengthWindows.get(topic.id) || 0;
      const relevant = records.filter((record) => record.topic === topic.id);
      topicStrength.set(topic.id, getStrength(window ? relevant.slice(-window) : [], window));
    }
    for (const service of services) {
      const window = serviceStrengthWindows.get(service.id) || 0;
      const relevant = records.filter((record) => record.service === service.id);
      serviceStrength.set(service.id, getStrength(window ? relevant.slice(-window) : [], window));
    }
    return { records, domainStrength, topicStrength, serviceStrength };
  }

  function strengthStatusClass(strength) {
    return `is-${strength.tone}`;
  }

  /* ------------------------------------------------------------------------
     Rendering helpers
     ------------------------------------------------------------------------ */

  function domainIconName(mode) {
    return (MODE_META[mode] && MODE_META[mode].icon) || "i-final";
  }

  function attemptRowMarkup(attempt) {
    return `
      <button class="attempt-row" type="button" data-review-attempt="${escapeHtml(attempt.id)}">
        <span class="attempt-icon" data-mode="${escapeHtml(attempt.mode)}">${icon(domainIconName(attempt.mode))}</span>
        <span class="attempt-main">
          <span class="attempt-title">${escapeHtml(attempt.title)}</span>
          <span class="attempt-meta">${escapeHtml(formatDate(attempt.completedAt))} · ${attempt.answeredCount}/${attempt.questionCount} answered</span>
        </span>
        <span class="attempt-score">
          <strong>${attempt.percent}%</strong>
          <span>${attempt.correctCount}/${attempt.questionCount}</span>
        </span>
        ${icon("i-chevron-right", "icon icon-small")}
      </button>
    `;
  }

  function quickQuotaTextMarkup() {
    return quickQuotaText();
  }

  function emptyInlineMarkup(message) {
    return `
      <div class="empty-inline">
        <span class="empty-mini">${icon("i-info")}</span>
        <span>${escapeHtml(message)}</span>
      </div>
    `;
  }

  function renderHeroBars() {
    const container = $("#heroBars");
    if (!container) return;
    container.innerHTML = domains
      .map(
        (domain) => `
          <div class="ticket-bar-row" data-domain="${escapeHtml(domain.id)}">
            <div class="ticket-bar-head">
              <span><i class="domain-dot"></i>${escapeHtml(domain.shortName)}</span>
              <strong>${domain.weight}%</strong>
            </div>
            <div class="ticket-bar-track"><span style="width:${domain.weight}%"></span></div>
          </div>
        `
      )
      .join("");
  }

  function renderOverviewDomains() {
    const container = $("#overviewDomains");
    if (!container) return;
    const { domainStrength } = getStrengthMaps();
    container.innerHTML = domains
      .map((domain) => {
        const strength = domainStrength.get(domain.id);
        const topicsForDomain = topics.filter((topic) => topic.domain === domain.id);
        const strengthText = strength.percent === null ? "—" : `${strength.percent}%`;
        const sampleText = strength.total ? `${strength.total} of ${strength.window}` : "No data";
        return `
          <article class="domain-card" data-domain="${escapeHtml(domain.id)}">
            <div class="domain-card-top">
              <span class="domain-card-number">${escapeHtml(domain.number)}</span>
              <span class="domain-weight">${domain.weight}% of exam</span>
            </div>
            <h3 class="domain-card-name">${escapeHtml(domain.name)}</h3>
            <p class="domain-card-tagline">${escapeHtml(domain.tagline)}</p>
            <div class="domain-card-meta">
              <span>${plural(topicsForDomain.length, "topic")}</span>
              <span>${domain.testSize}-question test</span>
            </div>
            <div class="domain-card-footer">
              <div class="strength-inline" title="Last ${strength.window} answered questions: ${sampleText}">
                <div class="strength-inline-top"><span>Last ${strength.window}</span><strong>${strengthText}</strong></div>
                <div class="bar"><span style="width:${strength.percent === null ? 0 : strength.percent}%"></span></div>
              </div>
              <button class="btn btn-small btn-dark" type="button" data-start-domain="${escapeHtml(domain.id)}">
                Start test ${icon("i-arrow-right", "icon icon-small")}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderOverviewRecent() {
    const container = $("#recentAttempts");
    if (!container) return;
    if (!state.attempts.length) {
      container.innerHTML = `
        <div class="empty-state" style="min-height:170px">
          <span class="empty-icon">${icon("i-history")}</span>
          <h3>No attempts yet</h3>
          <p>Your results will appear here. Every submitted test feeds the strength profile.</p>
          <button class="btn btn-primary btn-small" type="button" data-start-quick>Start quick test</button>
        </div>
      `;
      return;
    }
    const recent = state.attempts.slice().sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()).slice(0, 3);
    container.innerHTML = recent.map(attemptRowMarkup).join("");
  }

  function renderOverviewStrength() {
    const container = $("#overviewStrength");
    if (!container) return;
    const { records, domainStrength } = getStrengthMaps();
    if (!records.length) {
      container.innerHTML = `
        <div class="pulse-empty">
          <span class="empty-icon">${icon("i-strength")}</span>
          <h3>Your evidence starts here.</h3>
          <p>Your most recent answers, sized to the exam blueprint, will shape this pulse.</p>
          <button class="btn btn-outline btn-small" type="button" data-route="strength">Open strength analysis</button>
        </div>
      `;
      return;
    }
    container.innerHTML = domains
      .map((domain) => {
        const strength = domainStrength.get(domain.id);
        const sample = strength.total ? `${strength.total} of ${strength.window} answers` : "No answers yet";
        return `
          <div class="pulse-row" data-domain="${escapeHtml(domain.id)}">
            <div class="pulse-head">
              <span><i class="domain-dot"></i>${escapeHtml(domain.shortName)}</span>
              <strong>${strength.percent === null ? "—" : `${strength.percent}%`}</strong>
            </div>
            <div class="bar"><span style="width:${strength.percent === null ? 0 : strength.percent}%"></span></div>
            <span class="pulse-sample">${sample}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderQuickRecent() {
    const container = $("#quickRecent");
    if (!container) return;
    const recent = state.attempts
      .filter((attempt) => attempt.mode === "quick")
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
      .slice(0, 2);
    if (!recent.length) {
      container.innerHTML = emptyInlineMarkup("No quick sets yet. Your next one will use a fresh mix.");
      return;
    }
    container.innerHTML = recent.map(attemptRowMarkup).join("");
  }

  function renderDomainTests() {
    const container = $("#domainTestCards");
    if (!container) return;
    container.innerHTML = domains
      .map((domain) => {
        const domainTopics = topics.filter((topic) => topic.domain === domain.id);
        const chips = domainTopics.map((topic) => `<span class="domain-topic-chip">${escapeHtml(topic.name)}</span>`).join("");
        return `
          <article class="domain-test-card" data-domain="${escapeHtml(domain.id)}">
            <div class="domain-test-head">
              <div>
                <span class="eyebrow">Domain ${escapeHtml(domain.number)}</span>
                <h2>${escapeHtml(domain.name)}</h2>
              </div>
              <div class="domain-test-number">${domain.testSize}</div>
            </div>
            <p>${escapeHtml(DOMAIN_DESCRIPTIONS[domain.id])}</p>
            <div class="domain-topic-chips">${chips}</div>
            <div class="domain-test-footer">
              <div class="domain-test-spec">
                <strong>${domain.testSize}-question test</strong>
                <span>${domain.weight}% of scored content · random from ${questionsByDomain.get(domain.id).length}</span>
              </div>
              <button class="btn btn-primary btn-small" type="button" data-start-domain="${escapeHtml(domain.id)}">
                Start domain test ${icon("i-arrow-right", "icon icon-small")}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderTopicTests() {
    const container = $("#topicTestGroups");
    if (!container) return;
    const { topicStrength } = getStrengthMaps();
    const blocks = domains
      .map((domain) => {
        const domainTopics = topics.filter((topic) => topic.domain === domain.id);
        const cards = domainTopics
          .map((topic) => {
            const topicQuestions = questionsByTopic.get(topic.id) || [];
            const testSize = getTopicTestSize(topic.id);
            const strength = topicStrength.get(topic.id);
            let strengthHtml = `<span class="topic-strength-pill">New</span>`;
            if (strength.total) {
              const pillClass = strength.tone === "strong" ? "is-strong" : strength.tone === "low" ? "is-low" : "";
              strengthHtml = `<span class="topic-strength-pill ${pillClass}">${strength.percent}% strength</span>`;
            }
            return `
              <article class="topic-card" data-domain="${escapeHtml(domain.id)}">
                <div class="topic-card-top">
                  <span class="topic-count" title="Test draws ${testSize} of ${topicQuestions.length} questions">${topicQuestions.length} Q bank</span>
                  ${strengthHtml}
                </div>
                <h3>${escapeHtml(topic.name)}</h3>
                <p>${escapeHtml(topic.summary)}</p>
                <button class="btn btn-outline btn-small" type="button" data-start-topic="${escapeHtml(topic.id)}">
                  Start ${testSize}-question test ${icon("i-arrow-right", "icon icon-small")}
                </button>
              </article>
            `;
          })
          .join("");
        return `
          <section class="topic-domain-block" data-domain="${escapeHtml(domain.id)}">
            <div class="topic-domain-head">
              <div><i class="domain-dot"></i><h2>${escapeHtml(domain.name)}</h2></div>
              <span>${plural(domainTopics.length, "topic")}</span>
            </div>
            <div class="topic-grid">${cards}</div>
          </section>
        `;
      })
      .join("");
    container.innerHTML = blocks;
  }

  function renderStrengthView() {
    const domainContainer = $("#domainStrengthGrid");
    const topicContainer = $("#topicStrengthGroups");
    const serviceContainer = $("#serviceStrengthGroups");
    if (!domainContainer || !topicContainer) return;
    const { domainStrength, topicStrength, serviceStrength } = getStrengthMaps();

    domainContainer.innerHTML = domains
      .map((domain) => {
        const strength = domainStrength.get(domain.id);
        const sample = strength.total ? `${strength.total} of ${strength.window}` : "no data";
        return `
          <article class="strength-card" data-domain="${escapeHtml(domain.id)}">
            <div class="strength-card-head">
              <span><i class="domain-dot"></i>${escapeHtml(domain.shortName)}</span>
              <span class="soft-chip">n = ${strength.total} / ${strength.window}</span>
            </div>
            <h3>${escapeHtml(domain.name)}</h3>
            <div class="strength-number">${strength.percent === null ? "—" : `${strength.percent}%`}</div>
            <span class="strength-status ${strengthStatusClass(strength)}">${escapeHtml(strength.label)}</span>
            <p class="strength-sample">${sample === "no data" ? "No answered questions yet" : `Based on ${sample} answered questions`}</p>
            <div class="bar"><span style="width:${strength.percent === null ? 0 : strength.percent}%"></span></div>
          </article>
        `;
      })
      .join("");

    topicContainer.innerHTML = domains
      .map((domain) => {
        const domainTopics = topics.filter((topic) => topic.domain === domain.id);
        const rows = domainTopics
          .map((topic) => {
            const strength = topicStrength.get(topic.id);
            return `
              <div class="topic-strength-row" data-topic="${escapeHtml(topic.id)}">
                <div class="topic-strength-main">
                  <span>${escapeHtml(topic.name)}</span>
                  <div class="bar"><span style="width:${strength.percent === null ? 0 : strength.percent}%"></span></div>
                </div>
                <div class="topic-strength-numbers">
                  <strong>${strength.percent === null ? "—" : `${strength.percent}%`}</strong>
                  <span>${strength.total} of ${strength.window} answers</span>
                </div>
              </div>
            `;
          })
          .join("");
        return `
          <section class="topic-strength-group" data-domain="${escapeHtml(domain.id)}">
            <div class="topic-strength-group-head">
              <h3>${escapeHtml(domain.name)}</h3>
              <span>${plural(domainTopics.length, "topic")}</span>
            </div>
            <div class="topic-strength-list">${rows}</div>
          </section>
        `;
      })
      .join("");

    if (serviceContainer) {
      serviceContainer.innerHTML = serviceCategories
        .map((category) => {
          const categoryServices = services.filter((service) => service.category === category);
          if (!categoryServices.length) return "";
          const rows = categoryServices
            .map((service) => {
              const strength = serviceStrength.get(service.id);
              return `
                <div class="topic-strength-row service-strength-row" data-service="${escapeHtml(service.id)}">
                  <div class="topic-strength-main">
                    <span>${escapeHtml(service.name)}</span>
                    <div class="bar"><span style="width:${strength.percent === null ? 0 : strength.percent}%"></span></div>
                  </div>
                  <div class="topic-strength-numbers">
                    <strong>${strength.percent === null ? "—" : `${strength.percent}%`}</strong>
                    <span>${strength.total} of ${strength.window} answers</span>
                  </div>
                </div>
              `;
            })
            .join("");
          const hasData = categoryServices.some((service) => (serviceStrength.get(service.id) || {}).total > 0);
          return `
            <details class="service-strength-group" data-service-category="${escapeHtml(category)}"${hasData ? " open" : ""}>
              <summary class="service-strength-group-head">
                <h3>${escapeHtml(category)}</h3>
                <span>${plural(categoryServices.length, "service")}</span>
              </summary>
              <div class="topic-strength-list service-strength-list">${rows}</div>
            </details>
          `;
        })
        .join("");
    }

    const wrap = $("#topicStrengthWrap");
    const toggle = $("#topicToggle");
    if (wrap) wrap.hidden = !state.topicDetailOpen;
    if (toggle) toggle.setAttribute("aria-checked", String(state.topicDetailOpen));

    const serviceWrap = $("#serviceStrengthWrap");
    const serviceToggle = $("#serviceToggle");
    if (serviceWrap) serviceWrap.hidden = !state.serviceDetailOpen;
    if (serviceToggle) serviceToggle.setAttribute("aria-checked", String(state.serviceDetailOpen));
  }

  function renderHistoryFilters() {
    const container = $("#historyFilters");
    if (!container) return;
    container.innerHTML = HISTORY_FILTERS.map(
      (filter) => `
        <button class="filter-chip ${state.historyFilter === filter.id ? "is-active" : ""}" type="button" data-history-filter="${filter.id}" aria-pressed="${state.historyFilter === filter.id}">
          ${escapeHtml(filter.label)}
        </button>
      `
    ).join("");
  }

  function historyItemMarkup(attempt) {
    return `
      <article class="history-item">
        <span class="attempt-icon" data-mode="${escapeHtml(attempt.mode)}">${icon(domainIconName(attempt.mode))}</span>
        <div class="history-main">
          <h3>${escapeHtml(attempt.title)}</h3>
          <p>${escapeHtml(formatDate(attempt.completedAt))} · ${attempt.answeredCount}/${attempt.questionCount} answered · ${escapeHtml(formatDurationWords(attempt.timeSpentSec))}</p>
        </div>
        <div class="history-score">
          <strong>${attempt.percent}%</strong>
          <span>${attempt.correctCount}/${attempt.questionCount}</span>
        </div>
        <button class="btn btn-outline btn-small" type="button" data-review-attempt="${escapeHtml(attempt.id)}">Review</button>
      </article>
    `;
  }

  function renderHistory() {
    renderHistoryFilters();
    const container = $("#historyList");
    if (!container) return;
    const sorted = state.attempts
      .slice()
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
    const filtered = state.historyFilter === "all" ? sorted : sorted.filter((attempt) => attempt.mode === state.historyFilter);
    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">${icon("i-history")}</span>
          <h3>${state.attempts.length ? "Nothing in this view" : "No attempts yet"}</h3>
          <p>${state.attempts.length ? "Choose another filter, or begin a new test to add to the trail." : "Submit a quick test, domain test, topic test or full final and it will appear here."}</p>
          ${
            state.attempts.length
              ? `<button class="btn btn-outline btn-small" type="button" data-history-filter="all">Show all attempts</button>`
              : `<button class="btn btn-primary btn-small" type="button" data-start-quick>Start quick test</button>`
          }
        </div>
      `;
      return;
    }
    container.innerHTML = `<div class="history-list">${filtered.map(historyItemMarkup).join("")}</div>`;
  }

  function renderData() {
    const attemptCount = $("#dataAttemptCount");
    if (attemptCount) attemptCount.textContent = String(state.attempts.length);
    const storageSize = $("#storageSize");
    if (storageSize) {
      let bytes = 0;
      try {
        bytes = new Blob([window.localStorage.getItem(getStorageKey()) || ""]).size;
      } catch (error) {
        bytes = 0;
      }
      storageSize.textContent = formatBytes(bytes);
    }
    const importStatus = $("#importStatus");
    if (importStatus) {
      let message = state.importStatus;
      if (!state.storageOk) {
        message = "Local storage is unavailable in this browser mode. History will not survive a refresh.";
      }
      importStatus.textContent = message;
      importStatus.classList.toggle("is-error", !state.storageOk);
    }
  }

  function cloudSyncMeta() {
    if (!CLOUD_ENABLED) return { label: "Not configured", className: "is-muted" };
    if (!isCloudSignedIn()) return { label: "Local only", className: "is-muted" };
    if (state.auth.syncStatus === "syncing") return { label: "Syncing", className: "is-syncing" };
    if (state.auth.syncStatus === "error") return { label: "Sync issue", className: "is-error" };
    if (state.auth.syncStatus === "synced") return { label: "Synced", className: "is-ok" };
    return { label: "Signed in", className: "is-ok" };
  }

  function renderCloudPanel() {
    const container = $("#cloudPanel");
    if (!container) return;
    if (!CLOUD_ENABLED) {
      container.innerHTML = `
        <div class="cloud-panel-head">
          <div>
            <span class="eyebrow">Cloud account</span>
            <h2>Cloud sync is not configured.</h2>
          </div>
          <span class="cloud-chip is-muted">Local only</span>
        </div>
        <p>This build has no Cognito or API settings. Deploy <code>cloud/template.yaml</code> and run <code>cloud/write-frontend-config.sh</code> to enable sign-in. The lab keeps working locally in the meantime.</p>
      `;
      return;
    }
    if (!isCloudSignedIn()) {
      container.innerHTML = `
        <div class="cloud-panel-head">
          <div>
            <span class="eyebrow">Cloud account</span>
            <h2>Sync your history to AWS.</h2>
          </div>
          <span class="cloud-chip is-muted">Signed out</span>
        </div>
        <p>Sign in or create an account with Amazon Cognito. Attempts are stored under your account in DynamoDB and can be restored on another device. You can keep using the lab locally without signing in.</p>
        <div class="button-row">
          <button class="btn btn-primary" type="button" data-cloud-action="signin">
            ${icon("i-user", "icon icon-small")}
            Sign in or create account
          </button>
        </div>
      `;
      return;
    }
    const user = state.auth.user;
    const guestCount = loadAttempts(STORAGE_KEY).length;
    const meta = cloudSyncMeta();
    const lastSynced = state.auth.lastSyncedAt ? formatDateTime(state.auth.lastSyncedAt) : "Not synced yet";
    const error = state.auth.syncStatus === "error" && state.auth.syncError
      ? `<p class="small-copy is-error">${escapeHtml(state.auth.syncError)}</p>`
      : "";
    container.innerHTML = `
      <div class="cloud-panel-head">
        <div>
          <span class="eyebrow">Cloud account</span>
          <h2>${escapeHtml(user.email || user.name)}</h2>
        </div>
        <span class="cloud-chip ${meta.className}">${escapeHtml(meta.label)}</span>
      </div>
      <p>This browser keeps a local cache for offline use, and signed-in attempts also sync to your private AWS history.</p>
      <div class="cloud-panel-meta">
        <span><strong>${state.attempts.length}</strong> ${plural(state.attempts.length, "attempt")} in local cache</span>
        <span>Last synced: <strong>${escapeHtml(lastSynced)}</strong></span>
      </div>
      <div class="button-row">
        <button class="btn btn-primary btn-small" type="button" data-cloud-action="sync">
          ${icon("i-refresh", "icon icon-small")}
          Sync now
        </button>
        <button class="btn btn-outline btn-small" type="button" data-cloud-action="signout">
          Sign out
        </button>
        ${
          guestCount
            ? `<button class="btn btn-outline btn-small" type="button" data-cloud-action="migrate">
                Move ${plural(guestCount, "guest attempt")}
              </button>`
            : ""
        }
      </div>
      ${error}
    `;
  }

  function renderAuthUi() {
    const signedIn = isCloudSignedIn();

    const accountButton = $("#accountButton");
    if (accountButton) {
      accountButton.hidden = !CLOUD_ENABLED;
      if (CLOUD_ENABLED) {
        const label = $("#accountButtonLabel");
        if (label) label.textContent = signedIn ? "Account" : "Sign in";
        accountButton.title = signedIn
          ? `Signed in${state.auth.user && state.auth.user.email ? ` as ${state.auth.user.email}` : ""}`
          : "Sign in to sync history to AWS";
      }
    }

    const sidebarLabel = $("#sidebarStorageText");
    if (sidebarLabel) {
      if (!signedIn) sidebarLabel.textContent = "Saved locally";
      else if (state.auth.syncStatus === "syncing") sidebarLabel.textContent = "Syncing to cloud";
      else if (state.auth.syncStatus === "error") sidebarLabel.textContent = "Cloud sync issue";
      else sidebarLabel.textContent = "Local + cloud sync";
    }
    const statusDot = $("#sidebarStatusDot");
    if (statusDot) statusDot.classList.toggle("is-cloud", signedIn);
    const sidebarNote = $("#sidebarCloudNote");
    if (sidebarNote) {
      if (signedIn && state.auth.syncStatus === "syncing") {
        sidebarNote.textContent = "Syncing your history with AWS…";
      } else if (signedIn && state.auth.syncStatus === "error") {
        sidebarNote.textContent = "Cloud sync failed. Open Data to retry.";
      } else if (signedIn) {
        sidebarNote.textContent = `Signed in as ${state.auth.user.email || state.auth.user.name}. Attempts sync to your private AWS history.`;
      } else if (CLOUD_ENABLED) {
        sidebarNote.textContent = "Local only. Sign in to sync your history to AWS.";
      } else {
        sidebarNote.textContent = "No account. No cloud sync. Export your history whenever you want.";
      }
    }

    const noteTitle = $("#dataNoteTitle");
    const noteText = $("#dataNoteText");
    if (noteTitle && noteText) {
      if (signedIn) {
        noteTitle.textContent = "Local cache + cloud copy.";
        noteText.textContent = "Each attempt is saved in this browser for offline use and synced to your account. Clearing site data removes only the local cache; sign in again to restore history from AWS.";
      } else {
        noteTitle.textContent = "Local means local.";
        noteText.textContent = "Clearing this browser's site data will remove the history. Export a JSON backup before switching browsers or resetting the app.";
      }
    }

    renderCloudPanel();
  }

  function renderAllDataViews() {
    renderOverviewDomains();
    renderOverviewRecent();
    renderOverviewStrength();
    renderQuickRecent();
    renderDomainTests();
    renderTopicTests();
    renderStrengthView();
    renderHistory();
    renderData();
    renderAuthUi();
  }

  /* ------------------------------------------------------------------------
     Navigation and screen lifecycle
     ------------------------------------------------------------------------ */

  function closeSidebar() {
    document.body.classList.remove("nav-open");
    const sidebar = $("#sidebar");
    if (sidebar) sidebar.classList.remove("is-open");
    const menuButton = $("#menuButton");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
  }

  function openSidebar() {
    document.body.classList.add("nav-open");
    const sidebar = $("#sidebar");
    if (sidebar) sidebar.classList.add("is-open");
    const menuButton = $("#menuButton");
    if (menuButton) menuButton.setAttribute("aria-expanded", "true");
  }

  function setActiveNav(navId) {
    $$(".nav-link").forEach((link) => {
      const active = link.dataset.route === navId;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function showScreen(screenName, options = {}) {
    $$(".screen").forEach((screen) => {
      screen.classList.toggle("is-active", screen.dataset.screen === screenName);
    });
    state.currentScreen = screenName;
    const screenMeta = SCREEN_META[screenName] || { eyebrow: "Practice lab", title: "Practice" };
    const navId = options.nav !== undefined ? options.nav : screenMeta.nav;
    state.currentNav = navId || null;
    setActiveNav(navId);
    const title = options.topbarTitle || screenMeta.title;
    const eyebrow = options.topbarEyebrow || screenMeta.eyebrow;
    $("#topbarTitle").textContent = title;
    $("#topbarEyebrow").textContent = eyebrow;
    document.title = `${title} · ${meta.appName}`;
    const topQuick = $("#topQuickStart");
    if (topQuick) {
      topQuick.disabled = Boolean(state.activeTest);
      topQuick.title = state.activeTest ? "Finish or exit the current test first" : "";
    }
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function discardActiveTest() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
    state.activeTest = null;
    const topQuick = $("#topQuickStart");
    if (topQuick) {
      topQuick.disabled = false;
      topQuick.title = "";
    }
  }

  function confirmDiscardActiveTest() {
    if (!state.activeTest) return true;
    const proceed = window.confirm("Leave this test? Your current answers will not be saved.");
    if (proceed) discardActiveTest();
    return proceed;
  }

  function navigate(route) {
    if (!SCREEN_META[route]) return;
    if (state.activeTest && !confirmDiscardActiveTest()) return;
    if (route === "strength") renderStrengthView();
    if (route === "history") renderHistory();
    if (route === "data") renderData();
    showScreen(route);
  }

  /* ------------------------------------------------------------------------
     Test lifecycle
     ------------------------------------------------------------------------ */

  function confirmStartingTest() {
    if (!state.activeTest) return true;
    return confirmDiscardActiveTest();
  }

  function beginTest({ mode, title, questions: testQuestions, scope = {}, timeLimitSec = null }) {
    if (!confirmStartingTest()) return;
    if (!testQuestions.length) {
      showToast("No questions are available for this test.", "error");
      return;
    }

    const now = Date.now();
    const origin = ["overview", "quick", "domain", "topic", "full"].includes(state.currentScreen)
      ? state.currentScreen
      : "overview";
    state.testOrigin = origin;
    state.activeTest = {
      mode,
      title,
      scope,
      questions: testQuestions,
      answers: {},
      flags: new Set(),
      index: 0,
      startedAt: now,
      timeLimitSec,
      deadlineAt: timeLimitSec ? now + timeLimitSec * 1000 : null,
      submitting: false
    };

    showScreen("quiz", {
      nav: mode,
      topbarEyebrow: "SAA-C03",
      topbarTitle: "Test in progress"
    });
    startTimer();
    renderQuiz();
  }

  function startQuickTest() {
    if (state.activeTest && !confirmStartingTest()) return;
    const selected = selectQuickQuestions();
    if (selected.length < meta.quickCount) {
      showToast("Not enough single-answer questions to build a quick test.", "error");
      return;
    }
    beginTest({
      mode: "quick",
      title: "Quick Test",
      questions: selected,
      scope: {}
    });
  }

  function startDomainTest(domainId) {
    if (state.activeTest && !confirmStartingTest()) return;
    const domain = domainMap.get(domainId);
    if (!domain) return;
    const selected = selectDomainQuestions(domainId);
    if (selected.length < domain.testSize) {
      showToast("Not enough questions available for this domain test.", "error");
      return;
    }
    beginTest({
      mode: "domain",
      title: `${domain.name} · Domain Test`,
      questions: selected,
      scope: { domainId }
    });
  }

  function startTopicTest(topicId) {
    if (state.activeTest && !confirmStartingTest()) return;
    const topic = topicMap.get(topicId);
    if (!topic) return;
    const selected = selectTopicQuestions(topicId);
    const target = getTopicTestSize(topicId);
    if (!selected.length || selected.length < target) {
      showToast("This topic does not have enough questions for a test yet.", "error");
      return;
    }
    beginTest({
      mode: "topic",
      title: `${topic.name} · Topic Test`,
      questions: selected,
      scope: { topicId }
    });
  }

  function startFullTest() {
    if (state.activeTest && !confirmStartingTest()) return;
    const selected = selectFullQuestions();
    if (selected.length !== meta.fullCount) {
      showToast("The question bank could not build a 65-question final.", "error");
      return;
    }
    beginTest({
      mode: "full",
      title: "Full Final Test",
      questions: selected,
      scope: {},
      timeLimitSec: meta.fullMinutes * 60
    });
  }

  function currentQuestion() {
    if (!state.activeTest) return null;
    return state.activeTest.questions[state.activeTest.index] || null;
  }

  function getSelected(questionId) {
    if (!state.activeTest) return [];
    return state.activeTest.answers[questionId] || [];
  }

  function answeredCount() {
    if (!state.activeTest) return 0;
    return state.activeTest.questions.reduce((count, question) => {
      return count + ((state.activeTest.answers[question.id] || []).length ? 1 : 0);
    }, 0);
  }

  function renderQuiz() {
    if (!state.activeTest) return;
    const t = state.activeTest;
    const question = currentQuestion();
    if (!question) return;
    const domain = domainMap.get(question.domain);
    const topic = topicMap.get(question.topic);
    const selected = getSelected(question.id);
    const max = question.correct.length;

    $("#quizModeLabel").textContent = MODE_META[t.mode] ? MODE_META[t.mode].label : "Practice test";
    $("#quizTitle").textContent = t.title;
    $("#quizMeta").textContent = `Question ${t.index + 1} of ${t.questions.length}`;
    $("#quizMapCount").textContent = String(t.questions.length);

    $("#questionDomain").textContent = domain ? domain.shortName : question.domain;
    $("#questionDomain").dataset.domain = question.domain;
    $("#questionTopic").textContent = topic ? topic.name : question.topic;
    $("#questionType").textContent = question.type === "multi" ? "Multiple response" : "Single answer";
    $("#questionStem").textContent = question.stem;
    $("#questionHint").textContent =
      question.type === "multi"
        ? `Select exactly ${max} answers. This question is scored as a set.`
        : "Select one answer.";

    const optionList = $("#optionList");
    optionList.setAttribute("role", question.type === "multi" ? "group" : "radiogroup");
    optionList.setAttribute("aria-labelledby", "questionStem");
    optionList.innerHTML = question.options
      .map((option, index) => {
        const letter = String.fromCharCode(65 + index);
        const checked = selected.includes(index) ? "checked" : "";
        const inputType = question.type === "multi" ? "checkbox" : "radio";
        return `
          <label class="option ${selected.includes(index) ? "is-selected" : ""}">
            <input type="${inputType}" name="question-${escapeHtml(question.id)}" value="${index}" ${checked}>
            <span class="option-letter">${letter}</span>
            <span class="option-text">${escapeHtml(option)}</span>
          </label>
        `;
      })
      .join("");

    const asideNote = $("#quizAsideNote");
    if (asideNote) {
      asideNote.textContent =
        t.mode === "full"
          ? "Unanswered questions score as incorrect. The timer submits automatically at zero."
          : "Use the question map to move between questions. Answers are saved when you submit this test.";
    }

    updateQuizStatus();
    updateTimer();
  }

  function syncOptionSelection() {
    const question = currentQuestion();
    if (!question) return;
    const selected = getSelected(question.id);
    $$(".option", $("#optionList")).forEach((label) => {
      const input = $("input", label);
      if (!input) return;
      const isSelected = selected.includes(Number(input.value));
      input.checked = isSelected;
      label.classList.toggle("is-selected", isSelected);
    });
  }

  function renderQuestionMap() {
    if (!state.activeTest) return;
    const t = state.activeTest;
    $("#questionMap").innerHTML = t.questions
      .map((question, index) => {
        const isCurrent = index === t.index;
        const isAnswered = Boolean((t.answers[question.id] || []).length);
        const isFlagged = t.flags.has(question.id);
        const classes = ["map-button"];
        if (isCurrent) classes.push("is-current");
        if (isAnswered) classes.push("is-answered");
        if (isFlagged) classes.push("is-flagged");
        const label = `Question ${index + 1}${isCurrent ? ", current" : ""}${isAnswered ? ", answered" : ", unanswered"}${isFlagged ? ", flagged" : ""}`;
        return `<button class="${classes.join(" ")}" type="button" data-map-index="${index}" aria-label="${label}"${isCurrent ? ' aria-current="true"' : ""}>${index + 1}</button>`;
      })
      .join("");
  }

  function updateQuizStatus() {
    if (!state.activeTest) return;
    const t = state.activeTest;
    const total = t.questions.length;
    const answered = answeredCount();
    const flagged = t.flags.size;
    const progress = ((t.index + 1) / total) * 100;
    $("#quizProgressFill").style.width = `${progress}%`;
    $("#answeredCount").textContent = `${answered} / ${total}`;
    $("#flaggedCount").textContent = String(flagged);
    $("#unansweredCount").textContent = String(total - answered);
    $("#prevQuestion").disabled = t.index === 0;
    $("#nextQuestion").disabled = t.index === total - 1;
    const flagButton = $("#flagQuestion");
    const isFlagged = t.flags.has(currentQuestion().id);
    flagButton.classList.toggle("is-active", isFlagged);
    flagButton.setAttribute("aria-pressed", String(isFlagged));
    $("span", flagButton).textContent = isFlagged ? "Flagged" : "Flag for review";
    renderQuestionMap();
  }

  function updateTimer() {
    if (!state.activeTest) return;
    const t = state.activeTest;
    const timerBox = $("#timerBox");
    const timerLabel = $("#timerLabel");
    const timerValue = $("#quizTimer");

    if (t.timeLimitSec && t.deadlineAt) {
      const remaining = Math.max(0, Math.ceil((t.deadlineAt - Date.now()) / 1000));
      timerLabel.textContent = "Time left";
      timerValue.textContent = formatClock(remaining);
      timerBox.classList.add("is-final");
      timerBox.classList.toggle("is-low", remaining <= 300);
      if (remaining <= 0 && !t.submitting) {
        finishTest(true);
      }
    } else {
      const elapsed = Math.max(0, Math.floor((Date.now() - t.startedAt) / 1000));
      timerLabel.textContent = "Elapsed";
      timerValue.textContent = formatClock(elapsed);
      timerBox.classList.remove("is-final", "is-low");
    }
  }

  function startTimer() {
    if (state.timerId) window.clearInterval(state.timerId);
    updateTimer();
    state.timerId = window.setInterval(updateTimer, 250);
  }

  function goToQuestion(index) {
    if (!state.activeTest) return;
    const nextIndex = Math.max(0, Math.min(state.activeTest.questions.length - 1, index));
    if (nextIndex === state.activeTest.index) return;
    state.activeTest.index = nextIndex;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOptionChange(event) {
    if (!state.activeTest) return;
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const question = currentQuestion();
    if (!question) return;
    const index = Number(input.value);
    const limit = question.correct.length;
    let selected = getSelected(question.id).slice();

    if (question.type === "single") {
      if (!input.checked) return;
      selected = [index];
    } else {
      if (input.checked) {
        if (!selected.includes(index) && selected.length >= limit) {
          input.checked = false;
          showToast(`Select only ${limit} answers. Deselect one first.`);
          return;
        }
        if (!selected.includes(index)) selected.push(index);
      } else {
        selected = selected.filter((value) => value !== index);
      }
      selected.sort((a, b) => a - b);
    }

    if (selected.length) state.activeTest.answers[question.id] = selected;
    else delete state.activeTest.answers[question.id];

    syncOptionSelection();
    updateQuizStatus();
  }

  function buildActiveItems() {
    const t = state.activeTest;
    if (!t) return [];
    return t.questions.map((question) => {
      const selected = t.answers[question.id] || [];
      const answered = selected.length > 0;
      return {
        questionId: question.id,
        domain: question.domain,
        topic: question.topic,
        service: question.service,
        selected,
        answered,
        isCorrect: answered && arraysEqual(selected, question.correct)
      };
    });
  }

  function finishTest(autoSubmit = false) {
    if (!state.activeTest || state.activeTest.submitting) return;
    const t = state.activeTest;
    const unanswered = t.questions.length - answeredCount();
    if (!autoSubmit && unanswered > 0) {
      const proceed = window.confirm(
        `You still have ${plural(unanswered, "unanswered question")}. Submit anyway?`
      );
      if (!proceed) return;
    }

    t.submitting = true;
    const completedAt = new Date();
    const elapsed = Math.min(
      Math.max(0, Math.round((completedAt.getTime() - t.startedAt) / 1000)),
      t.timeLimitSec || Number.MAX_SAFE_INTEGER
    );
    const attempt = buildAttempt({
      id: makeId("att"),
      mode: t.mode,
      title: t.title,
      scope: t.scope,
      startedAt: new Date(t.startedAt).toISOString(),
      completedAt: completedAt.toISOString(),
      timeSpentSec: elapsed,
      timeLimitSec: t.timeLimitSec,
      items: buildActiveItems()
    });

    state.attempts.push(attempt);
    sortAttempts();
    saveAttempts();
    discardActiveTest();

    state.lastResult = attempt;
    state.resultOrigin = "overview";
    state.reviewFilter = "all";
    renderAllDataViews();
    renderResult(attempt, { fromHistory: false });
    if (isCloudSignedIn()) void pushAttemptsToCloud([attempt]);
    if (autoSubmit) showToast("Time is up. Your test has been submitted.");
  }

  function exitTest() {
    if (!state.activeTest) {
      navigate(state.testOrigin || "overview");
      return;
    }
    if (!confirmDiscardActiveTest()) return;
    navigate(state.testOrigin || "overview");
  }

  /* ------------------------------------------------------------------------
     Results and review
     ------------------------------------------------------------------------ */

  function reviewFiltersMarkup(attempt) {
    const missed = attempt.questionCount - attempt.correctCount;
    return `
      <button class="filter-chip ${state.reviewFilter === "all" ? "is-active" : ""}" type="button" data-review-filter="all" aria-pressed="${state.reviewFilter === "all"}">
        All questions
      </button>
      <button class="filter-chip ${state.reviewFilter === "missed" ? "is-active" : ""}" type="button" data-review-filter="missed" aria-pressed="${state.reviewFilter === "missed"}">
        Missed only (${missed})
      </button>
    `;
  }

  function reviewOptionsMarkup(question, item) {
    return question.options
      .map((text, index) => {
        const correct = question.correct.includes(index);
        const selected = item.selected.includes(index);
        const classes = ["option", "option--review"];
        if (correct) classes.push("is-correct");
        if (selected && !correct) classes.push("is-wrong");

        let tag = "";
        if (correct && selected) tag = `<span class="option-tag">Correct · your choice</span>`;
        else if (correct) tag = `<span class="option-tag">Correct answer</span>`;
        else if (selected) tag = `<span class="option-tag">Your choice</span>`;

        return `
          <div class="${classes.join(" ")}">
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${escapeHtml(text)}</span>
            ${tag}
          </div>
        `;
      })
      .join("");
  }

  function reviewWhyOthersMarkup(question) {
    const notes = whyNot[question.id] || {};
    const rows = question.options
      .map((text, index) => {
        if (question.correct.includes(index)) return "";
        const note = notes[index] || "This option does not satisfy the scenario's stated requirement.";
        return `
          <li>
            <span class="why-option-key">${String.fromCharCode(65 + index)}</span>
            <span class="why-option-body">
              <strong>${escapeHtml(text)}</strong>
              <span>${escapeHtml(note)}</span>
            </span>
          </li>
        `;
      })
      .filter(Boolean)
      .join("");
    if (!rows) return "";
    return `
      <div class="review-why-others">
        <span class="review-why-others-title">Why the other options fail</span>
        <ul>${rows}</ul>
      </div>
    `;
  }

  function reviewItemMarkup(question, item, number) {
    let statusClass = "is-wrong";
    let statusLabel = "Incorrect";
    if (!item.answered) {
      statusClass = "is-unanswered";
      statusLabel = "Not answered";
    } else if (item.isCorrect) {
      statusClass = "is-correct";
      statusLabel = "Correct";
    }
    const service = serviceMap.get(question.service);
    const serviceLabel = service && service.category === "Architecture Guidance" ? "Guidance" : "AWS service";
    return `
      <details class="review-item" data-correct="${item.isCorrect ? "true" : "false"}">
        <summary>
          <span class="review-question-number">Q${number}</span>
          <span class="review-status ${statusClass}">${statusLabel}</span>
          <span class="review-summary-text">${escapeHtml(question.stem)}</span>
        </summary>
        <div class="review-body">
          <p class="review-full-stem">${escapeHtml(question.stem)}</p>
          ${service ? `<p class="review-service"><span class="review-service-label">${serviceLabel}</span><span>${escapeHtml(service.name)}</span></p>` : ""}
          <div class="review-options">${reviewOptionsMarkup(question, item)}</div>
          <div class="review-explanation"><strong>Why</strong><span>${escapeHtml(question.explanation)}</span>${reviewWhyOthersMarkup(question)}</div>
        </div>
      </details>
    `;
  }

  function resultScoreMessage(percent) {
    if (percent === 100) return "Clean sweep. Keep the streak honest by trying a fresh set.";
    if (percent >= 80) return "Strong result. Review the misses, then take a fresh set or move to the full final.";
    if (percent >= 60) return "A solid base. Review the explanations and close the gaps before retrying.";
    return "Early days. Read the explanations carefully, then retry this scope with a fresh set.";
  }

  function applyReviewFilter() {
    const list = $("#reviewList");
    if (!list) return;
    const missedOnly = state.reviewFilter === "missed";
    let visible = 0;
    $$(".review-item", list).forEach((item) => {
      const hide = missedOnly && item.dataset.correct === "true";
      item.hidden = hide;
      if (!hide) visible += 1;
    });
    const empty = $("#reviewEmpty");
    if (empty) empty.hidden = visible !== 0;
    const filters = $("#reviewFilters");
    if (filters) {
      $$("[data-review-filter]", filters).forEach((chip) => {
        const active = chip.dataset.reviewFilter === state.reviewFilter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
    }
  }

  function renderResult(attempt, { fromHistory = false } = {}) {
    if (!attempt) return;
    state.lastResult = attempt;
    state.resultOrigin = fromHistory ? "history" : "overview";
    state.reviewFilter = "all";

    showScreen("result", {
      nav: fromHistory ? "history" : attempt.mode,
      topbarEyebrow: "Results",
      topbarTitle: "Attempt review"
    });

    $("#resultMode").textContent = fromHistory
      ? "Saved attempt"
      : (MODE_META[attempt.mode] && MODE_META[attempt.mode].completeLabel) || "Test complete";
    $("#resultTitle").textContent = attempt.title;

    let subtitle = `${formatDate(attempt.completedAt)} · ${attempt.answeredCount} of ${attempt.questionCount} answered`;
    if (attempt.mode === "full") {
      subtitle += " · All 65 questions scored in this simulator";
    }
    $("#resultSubtitle").textContent = subtitle;

    const scoreRing = $("#scoreRing");
    scoreRing.style.setProperty("--score", attempt.percent);
    $("#scoreRingValue").textContent = `${attempt.percent}%`;
    $("#scoreHeadline").textContent = `${attempt.correctCount} of ${attempt.questionCount} correct`;
    $("#scoreMessage").textContent = resultScoreMessage(attempt.percent);
    $("#resultCorrect").textContent = `${attempt.correctCount} / ${attempt.questionCount}`;
    $("#resultAnswered").textContent = `${attempt.answeredCount} / ${attempt.questionCount}`;
    $("#resultTime").textContent = formatClock(attempt.timeSpentSec);
    $("#resultDate").textContent = formatDateTime(attempt.completedAt);

    $("#resultDomains").innerHTML = attempt.domainBreakdown
      .map(
        (row) => `
          <div class="breakdown-row" data-domain="${escapeHtml(row.domainId)}">
            <div class="breakdown-row-head">
              <span>${escapeHtml(row.shortName || row.domainName)}</span>
              <strong>${row.correct}/${row.total} · ${row.percent}%</strong>
            </div>
            <div class="bar"><span style="width:${row.percent}%"></span></div>
          </div>
        `
      )
      .join("");

    $("#resultTopics").innerHTML = attempt.topicBreakdown
      .map(
        (row) => `
          <div class="breakdown-row" data-domain="${escapeHtml(row.domainId)}">
            <div class="breakdown-row-head">
              <span>${escapeHtml(row.topicName)}</span>
              <strong>${row.correct}/${row.total} · ${row.percent}%</strong>
            </div>
            <div class="bar"><span style="width:${row.percent}%"></span></div>
          </div>
        `
      )
      .join("");

    $("#reviewFilters").innerHTML = reviewFiltersMarkup(attempt);
    const reviewItems = attempt.items
      .map((item, index) => {
        const question = questionMap.get(item.questionId);
        if (!question) return "";
        return reviewItemMarkup(question, item, index + 1);
      })
      .join("");
    $("#reviewList").innerHTML = reviewItems;
    applyReviewFilter();

    const firstMissed = $("#reviewList .review-item[data-correct='false']");
    if (firstMissed) firstMissed.open = true;

    const back = $("#resultBack");
    if (back) {
      back.innerHTML = `${icon("i-arrow-left", "icon icon-small")} ${fromHistory ? "Back to history" : "Back to overview"}`;
    }
    const historyButton = $("#resultHistory");
    if (historyButton) historyButton.hidden = fromHistory;
  }

  /* ------------------------------------------------------------------------
     Import / export
     ------------------------------------------------------------------------ */

  function exportHistory() {
    if (!state.attempts.length) {
      showToast("There are no attempts to export yet.");
      return;
    }
    const payload = {
      app: meta.appName,
      schemaVersion: meta.schemaVersion,
      exportedAt: new Date().toISOString(),
      questionBankVersion: meta.bankVersion,
      attempts: state.attempts
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const date = new Date();
    const stamp = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    link.href = url;
    link.download = `saa-c03-history-${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${plural(state.attempts.length, "attempt")}.`);
  }

  async function importHistoryFile(file) {
    if (!file) return;
    state.importStatus = "";
    if (file.size > 10 * 1024 * 1024) {
      state.importStatus = "That file is larger than 10 MB. Import a smaller history export.";
      renderData();
      showToast("Import file is too large.", "error");
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const rawAttempts = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.attempts) ? parsed.attempts : null;
      if (!rawAttempts) throw new Error("No attempts array found");

      const existingIds = new Set(state.attempts.map((attempt) => attempt.id));
      const importedAttempts = [];
      let added = 0;
      let duplicates = 0;
      let invalid = 0;

      for (const raw of rawAttempts) {
        const attempt = normalizeImportedAttempt(raw);
        if (!attempt) {
          invalid += 1;
          continue;
        }
        if (existingIds.has(attempt.id)) {
          duplicates += 1;
          continue;
        }
        state.attempts.push(attempt);
        importedAttempts.push(attempt);
        existingIds.add(attempt.id);
        added += 1;
      }

      sortAttempts();
      saveAttempts();
      renderAllDataViews();
      if (isCloudSignedIn() && importedAttempts.length) void pushAttemptsToCloud(importedAttempts);
      state.importStatus = `Imported ${plural(added, "attempt")}${duplicates ? `; skipped ${plural(duplicates, "duplicate")}` : ""}${invalid ? `; skipped ${plural(invalid, "invalid item")}` : ""}.`;
      renderData();
      if (added) showToast(`Imported ${plural(added, "attempt")}.`);
      else showToast("No new attempts were imported.", invalid ? "error" : "default");
    } catch (error) {
      state.importStatus = "Import failed. Choose a JSON file exported by this lab.";
      renderData();
      showToast("Could not import that JSON file.", "error");
    }
  }

  async function clearHistory() {
    if (!state.attempts.length) {
      showToast("There is no history to clear.");
      return;
    }
    const signedIn = isCloudSignedIn();
    const proceed = window.confirm(
      signedIn
        ? "Delete all history for this signed-in account from this browser and the AWS cloud? This cannot be undone."
        : "Delete all local attempt history? This cannot be undone."
    );
    if (!proceed) return;
    if (signedIn) {
      try {
        await cloudRequest("/attempts", { method: "DELETE" });
      } catch (error) {
        showToast(error.message || "Could not clear cloud history. Local history was kept.", "error");
        return;
      }
    }
    state.attempts = [];
    saveAttempts();
    state.importStatus = signedIn ? "Account history cleared." : "History cleared.";
    renderAllDataViews();
    showToast(signedIn ? "Cloud history cleared." : "History cleared.");
  }

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */

  function bindEvents() {
    $("#menuButton").addEventListener("click", openSidebar);
    $("#sidebarClose").addEventListener("click", closeSidebar);
    $("#sidebarScrim").addEventListener("click", closeSidebar);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSidebar();
    });

    document.addEventListener("click", (event) => {
      const cloudAction = event.target.closest("[data-cloud-action]");
      if (cloudAction) {
        const action = cloudAction.dataset.cloudAction;
        if (action === "signin") startSignIn();
        else if (action === "signout") signOut();
        else if (action === "sync") syncCloudHistory();
        else if (action === "migrate") migrateGuestAttempts();
        return;
      }
      const routeButton = event.target.closest("[data-route]");
      if (routeButton) {
        event.preventDefault();
        navigate(routeButton.dataset.route);
        return;
      }
      const startQuick = event.target.closest("[data-start-quick]");
      if (startQuick) {
        startQuickTest();
        return;
      }
      const startDomain = event.target.closest("[data-start-domain]");
      if (startDomain) {
        startDomainTest(startDomain.dataset.startDomain);
        return;
      }
      const startTopic = event.target.closest("[data-start-topic]");
      if (startTopic) {
        startTopicTest(startTopic.dataset.startTopic);
        return;
      }
      const reviewButton = event.target.closest("[data-review-attempt]");
      if (reviewButton) {
        const attempt = state.attempts.find((item) => item.id === reviewButton.dataset.reviewAttempt);
        if (attempt) renderResult(attempt, { fromHistory: true });
        return;
      }
      const historyFilter = event.target.closest("[data-history-filter]");
      if (historyFilter) {
        state.historyFilter = historyFilter.dataset.historyFilter || "all";
        renderHistory();
        return;
      }
      const reviewFilter = event.target.closest("[data-review-filter]");
      if (reviewFilter) {
        state.reviewFilter = reviewFilter.dataset.reviewFilter || "all";
        applyReviewFilter();
        return;
      }
      const mapButton = event.target.closest("[data-map-index]");
      if (mapButton) {
        goToQuestion(Number(mapButton.dataset.mapIndex));
      }
    });

    $("#overviewQuickStart").addEventListener("click", startQuickTest);
    $("#startQuick").addEventListener("click", startQuickTest);
    $("#topQuickStart").addEventListener("click", startQuickTest);
    $("#startFull").addEventListener("click", startFullTest);

    const accountButton = $("#accountButton");
    if (accountButton) {
      accountButton.addEventListener("click", () => {
        if (state.activeTest) {
          showToast("Finish or exit the current test before changing accounts.", "error");
          return;
        }
        if (isCloudSignedIn()) navigate("data");
        else startSignIn();
      });
    }

    $("#historyToData").addEventListener("click", () => navigate("data"));
    $("#chooseImport").addEventListener("click", () => $("#importFile").click());
    $("#importFile").addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      importHistoryFile(file).finally(() => {
        event.target.value = "";
      });
    });
    $("#exportData").addEventListener("click", exportHistory);
    $("#clearData").addEventListener("click", clearHistory);

    $("#optionList").addEventListener("change", handleOptionChange);
    $("#prevQuestion").addEventListener("click", () => {
      if (!state.activeTest) return;
      goToQuestion(state.activeTest.index - 1);
    });
    $("#nextQuestion").addEventListener("click", () => {
      if (!state.activeTest) return;
      goToQuestion(state.activeTest.index + 1);
    });
    $("#flagQuestion").addEventListener("click", () => {
      if (!state.activeTest) return;
      const question = currentQuestion();
      if (!question) return;
      const flags = state.activeTest.flags;
      if (flags.has(question.id)) flags.delete(question.id);
      else flags.add(question.id);
      updateQuizStatus();
    });
    $("#questionMap").addEventListener("click", (event) => {
      const button = event.target.closest("[data-map-index]");
      if (button) goToQuestion(Number(button.dataset.mapIndex));
    });
    $("#submitQuiz").addEventListener("click", () => finishTest(false));
    $("#exitQuiz").addEventListener("click", exitTest);

    $("#resultBack").addEventListener("click", () => {
      navigate(state.resultOrigin === "history" ? "history" : "overview");
    });
    $("#resultOverview").addEventListener("click", () => navigate("overview"));
    $("#resultHistory").addEventListener("click", () => navigate("history"));
    $("#resultRetake").addEventListener("click", () => {
      const attempt = state.lastResult;
      if (!attempt) {
        navigate("overview");
        return;
      }
      if (attempt.mode === "quick") startQuickTest();
      else if (attempt.mode === "domain") startDomainTest(attempt.scope.domainId);
      else if (attempt.mode === "topic") startTopicTest(attempt.scope.topicId);
      else if (attempt.mode === "full") startFullTest();
    });

    $("#topicToggle").addEventListener("click", () => {
      state.topicDetailOpen = !state.topicDetailOpen;
      const wrap = $("#topicStrengthWrap");
      const toggle = $("#topicToggle");
      if (wrap) wrap.hidden = !state.topicDetailOpen;
      if (toggle) toggle.setAttribute("aria-checked", String(state.topicDetailOpen));
    });

    $("#serviceToggle").addEventListener("click", () => {
      state.serviceDetailOpen = !state.serviceDetailOpen;
      const wrap = $("#serviceStrengthWrap");
      const toggle = $("#serviceToggle");
      if (wrap) wrap.hidden = !state.serviceDetailOpen;
      if (toggle) toggle.setAttribute("aria-checked", String(state.serviceDetailOpen));
    });

    window.addEventListener("beforeunload", (event) => {
      if (state.activeTest) {
        event.preventDefault();
        event.returnValue = "";
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== getStorageKey()) return;
      state.attempts = loadAttempts();
      sortAttempts();
      renderAllDataViews();
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  async function init() {
    state.storageOk = checkStorage();
    await prepareAuth();
    state.attempts = loadAttempts();
    sortAttempts();

    const bankCount = $("#bankCount");
    if (bankCount) bankCount.textContent = String(questions.length);
    const quickPoolCount = $("#quickPoolCount");
    if (quickPoolCount) quickPoolCount.textContent = String(singleQuestions.length);

    const quickQuota = document.querySelector(".mini-stat-row div:nth-child(2) strong");
    if (quickQuota) quickQuota.textContent = quickQuotaText();

    renderHeroBars();
    renderAllDataViews();
    bindEvents();
    showScreen("overview");

    if (!state.storageOk) {
      showToast("Local storage is unavailable. History will not persist.", "error");
    }
    if (state.auth.callbackError) {
      showToast(state.auth.callbackError, "error");
      state.auth.callbackError = "";
    }
    if (state.auth.justSignedIn) {
      const user = state.auth.user;
      if (user) showToast(`Signed in as ${user.email || user.name}.`);
      const guestAttempts = loadAttempts(STORAGE_KEY);
      if (guestAttempts.length) {
        const proceed = window.confirm(
          `You have ${plural(guestAttempts.length, "local guest attempt")} in this browser. Move them into your cloud account?`
        );
        if (proceed) await migrateGuestAttempts({ confirmFirst: false });
      }
      const target = state.auth.returnTo;
      state.auth.returnTo = "overview";
      state.auth.justSignedIn = false;
      if (target && target !== "overview") navigate(target);
    }
    if (isCloudSignedIn()) void syncCloudHistory({ silent: true });
  }

  init().catch((error) => {
    console.error(error);
    showToast("The lab could not finish starting. Reload the page to try again.", "error");
  });
})();
