/*! @monitorio/browser 0.4.0, MIT, Copyright (c) 2020 Cronitor.io. https://github.com/monitor-io/monitorio-browser */
// src/version.ts
var SDK_NAME = "monitorio-browser";
var SDK_PACKAGE = "@monitorio/browser";
var SDK_VERSION = true ? "0.4.0" : "0.4.0";

// src/serialize.ts
var MAX_EVENT_BYTES = 2e5;
var TRIMMED_BREADCRUMBS = 20;
var TRIMMED_FRAMES = 20;
var TRIMMED = "[Trimmed]";
var FRAME_STRIP_FIELDS = ["vars", "pre_context", "post_context", "context_line"];
var MAX_TAGS = 50;
var MAX_KEY_LENGTH = 64;
var MAX_TAG_VALUE_LENGTH = 400;
var MAX_FINGERPRINT_PARTS = 32;
var MAX_USER_FIELDS = 50;
var MAX_VALUE_LENGTH = 1024;
var LEVEL_MAP = {
  fatal: "fatal",
  critical: "fatal",
  error: "error",
  err: "error",
  warning: "warning",
  warn: "warning",
  info: "info",
  log: "info",
  debug: "debug",
  trace: "debug"
};
function normalizeLevel(level, fallback) {
  if (typeof level !== "string") return fallback;
  return LEVEL_MAP[level.toLowerCase()] || fallback;
}
function safeString(value) {
  if (typeof value === "string") return value;
  try {
    return String(value);
  } catch {
    return "<unrepresentable>";
  }
}
function truncate(str, max) {
  return str.length <= max ? str : str.slice(0, max);
}
function isErrorLike(value) {
  if (value instanceof Error) return true;
  if (!value || typeof value !== "object") return false;
  const tag = Object.prototype.toString.call(value);
  if (tag === "[object Error]" || tag === "[object DOMException]" || tag === "[object Exception]") {
    return true;
  }
  const obj = value;
  return typeof obj.message === "string" && typeof obj.stack === "string";
}
function jsonSafe(value, maxDepth = 6, maxKeys = 50) {
  return _jsonSafe(value, 0, maxDepth, maxKeys, /* @__PURE__ */ new WeakSet());
}
function _jsonSafe(value, depth, maxDepth, maxKeys, seen, key) {
  if (value === null || value === void 0) return value;
  const type = typeof value;
  if (type === "string") return truncate(value, 4096);
  if (type === "boolean") return value;
  if (type === "number") return Number.isFinite(value) ? value : String(value);
  if (type === "bigint" || type === "symbol") return safeString(value);
  if (type === "function") return `[Function: ${value.name || "anonymous"}]`;
  if (type !== "object") return safeString(value);
  const obj = value;
  if (obj instanceof Date) {
    return Number.isNaN(obj.getTime()) ? "Invalid Date" : obj.toISOString();
  }
  if (obj instanceof RegExp) {
    return obj.toString();
  }
  if (seen.has(obj)) {
    return "[Circular]";
  }
  if (depth >= maxDepth) {
    return Object.prototype.toString.call(obj);
  }
  if (typeof Event !== "undefined" && obj instanceof Event) {
    const out = {
      type: obj.type,
      isTrusted: obj.isTrusted
    };
    if (obj.target) out.target = Object.prototype.toString.call(obj.target);
    if (obj.currentTarget) out.currentTarget = Object.prototype.toString.call(obj.currentTarget);
    return out;
  }
  if (typeof Element !== "undefined" && obj instanceof Element) {
    return `[${obj.tagName.toLowerCase()}${obj.id ? "#" + obj.id : ""}]`;
  }
  if (isErrorLike(obj)) {
    const errObj = obj;
    const out = {
      name: errObj.name || "Error",
      message: errObj.message || ""
    };
    if (typeof errObj.stack === "string") out.stack = truncate(errObj.stack, 4096);
    if (errObj.cause !== void 0) out.cause = "[Error]";
    if ("digest" in errObj && typeof errObj.digest === "string") out.digest = errObj.digest;
    return out;
  }
  seen.add(obj);
  try {
    if (Array.isArray(obj)) {
      let slice = obj;
      if (obj.length > maxKeys) {
        if (key === "breadcrumbs") {
          slice = obj.slice(-maxKeys);
        } else if (key === "frames") {
          const half = Math.floor(maxKeys / 2);
          slice = obj.slice(0, half).concat(obj.slice(-(maxKeys - half)));
        } else {
          slice = obj.slice(0, maxKeys);
        }
      }
      return slice.map((item) => _jsonSafe(item, depth + 1, maxDepth, maxKeys, seen));
    }
    const out = {};
    let count = 0;
    for (const propKey of Object.keys(obj)) {
      if (count >= maxKeys) break;
      let prop;
      try {
        prop = obj[propKey];
      } catch {
        prop = "[Unreadable]";
      }
      if (prop !== void 0 && typeof prop !== "function" && typeof prop !== "symbol") {
        out[propKey] = _jsonSafe(prop, depth + 1, maxDepth, maxKeys, seen, propKey);
        count += 1;
      }
    }
    return out;
  } finally {
    seen.delete(obj);
  }
}
var textEncoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
function utf8ByteLength(str) {
  if (textEncoder) {
    return textEncoder.encode(str).byteLength;
  }
  let bytes = 0;
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code < 128) bytes += 1;
    else if (code < 2048) bytes += 2;
    else if (code >= 55296 && code <= 56319) {
      bytes += 4;
      i += 1;
    } else bytes += 3;
  }
  return bytes;
}
function isRecord(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function sizeOf(value) {
  return value === void 0 ? 0 : utf8ByteLength(JSON.stringify(value));
}
function capValue(value, max) {
  if (typeof value === "string") return truncate(value, max);
  return sizeOf(value) > max ? TRIMMED : value;
}
function capRecord(record, maxKeys, maxValueLength) {
  if (!isRecord(record)) return record;
  const out = {};
  for (const key of Object.keys(record).slice(0, maxKeys)) {
    out[truncate(key, MAX_KEY_LENGTH)] = capValue(record[key], maxValueLength);
  }
  return out;
}
function cutKey(cuts, record, key, replacement) {
  const size = sizeOf(record[key]) - (replacement ? sizeOf(replacement) : 0);
  if (size <= 0) return;
  cuts.push([
    size,
    () => {
      if (replacement) record[key] = replacement;
      else delete record[key];
      return size;
    }
  ]);
}
function serializeEvent(event, maxBytes = MAX_EVENT_BYTES) {
  const copy = jsonSafe(event, 8, 200);
  if (copy.tags) copy.tags = capRecord(copy.tags, MAX_TAGS, MAX_TAG_VALUE_LENGTH);
  if (copy.user) copy.user = capRecord(copy.user, MAX_USER_FIELDS, MAX_VALUE_LENGTH);
  if (Array.isArray(copy.fingerprint)) {
    copy.fingerprint = copy.fingerprint.slice(0, MAX_FINGERPRINT_PARTS).map((part) => capValue(part, MAX_VALUE_LENGTH));
  }
  let json = JSON.stringify(copy);
  let bytes = utf8ByteLength(json);
  if (bytes <= maxBytes) return { json, bytes };
  const trim = (cuts) => {
    cuts.sort((a, b) => b[0] - a[0]);
    let estimate = bytes;
    cuts.forEach((cut, index) => {
      if (bytes <= maxBytes) return;
      estimate -= cut[1]();
      if (estimate <= maxBytes || index === cuts.length - 1) {
        copy.extra = { ...isRecord(copy.extra) ? copy.extra : {}, _trimmed: true };
        json = JSON.stringify(copy);
        estimate = bytes = utf8ByteLength(json);
      }
    });
  };
  const data = [];
  const crumbs = copy.breadcrumbs;
  if (Array.isArray(crumbs) && crumbs.length > 0) {
    const newest = crumbs.slice(-TRIMMED_BREADCRUMBS);
    const olderSize = sizeOf(crumbs) - sizeOf(newest);
    if (olderSize > 0) {
      data.push([
        olderSize,
        () => {
          if (!copy.breadcrumbs) return 0;
          copy.breadcrumbs = newest;
          return olderSize;
        }
      ]);
    }
    data.push([
      sizeOf(newest),
      () => {
        const size = sizeOf(copy.breadcrumbs);
        delete copy.breadcrumbs;
        return size;
      }
    ]);
  }
  for (const [record, replacement] of [[copy.extra, TRIMMED], [copy.contexts]]) {
    if (isRecord(record)) {
      for (const key of Object.keys(record)) cutKey(data, record, key, replacement);
    }
  }
  const stack = [];
  cutKey(stack, copy, "debug_meta");
  const traces = [];
  let olderFrames = 0;
  let sourceLines = 0;
  for (const value of isRecord(copy.exception) && Array.isArray(copy.exception.values) && copy.exception.values || []) {
    const trace = isRecord(value) && value.stacktrace;
    if (!isRecord(trace) || !Array.isArray(trace.frames)) continue;
    traces.push(trace);
    olderFrames += sizeOf(trace.frames) - sizeOf(trace.frames.slice(-TRIMMED_FRAMES));
    for (const frame of trace.frames) {
      for (const field of FRAME_STRIP_FIELDS) sourceLines += isRecord(frame) ? sizeOf(frame[field]) : 0;
    }
  }
  if (olderFrames > 0) {
    stack.push([
      olderFrames,
      () => {
        for (const trace of traces) trace.frames = trace.frames.slice(-TRIMMED_FRAMES);
        return olderFrames;
      }
    ]);
  }
  if (sourceLines > 0) {
    stack.push([
      sourceLines,
      () => {
        for (const trace of traces) {
          for (const frame of trace.frames) {
            for (const field of FRAME_STRIP_FIELDS) if (isRecord(frame)) delete frame[field];
          }
        }
        return sourceLines;
      }
    ]);
  }
  const dataIsEnough = bytes - data.reduce((sum, cut) => sum + cut[0], 0) <= maxBytes;
  trim(dataIsEnough ? data : stack);
  trim(dataIsEnough ? stack : data);
  return { json, bytes };
}
function generateEventId() {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let hex = "";
  for (let i = 0; i < 16; i++) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex;
}
function nowSeconds() {
  return Date.now() / 1e3;
}

// src/protocol.ts
var DEFAULT_INGEST_URL = "https://ingest.monitor.io";
var MAX_RETRY_AFTER_MS = 6e4;
var VALID_KEY_RE = /^[0-9a-f]{32}$/i;
function parseIngestUrl(ingestUrl) {
  if (ingestUrl !== void 0 && typeof ingestUrl !== "string") {
    return null;
  }
  let raw = (ingestUrl || DEFAULT_INGEST_URL).trim();
  if (!raw) raw = DEFAULT_INGEST_URL;
  if (!raw.includes("://")) {
    raw = `https://${raw}`;
  }
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:" || !parsed.hostname) {
    return null;
  }
  const scheme = parsed.protocol.slice(0, -1);
  const netloc = parsed.host;
  const trimmedPath = parsed.pathname.replace(/^\/+$/, "").replace(/^\/+|\/+$/g, "");
  const prefix = trimmedPath ? `/${trimmedPath}` : "";
  return { scheme, netloc, prefix };
}
function isValidKeyShape(key) {
  if (typeof key !== "string") return false;
  return VALID_KEY_RE.test(key.trim());
}
function parseDsn(dsn) {
  if (typeof dsn !== "string" || !dsn.trim()) return null;
  let parsed;
  try {
    parsed = new URL(dsn.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:" || !parsed.hostname || !parsed.username) {
    return null;
  }
  const key = decodeURIComponent(parsed.username).trim();
  if (!isValidKeyShape(key)) return null;
  const cleanPath = parsed.pathname.replace(/\/+$/, "");
  const lastSlash = cleanPath.lastIndexOf("/");
  const projectId = lastSlash >= 0 ? cleanPath.slice(lastSlash + 1) : "";
  if (!/^\d{1,18}$/.test(projectId)) return null;
  const prefix = lastSlash > 0 ? cleanPath.slice(0, lastSlash) : "";
  const ingestUrl = `${parsed.protocol}//${parsed.host}${prefix}`;
  return { ingestKey: key, ingestUrl };
}
function resolveCredentials(options, sdkName = SDK_NAME) {
  let key = options.ingestKey;
  let rawUrl = options.ingestUrl;
  if (!key && options.dsn) {
    const parsedDsn = parseDsn(options.dsn);
    if (!parsedDsn) return null;
    key = parsedDsn.ingestKey;
    if (!rawUrl) rawUrl = parsedDsn.ingestUrl;
  }
  if (!isValidKeyShape(key)) return null;
  const ingestKey = key.trim();
  const parts = parseIngestUrl(rawUrl);
  if (!parts) return null;
  const baseUrl = `${parts.scheme}://${parts.netloc}${parts.prefix}`;
  const endpointUrl = `${baseUrl}/e`;
  const client = `${sdkName}/${SDK_VERSION}`;
  const envelopeUrl = `${endpointUrl}?sentry_key=${encodeURIComponent(ingestKey)}&sentry_version=7&sentry_client=${encodeURIComponent(client)}`;
  const publicDsn = `${parts.scheme}://${ingestKey}@${parts.netloc}${parts.prefix}/1`;
  return { ingestKey, baseUrl, endpointUrl, envelopeUrl, publicDsn };
}
function serializeEnvelope(event, sentAt = /* @__PURE__ */ new Date(), sdkName = SDK_NAME, maxEventBytes) {
  const { json: eventJson, bytes: eventBytes } = serializeEvent(event, maxEventBytes);
  const header = JSON.stringify({
    event_id: event.event_id,
    sent_at: sentAt.toISOString(),
    sdk: { name: sdkName, version: SDK_VERSION }
  });
  const itemHeader = JSON.stringify({
    type: "event",
    length: eventBytes
  });
  const body = `${header}
${itemHeader}
${eventJson}
`;
  return { body, bytes: utf8ByteLength(body), eventBytes };
}
function getHeader(headers, name) {
  if (!headers) return null;
  if (typeof headers.get === "function") {
    return headers.get(name);
  }
  const rec = headers;
  const lower = name.toLowerCase();
  for (const key of Object.keys(rec)) {
    if (key.toLowerCase() === lower) return rec[key];
  }
  return null;
}
function parseRateLimitMs(headers, now = Date.now()) {
  const limits = getHeader(headers, "x-sentry-rate-limits");
  if (limits) {
    let maxDelay = -1;
    for (const entry of limits.split(",")) {
      const parts = entry.trim().split(":");
      const sec = Number(parts[0]);
      if (!Number.isFinite(sec) || sec < 0) continue;
      const categories = (parts[1] || "").trim();
      if (!categories || categories.split(";").some((c) => c.trim() === "error" || c.trim() === "default")) {
        if (sec > maxDelay) maxDelay = sec;
      }
    }
    if (maxDelay >= 0) {
      return Math.min(maxDelay * 1e3, MAX_RETRY_AFTER_MS);
    }
  }
  const retryAfter = getHeader(headers, "retry-after");
  if (retryAfter) {
    const trimmed = retryAfter.trim();
    const sec = Number(trimmed);
    if (Number.isFinite(sec) && sec >= 0) {
      return Math.min(sec * 1e3, MAX_RETRY_AFTER_MS);
    }
    const parsedDate = Date.parse(trimmed);
    if (Number.isFinite(parsedDate)) {
      return Math.max(0, Math.min(parsedDate - now, MAX_RETRY_AFTER_MS));
    }
  }
  return MAX_RETRY_AFTER_MS;
}

// src/transport.ts
var MAX_IN_FLIGHT = 30;
var MAX_KEEPALIVE_BYTES = 60 * 1024;
var ENVELOPE_HEADER_BYTES = 512;
var FETCH_TIMEOUT_MS = 3e4;
var CONTENT_TYPE = "text/plain;charset=UTF-8";
var BrowserTransport = class {
  constructor(options) {
    this.inFlight = /* @__PURE__ */ new Set();
    this.activeItems = /* @__PURE__ */ new Set();
    this.inFlightKeepaliveBytes = 0;
    /** Between `pagehide` and `pageshow`: the browser cancels requests without keepalive. */
    this.unloading = false;
    this.rateLimitedUntil = 0;
    this.reportedRateLimit = false;
    this.dropped = 0;
    this.envelopeUrl = options.envelopeUrl;
    this.sdkName = options.sdkName;
    this.headers = options.userAgent ? { "Content-Type": CONTENT_TYPE, "User-Agent": options.userAgent } : { "Content-Type": CONTENT_TYPE };
    this.debug = Boolean(options.debug);
    this.customTransport = options.customTransport;
    this.nativeFetch = options.nativeFetch !== void 0 ? options.nativeFetch : typeof globalThis.fetch === "function" ? globalThis.fetch.bind(globalThis) : null;
    this.warn = options.nativeWarn || ((...args) => console.warn(...args));
    this.nativeSetTimeout = options.nativeSetTimeout || globalThis.setTimeout.bind(globalThis);
    this.fetchTimeoutMs = typeof options.fetchTimeoutMs === "number" && options.fetchTimeoutMs > 0 ? options.fetchTimeoutMs : FETCH_TIMEOUT_MS;
  }
  isRateLimited(now = Date.now()) {
    return this.rateLimitedUntil > now;
  }
  send(event) {
    const now = Date.now();
    if (this.rateLimitedUntil > now) {
      this.dropped += 1;
      if (this.debug && !this.reportedRateLimit) {
        this.reportedRateLimit = true;
        this.warn(
          `[monitorio-browser] Rate limited for ${Math.ceil((this.rateLimitedUntil - now) / 1e3)}s; dropping event.`
        );
      }
      return null;
    }
    if (this.inFlight.size >= MAX_IN_FLIGHT) {
      this.dropped += 1;
      if (this.debug) {
        this.warn(`[monitorio-browser] Transport queue full (${MAX_IN_FLIGHT}); dropping event.`);
      }
      return null;
    }
    let serialized;
    try {
      serialized = serializeEnvelope(event, /* @__PURE__ */ new Date(), this.sdkName);
    } catch (err) {
      if (this.debug) this.warn("[monitorio-browser] Failed to serialize envelope:", err);
      return null;
    }
    if (serialized.eventBytes > MAX_EVENT_BYTES) {
      this.dropped += 1;
      if (this.debug) {
        this.warn(
          `[monitorio-browser] Event dropped: ${serialized.eventBytes} bytes after trimming, the limit is ${MAX_EVENT_BYTES}.`
        );
      }
      return null;
    }
    const item = {
      url: this.envelopeUrl,
      body: serialized.body,
      bytes: serialized.bytes,
      event,
      keepalive: false
    };
    this.activeItems.add(item);
    const task = this._deliver(item).catch((err) => {
      if (this.debug) this.warn("[monitorio-browser] Transport error:", err);
    }).finally(() => {
      this.inFlight.delete(task);
      this.activeItems.delete(item);
    });
    this.inFlight.add(task);
    return task;
  }
  async _deliver(item) {
    if (this.customTransport) {
      const res = await this.customTransport({
        url: item.url,
        body: item.body,
        headers: { ...this.headers },
        event: item.event
      });
      this._handleResponse(res);
      return;
    }
    if (this.nativeFetch && (this._reserveKeepalive(item) || !this.unloading)) {
      await this._fetch(item);
      return;
    }
    if (!this._sendViaBeacon(item)) {
      this.dropped += 1;
      if (this.debug) {
        this.warn(
          `[monitorio-browser] Event dropped: ${item.bytes} bytes cannot be sent` + (this.unloading ? " while the page unloads." : ".")
        );
      }
    }
  }
  /**
   * Counts the item against the keepalive budget. While the page goes away an item that
   * does not fit is cut to what is left of the budget. False when the item still does not fit.
   */
  _reserveKeepalive(item) {
    const room = MAX_KEEPALIVE_BYTES - this.inFlightKeepaliveBytes;
    if (item.bytes > room && this.unloading && room > ENVELOPE_HEADER_BYTES) {
      try {
        const cut = serializeEnvelope(item.event, /* @__PURE__ */ new Date(), this.sdkName, room - ENVELOPE_HEADER_BYTES);
        item.body = cut.body;
        item.bytes = cut.bytes;
      } catch {
      }
    }
    if (item.bytes > room) return false;
    item.keepalive = true;
    this.inFlightKeepaliveBytes += item.bytes;
    return true;
  }
  async _fetch(item) {
    const nativeFetch = this.nativeFetch;
    let controller;
    let timer;
    let timedOut = false;
    try {
      const init2 = {
        method: "POST",
        body: item.body,
        headers: { ...this.headers },
        mode: "cors",
        credentials: "omit",
        keepalive: item.keepalive
      };
      if (typeof AbortController === "function") {
        controller = new AbortController();
        init2.signal = controller.signal;
      }
      let fetchPromise;
      try {
        fetchPromise = nativeFetch(item.url, init2);
      } catch (syncErr) {
        if (item.keepalive && init2.signal) {
          delete init2.signal;
          controller = void 0;
          fetchPromise = nativeFetch(item.url, init2);
        } else {
          throw syncErr;
        }
      }
      const timeoutPromise = new Promise((_, reject) => {
        timer = this.nativeSetTimeout(() => {
          timedOut = true;
          try {
            controller?.abort();
          } catch {
          }
          reject(new Error(`Transport fetch timed out after ${this.fetchTimeoutMs}ms`));
        }, this.fetchTimeoutMs);
      });
      const answered = fetchPromise.then(async (response) => {
        if (item.keepalive) {
          try {
            await response.text();
          } catch {
          }
        }
        return response;
      });
      this._handleResponse(await Promise.race([answered, timeoutPromise]));
    } catch (err) {
      if (timedOut || err instanceof Error && err.name === "AbortError") {
        this.dropped += 1;
      }
      throw err;
    } finally {
      if (timer !== void 0) clearTimeout(timer);
      if (item.keepalive) {
        this.inFlightKeepaliveBytes = Math.max(0, this.inFlightKeepaliveBytes - item.bytes);
      }
    }
  }
  _handleResponse(res) {
    if (!res || typeof res.status !== "number") return;
    if (res.status === 429) {
      const delayMs = parseRateLimitMs(res.headers);
      this.rateLimitedUntil = Date.now() + delayMs;
      this.reportedRateLimit = false;
      if (this.debug) {
        this.warn(`[monitorio-browser] Received HTTP 429; pausing for ${Math.ceil(delayMs / 1e3)}s.`);
      }
    } else if (res.status >= 400 && this.debug) {
      this.warn(`[monitorio-browser] Ingest returned HTTP ${res.status}.`);
    }
  }
  _sendViaBeacon(item) {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        return navigator.sendBeacon(item.url, item.body);
      } catch {
        return false;
      }
    }
    return false;
  }
  /**
   * The page goes away. A request without keepalive that is still in flight is cancelled by
   * the browser, so its event is sent again, cut to fit a keepalive request. The server
   * counts an event id once.
   */
  pageHide() {
    this.unloading = true;
    if (this.customTransport || !this.nativeFetch) return;
    for (const item of this.activeItems) {
      if (item.keepalive || item.resent) continue;
      item.resent = true;
      const again = { ...item };
      if (this._reserveKeepalive(again)) {
        this._fetch(again).catch(() => {
        });
      } else {
        this._sendViaBeacon(again);
      }
    }
  }
  /** The page is shown again, for example from the back/forward cache. */
  pageShow() {
    this.unloading = false;
  }
  async flush(timeoutMs) {
    if (this.inFlight.size === 0) return true;
    const pending = Promise.all(Array.from(this.inFlight)).then(() => true);
    if (typeof timeoutMs !== "number" || !(timeoutMs > 0)) {
      return pending;
    }
    let timer;
    const timeout = new Promise((resolve) => {
      timer = setTimeout(() => resolve(false), timeoutMs);
    });
    try {
      return await Promise.race([pending, timeout]);
    } finally {
      if (timer !== void 0) clearTimeout(timer);
    }
  }
};

// src/scope.ts
var MAX_BREADCRUMBS = 100;
var Scope = class _Scope {
  constructor() {
    this.user = null;
    this.tags = {};
    this.contexts = {};
    this.extra = {};
    this.breadcrumbs = [];
  }
  clone() {
    const next = new _Scope();
    next.user = this.user ? { ...this.user } : null;
    next.tags = { ...this.tags };
    next.contexts = {};
    for (const key of Object.keys(this.contexts)) {
      next.contexts[key] = { ...this.contexts[key] };
    }
    next.extra = { ...this.extra };
    next.breadcrumbs = this.breadcrumbs.slice();
    next.fingerprint = this.fingerprint ? this.fingerprint.slice() : void 0;
    next.transaction = this.transaction;
    return next;
  }
  setUser(user) {
    this.user = user ? { ...user } : null;
  }
  setTag(key, value) {
    if (value === void 0 || value === null) delete this.tags[key];
    else this.tags[key] = String(value);
  }
  setTags(tags) {
    for (const key of Object.keys(tags)) {
      this.setTag(key, tags[key]);
    }
  }
  setContext(name, context) {
    if (context === null) {
      delete this.contexts[name];
    } else {
      this.contexts[name] = { ...context };
    }
  }
  setExtra(key, value) {
    this.extra[key] = value;
  }
  setExtras(extras) {
    for (const key of Object.keys(extras)) {
      this.extra[key] = extras[key];
    }
  }
  setFingerprint(fingerprint) {
    this.fingerprint = fingerprint ? fingerprint.slice() : void 0;
  }
  setTransaction(transaction) {
    this.transaction = transaction;
  }
  addBreadcrumb(crumb, maxBreadcrumbs) {
    const cap = Math.min(maxBreadcrumbs, MAX_BREADCRUMBS);
    if (cap <= 0) return;
    const entry = {
      ...crumb,
      timestamp: crumb.timestamp ?? nowSeconds()
    };
    this.breadcrumbs.push(entry);
    if (this.breadcrumbs.length > cap) {
      this.breadcrumbs.splice(0, this.breadcrumbs.length - cap);
    }
  }
  applyContext(ctx) {
    if (!ctx) return;
    if (ctx.user !== void 0) this.setUser(ctx.user);
    if (ctx.tags) this.setTags(ctx.tags);
    if (ctx.extra) this.setExtras(ctx.extra);
    if (ctx.contexts) {
      for (const k of Object.keys(ctx.contexts)) {
        this.setContext(k, ctx.contexts[k]);
      }
    }
    if (ctx.fingerprint) this.setFingerprint(ctx.fingerprint);
    if (ctx.transaction !== void 0) this.setTransaction(ctx.transaction);
  }
};

// src/context.ts
var SENSITIVE_NAME_RE = /(?:auth|token|secret|password|passwd|pwd|csrf|xsrf|session|cookie|key|jwt|bearer|sso|saml|credentials|sid|identity)/i;
var FILTERED = "[Filtered]";
function isSensitiveName(name) {
  if (SENSITIVE_NAME_RE.test(name)) return true;
  try {
    return SENSITIVE_NAME_RE.test(decodeURIComponent(name.replace(/\+/g, " ")));
  } catch {
    return false;
  }
}
function filterQueryString(query, sendDefaultPii = false) {
  if (!query) return query;
  return query.split("&").map((pair) => {
    const eq = pair.indexOf("=");
    if (eq < 0) return pair;
    const name = pair.slice(0, eq);
    return !sendDefaultPii || isSensitiveName(name) ? `${name}=${FILTERED}` : pair;
  }).join("&");
}
function filterFragment(fragment, sendDefaultPii) {
  const q = fragment.indexOf("?");
  if (q >= 0) return fragment.slice(0, q + 1) + filterQueryString(fragment.slice(q + 1), sendDefaultPii);
  return fragment.indexOf("=") >= 0 ? filterQueryString(fragment, sendDefaultPii) : fragment;
}
function filterUrlQuery(rawUrl, sendDefaultPii = false) {
  if (!rawUrl) return rawUrl;
  const hash = rawUrl.indexOf("#");
  const beforeHash = hash < 0 ? rawUrl : rawUrl.slice(0, hash);
  const q = beforeHash.indexOf("?");
  const head = q < 0 ? beforeHash : beforeHash.slice(0, q + 1) + filterQueryString(beforeHash.slice(q + 1), sendDefaultPii);
  return hash < 0 ? head : `${head}#${filterFragment(rawUrl.slice(hash + 1), sendDefaultPii)}`;
}
function collectRequestInfo(sendDefaultPii = false) {
  const req = {};
  if (typeof location !== "undefined" && typeof location.href === "string") {
    req.url = filterUrlQuery(location.href, sendDefaultPii);
  }
  const headers = {};
  if (typeof navigator !== "undefined" && typeof navigator.userAgent === "string" && navigator.userAgent) {
    headers["User-Agent"] = navigator.userAgent;
  }
  if (typeof document !== "undefined" && typeof document.referrer === "string" && document.referrer) {
    headers["Referer"] = filterUrlQuery(document.referrer, sendDefaultPii);
  }
  if (Object.keys(headers).length > 0) {
    req.headers = headers;
  }
  return req.url || req.headers ? req : void 0;
}
function parseUserAgent(ua) {
  const result = {};
  if (!ua) return result;
  const browserMatch = /(Edg|EdgA|EdgiOS)\/([\d.]+)/.exec(ua) || /(OPR|Opera)\/([\d.]+)/.exec(ua) || /(HeadlessChrome|Chrome|CriOS)\/([\d.]+)/.exec(ua) || /(Firefox|FxiOS)\/([\d.]+)/.exec(ua) || /Version\/([\d.]+).*?(Safari)/.exec(ua);
  if (browserMatch) {
    if (browserMatch[2] === "Safari") {
      result.browser = { name: "Safari", version: browserMatch[1] };
    } else {
      const rawName = browserMatch[1];
      const name = rawName === "Edg" || rawName === "EdgA" || rawName === "EdgiOS" ? "Edge" : rawName === "OPR" ? "Opera" : rawName === "CriOS" ? "Chrome" : rawName === "FxiOS" ? "Firefox" : rawName;
      result.browser = { name, version: browserMatch[2] };
    }
  }
  let osMatch;
  if (osMatch = /(?:iPhone|iPad|iPod).*?OS\s([\d_]+)/.exec(ua)) {
    result.os = { name: "iOS", version: osMatch[1].replace(/_/g, ".") };
    result.device = { family: /iPad/.test(ua) ? "iPad" : "iPhone" };
  } else if (osMatch = /Android\s([\d.]+)/.exec(ua)) {
    result.os = { name: "Android", version: osMatch[1] };
    result.device = { family: "Android" };
  } else if (osMatch = /Mac OS X\s([\d_]+)/.exec(ua)) {
    result.os = { name: "macOS", version: osMatch[1].replace(/_/g, ".") };
  } else if (osMatch = /Windows NT\s([\d.]+)/.exec(ua)) {
    result.os = { name: "Windows", version: osMatch[1] };
  } else if (/CrOS/.test(ua)) {
    result.os = { name: "Chrome OS" };
  } else if (/Linux/.test(ua)) {
    result.os = { name: "Linux" };
  }
  return result;
}
function collectBrowserContexts() {
  const contexts = {};
  const ua = typeof navigator !== "undefined" && typeof navigator.userAgent === "string" ? navigator.userAgent : "";
  const uaData = typeof navigator !== "undefined" ? navigator.userAgentData ?? void 0 : void 0;
  const parsed = parseUserAgent(ua);
  let browser = parsed.browser;
  if (uaData && Array.isArray(uaData.brands) && uaData.brands.length > 0) {
    const meaningful = uaData.brands.find(
      (b) => b.brand && !/not.?a.?brand/i.test(b.brand) && b.brand !== "Chromium"
    ) || uaData.brands.find((b) => b.brand && !/not.?a.?brand/i.test(b.brand));
    if (meaningful) {
      browser = {
        name: meaningful.brand,
        version: parsed.browser?.version || meaningful.version
      };
    }
  }
  if (browser) contexts.browser = browser;
  let os = parsed.os;
  if (uaData && uaData.platform) {
    os = {
      name: uaData.platform,
      ...parsed.os?.version ? { version: parsed.os.version } : {}
    };
  }
  if (os) contexts.os = os;
  if (parsed.device) {
    contexts.device = parsed.device;
  } else if (uaData && uaData.mobile) {
    contexts.device = { family: "Mobile" };
  }
  try {
    if (typeof Intl !== "undefined" && typeof Intl.DateTimeFormat === "function") {
      const opts = Intl.DateTimeFormat().resolvedOptions();
      const culture = {};
      if (opts.calendar) culture.calendar = opts.calendar;
      if (opts.locale) culture.locale = opts.locale;
      if (opts.timeZone) culture.timezone = opts.timeZone;
      if (Object.keys(culture).length > 0) {
        contexts.culture = culture;
      }
    }
  } catch {
  }
  return contexts;
}

// src/stack.ts
var MAX_FRAMES = 50;
var MAX_LINE_LENGTH = 2048;
var MAX_LINES_PER_END = 1e3;
var MAX_HEADER_NAME_LENGTH = 256;
var SDK_MARKER = "__monitorio_";
var NON_APP_RE = /(?:^|[\\/])node_modules(?:[\\/]|$)|^(?:chrome-extension|moz-extension|safari-extension|safari-web-extension):\/\/|^(?:node:|internal\/)|^\[native code\]$/;
var SPACE_RE = /\s/;
var V8_FRAME_LINE_RE = /(?:^|\n)[^\S\n]*at[^\S\n]/;
var LOC_LINE_COL_RE = /^(.*?):(\d+)(?::(\d+))?$/;
var GECKO_EVAL_RE = /\sline\s+(\d+)\s+>\s+(?:eval|Function)(?::\d+:\d+)?$/;
var BARE_URL_RE = /^((?:https?|file|blob|webpack(?:-[\w-]+)?|app):\/\/.+?):(\d+)(?::(\d+))?$/;
var FRAME_SCHEME_RE = /^(?:https?|file|blob|webpack|app|chrome-extension|moz-extension|safari-extension):/;
var REACT16_COMPONENT_RE = /^in\s+(\S+)(?:\s+\((?:created by\s[^)]*|at\s+([^)\s][^)]*))\))?$/;
function isInAppFilename(filename, hasLine, isComponentStack = false) {
  if (!filename) return false;
  if (NON_APP_RE.test(filename)) return false;
  if (filename === "<anonymous>" && !hasLine && !isComponentStack) return false;
  return true;
}
function isSpace(code) {
  if (code < 128) return code === 32 || code >= 9 && code <= 13;
  return SPACE_RE.test(String.fromCharCode(code));
}
function isDigit(code) {
  return code >= 48 && code <= 57;
}
function digitsBefore(s, end, min = 0) {
  let i = end;
  while (i > min && isDigit(s.charCodeAt(i - 1))) i--;
  return i;
}
function spacesBefore(s, end, min = 0) {
  let i = end;
  while (i > min && isSpace(s.charCodeAt(i - 1))) i--;
  return i;
}
function findLocationParen(s, from, end) {
  let open = s.indexOf("(", from + 2);
  while (open >= 0 && open + 1 < end) {
    if (isSpace(s.charCodeAt(open - 1))) return open;
    open = s.indexOf("(", open + 1);
  }
  return -1;
}
function v8EvalOrigin(s, from, to) {
  if (to - from < 9 || !s.startsWith("eval at", from) || !isSpace(s.charCodeAt(from + 7))) return null;
  let name = from + 8;
  while (name < to && isSpace(s.charCodeAt(name))) name++;
  let close2 = to - 1;
  if (s.charCodeAt(close2) !== 41) {
    const col = digitsBefore(s, to, name);
    if (col === to || s.charCodeAt(col - 1) !== 58) return null;
    const line = digitsBefore(s, col - 1, name);
    if (line === col - 1 || s.charCodeAt(line - 1) !== 58) return null;
    const anonymous = line - 1 - "<anonymous>".length;
    if (anonymous <= name || !s.startsWith("<anonymous>", anonymous)) return null;
    const comma = spacesBefore(s, anonymous, name) - 1;
    if (comma <= name || s.charCodeAt(comma) !== 44 || s.charCodeAt(comma - 1) !== 41) return null;
    close2 = comma - 1;
  }
  const open = findLocationParen(s, name, close2);
  return open < 0 ? null : { from: open + 1, to: close2 };
}
function splitLocation(raw) {
  let from = 0;
  let to = raw.length;
  for (; ; ) {
    while (from < to && isSpace(raw.charCodeAt(from))) from++;
    to = spacesBefore(raw, to, from);
    const origin = v8EvalOrigin(raw, from, to);
    if (!origin) break;
    from = origin.from;
    to = origin.to;
  }
  const trimmed = raw.slice(from, to);
  if (!trimmed || trimmed === "<anonymous>" || trimmed === "native" || trimmed === "[native code]") {
    return { filename: trimmed || "<anonymous>" };
  }
  const geckoEval = GECKO_EVAL_RE.exec(trimmed);
  if (geckoEval) {
    const file = trimmed.slice(0, geckoEval.index).trimEnd();
    if (file) return { filename: file, lineno: parseInt(geckoEval[1], 10) };
  }
  const loc = LOC_LINE_COL_RE.exec(trimmed);
  if (loc && loc[1]) {
    const lineno = parseInt(loc[2], 10);
    const colno = loc[3] ? parseInt(loc[3], 10) : void 0;
    return {
      filename: loc[1],
      lineno: Number.isFinite(lineno) ? lineno : void 0,
      colno: colno !== void 0 && Number.isFinite(colno) ? colno : void 0
    };
  }
  return { filename: trimmed };
}
function cleanFnName(fn) {
  if (!fn) return "?";
  const trimmed = fn.trim();
  if (!trimmed || trimmed === "<anonymous>" || trimmed === "global code" || trimmed === "eval code") {
    return "?";
  }
  return trimmed;
}
function splitCall(s) {
  const close2 = s.length - 1;
  if (s.charCodeAt(close2) !== 41) return null;
  const open = findLocationParen(s, 0, close2);
  return open < 0 ? null : { fn: s.slice(0, open), loc: s.slice(open + 1, close2) };
}
function parseV8Line(line, isComponentStack) {
  const rest = line.slice(2).trimStart();
  let target = rest;
  let call = null;
  if (rest.startsWith("async") && isSpace(rest.charCodeAt(5))) {
    target = rest.slice(5).trimStart();
    call = splitCall(target);
  }
  if (!call) call = splitCall(rest);
  if (call) {
    const loc2 = splitLocation(call.loc);
    return buildFrame(loc2.filename, cleanFnName(call.fn), loc2.lineno, loc2.colno, isComponentStack);
  }
  const loc = LOC_LINE_COL_RE.exec(target);
  if (loc && loc[1]) {
    return buildFrame(loc[1], "?", parseInt(loc[2], 10), loc[3] ? parseInt(loc[3], 10) : void 0, isComponentStack);
  }
  if (isComponentStack && !target.includes("://") && !target.includes(" ")) {
    return buildFrame("<anonymous>", cleanFnName(target), void 0, void 0, true);
  }
  return null;
}
function parseLine(line, isComponentStack) {
  const first = line.charCodeAt(0);
  if (isComponentStack && first === 105) {
    const legacy = REACT16_COMPONENT_RE.exec(line);
    if (legacy) {
      const loc = legacy[2] ? splitLocation(legacy[2]) : { filename: "<anonymous>" };
      return buildFrame(loc.filename, cleanFnName(legacy[1]), loc.lineno, loc.colno, true);
    }
  }
  if (first === 97 && line.charCodeAt(1) === 116 && isSpace(line.charCodeAt(2))) {
    return parseV8Line(line, isComponentStack);
  }
  const at = line.indexOf("@");
  if (at >= 0) {
    let rawFn = line.slice(0, at);
    if (rawFn.startsWith("async*")) rawFn = rawFn.slice(6);
    rawFn = rawFn.trim();
    const rawLoc = line.slice(at + 1).trim();
    if (!rawLoc && !rawFn) return null;
    if (!rawLoc) {
      return buildFrame("<anonymous>", cleanFnName(rawFn), void 0, void 0, isComponentStack);
    }
    const loc = splitLocation(rawLoc);
    const looksLikeFrame = loc.lineno !== void 0 || loc.filename === "[native code]" || loc.filename === "<anonymous>" || FRAME_SCHEME_RE.test(loc.filename) || loc.filename.endsWith(".js") || loc.filename.endsWith(".mjs") || loc.filename.endsWith(".cjs") || loc.filename.endsWith(".ts") || loc.filename.endsWith(".tsx") || loc.filename.includes("eval code");
    if (!looksLikeFrame) return null;
    return buildFrame(loc.filename, cleanFnName(rawFn), loc.lineno, loc.colno, isComponentStack);
  }
  const bareUrl = BARE_URL_RE.exec(line);
  if (bareUrl) {
    const colno = bareUrl[3] ? parseInt(bareUrl[3], 10) : void 0;
    return buildFrame(bareUrl[1], "?", parseInt(bareUrl[2], 10), colno, isComponentStack);
  }
  return null;
}
function buildFrame(filename, fn, lineno, colno, isComponentStack) {
  const isSdk = fn.includes(SDK_MARKER);
  const frame = {
    filename,
    function: fn,
    in_app: isSdk ? false : isInAppFilename(filename, lineno !== void 0, isComponentStack)
  };
  if (lineno !== void 0 && Number.isFinite(lineno)) frame.lineno = lineno;
  if (colno !== void 0 && Number.isFinite(colno)) frame.colno = colno;
  return frame;
}
function findFramesStart(stack, name, message) {
  const endsLine = (index) => index === stack.length || stack.charCodeAt(index) === 10;
  if (typeof message === "string" && message) {
    const header = typeof name === "string" && name ? `${name}: ${message}` : message;
    if (stack.startsWith(header) && endsLine(header.length)) return header.length;
    const at = stack.indexOf(": ") + 2;
    if (at >= 2 && at <= MAX_HEADER_NAME_LENGTH && stack.startsWith(message, at) && endsLine(at + message.length) && !/[\n@]/.test(stack.slice(0, at))) {
      return at + message.length;
    }
    if (stack.startsWith(message) && endsLine(message.length)) return message.length;
  }
  const firstFrame = V8_FRAME_LINE_RE.exec(stack);
  return firstFrame ? firstFrame.index : 0;
}
function collectFrames(stack, start, isComponentStack, keepSdkFrames) {
  let skippedSdkFrames = false;
  const read = (lineStart, lineEnd) => {
    let from = lineStart;
    let to = lineEnd;
    while (from < to && isSpace(stack.charCodeAt(from))) from++;
    while (to > from && isSpace(stack.charCodeAt(to - 1))) to--;
    if (to - from < 2 || to - from > MAX_LINE_LENGTH) return null;
    const frame = parseLine(stack.slice(from, to), isComponentStack);
    if (frame && !keepSdkFrames && frame.function.includes(SDK_MARKER)) {
      skippedSdkFrames = true;
      return null;
    }
    return frame;
  };
  const newest = [];
  let lo = start;
  let hi = stack.length;
  for (let lines = 0; lo < hi && newest.length < MAX_FRAMES && lines < MAX_LINES_PER_END; lines++) {
    let lineEnd = stack.indexOf("\n", lo);
    if (lineEnd < 0) lineEnd = hi;
    const frame = read(lo, lineEnd);
    if (frame) newest.push(frame);
    lo = lineEnd + 1;
  }
  const half = Math.floor(MAX_FRAMES / 2);
  let frames = [];
  for (let lines = 0; hi > lo && frames.length < half && lines < MAX_LINES_PER_END; lines++) {
    const lineStart = Math.max(stack.lastIndexOf("\n", hi - 1) + 1, lo);
    const frame = read(lineStart, hi);
    if (frame) frames.push(frame);
    hi = lineStart - 1;
  }
  for (let i = newest.length - 1; i >= 0; i--) frames.push(newest[i]);
  if (frames.length > MAX_FRAMES) {
    frames = frames.slice(0, half).concat(frames.slice(-half));
  }
  return { frames, skippedSdkFrames };
}
function parseStack(stack, options = {}) {
  if (!stack || typeof stack !== "string") return [];
  const isComponentStack = Boolean(options.componentStack);
  const start = findFramesStart(stack, options.name, options.message);
  const result = collectFrames(stack, start, isComponentStack, Boolean(options.keepSdkFrames));
  if (result.frames.length === 0 && result.skippedSdkFrames) {
    return collectFrames(stack, start, isComponentStack, true).frames;
  }
  return result.frames;
}
function extractTopFilenameFromStack(stack) {
  const frames = parseStack(stack, { keepSdkFrames: true });
  for (let i = frames.length - 1; i >= 0; i--) {
    const f = frames[i].filename;
    if (f && f !== "<anonymous>" && f !== "[native code]") {
      return f;
    }
  }
  return null;
}

// src/debug-ids-runtime.ts
var parsedStackCache = /* @__PURE__ */ new Map();
var filenameToDebugId = /* @__PURE__ */ new Map();
function collectRegistry(reg) {
  if (!reg || typeof reg !== "object") return;
  const map = reg;
  for (const stackKey of Object.keys(map)) {
    const debugId = map[stackKey];
    if (typeof debugId !== "string" || !debugId) continue;
    let filename = parsedStackCache.get(stackKey);
    if (filename === void 0) {
      filename = extractTopFilenameFromStack(stackKey);
      parsedStackCache.set(stackKey, filename);
    }
    if (filename) {
      filenameToDebugId.set(filename, debugId);
    }
  }
}
function getDebugIdMap() {
  const g = globalThis;
  collectRegistry(g._sentryDebugIds);
  collectRegistry(g._cronitorDebugIds);
  collectRegistry(g._monitorioDebugIds);
  return filenameToDebugId;
}
function attachDebugMeta(event) {
  const values = event.exception?.values;
  if (!values || values.length === 0) return;
  const debugMap = getDebugIdMap();
  if (debugMap.size === 0) return;
  const seenFiles = /* @__PURE__ */ new Set();
  const images = [];
  for (const exc of values) {
    const frames = exc.stacktrace?.frames;
    if (!frames) continue;
    for (const frame of frames) {
      const codeFile = frame.abs_path || frame.filename;
      if (!codeFile || seenFiles.has(codeFile)) continue;
      const debugId = debugMap.get(codeFile) || debugMap.get(frame.filename);
      if (debugId) {
        seenFiles.add(codeFile);
        images.push({
          type: "sourcemap",
          code_file: frame.filename,
          debug_id: debugId
        });
      }
    }
  }
  if (images.length > 0) {
    event.debug_meta = { images };
  }
}

// src/dedupe.ts
var DEFAULT_IGNORE_ERRORS = [
  /^Script error\.?$/,
  /^Javascript error: Script error\.? on line 0$/,
  /^ResizeObserver loop completed with undelivered notifications\.$/,
  /^ResizeObserver loop limit exceeded$/,
  /^Can't find variable: gmo$/,
  /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/
];
function matchesAny(value, patterns) {
  for (let i = 0; i < patterns.length; i++) {
    const p = patterns[i];
    if (typeof p === "string") {
      if (value.includes(p)) return true;
    } else if (p instanceof RegExp) {
      if (p.test(value)) return true;
    }
  }
  return false;
}
function getPossibleMessages(event) {
  const out = [];
  if (event.message) out.push(event.message);
  const exc = primaryException(event);
  if (exc) {
    if (exc.value) out.push(exc.value);
    if (exc.type && exc.value) out.push(`${exc.type}: ${exc.value}`);
    else if (exc.type) out.push(exc.type);
  }
  return out;
}
function getEventUrl(event) {
  const exc = primaryException(event);
  const frames = exc?.stacktrace?.frames;
  if (!frames || frames.length === 0) return null;
  for (let i = frames.length - 1; i >= 0; i--) {
    const fn = frames[i].filename;
    if (fn && fn !== "<anonymous>" && fn !== "[native code]") {
      return fn;
    }
  }
  return null;
}
function primaryException(event) {
  const values = event.exception?.values;
  if (!values || values.length === 0) return void 0;
  return values[values.length - 1];
}
function shouldFilterEvent(event, options) {
  const ignorePatterns = [];
  if (options.ignoreErrorsDefaults !== false) {
    for (let i = 0; i < DEFAULT_IGNORE_ERRORS.length; i++) {
      ignorePatterns.push(DEFAULT_IGNORE_ERRORS[i]);
    }
  }
  if (options.ignoreErrors && options.ignoreErrors.length > 0) {
    for (let i = 0; i < options.ignoreErrors.length; i++) {
      ignorePatterns.push(options.ignoreErrors[i]);
    }
  }
  if (ignorePatterns.length > 0) {
    const messages = getPossibleMessages(event);
    for (const msg of messages) {
      if (matchesAny(msg, ignorePatterns)) return true;
    }
  }
  const url = getEventUrl(event);
  if (url) {
    if (options.denyUrls && options.denyUrls.length > 0 && matchesAny(url, options.denyUrls)) {
      return true;
    }
    if (options.allowUrls && options.allowUrls.length > 0 && !matchesAny(url, options.allowUrls)) {
      return true;
    }
  }
  return false;
}
function sameFrames(a, b) {
  if (!a && !b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    const fa = a[i];
    const fb = b[i];
    if (fa.filename !== fb.filename || fa.function !== fb.function || fa.lineno !== fb.lineno || fa.colno !== fb.colno) {
      return false;
    }
  }
  return true;
}
function isDuplicateEvent(current, previous) {
  if (!previous) return false;
  const curExc = primaryException(current);
  const prevExc = primaryException(previous);
  if (curExc && prevExc) {
    return curExc.type === prevExc.type && curExc.value === prevExc.value && sameFrames(curExc.stacktrace?.frames, prevExc.stacktrace?.frames);
  }
  if (!curExc && !prevExc && current.message && previous.message) {
    return current.message === previous.message && current.level === previous.level;
  }
  return false;
}

// src/breadcrumbs.ts
var INPUT_DEBOUNCE_MS = 1e3;
var MAX_SELECTOR_LEN = 80;
var MAX_SELECTOR_DEPTH = 5;
function cssSelector(node) {
  if (!node || typeof node !== "object") return "<unknown>";
  const parts = [];
  let cur = node;
  let len = 0;
  for (let depth = 0; cur && depth < MAX_SELECTOR_DEPTH; depth++) {
    if (!cur.tagName) break;
    const tag = cur.tagName.toLowerCase();
    if (tag === "html") break;
    let seg = tag;
    if (cur.id) seg += `#${cur.id}`;
    if (typeof cur.className === "string" && cur.className.trim()) {
      const classes = cur.className.trim().split(/\s+/).filter(Boolean);
      if (classes.length > 0) seg += `.${classes.join(".")}`;
    }
    const nextLen = len + seg.length + (parts.length > 0 ? 3 : 0);
    if (parts.length > 0 && nextLen > MAX_SELECTOR_LEN) break;
    parts.unshift(seg);
    len = nextLen;
    if (tag === "body") break;
    cur = cur.parentElement || null;
  }
  return parts.join(" > ") || "<unknown>";
}
function currentHrefPath() {
  if (typeof location === "undefined") return "";
  return `${location.pathname || ""}${location.search || ""}${location.hash || ""}`;
}
function resolveFullUrl(rawUrl) {
  try {
    if (typeof location !== "undefined" && location.href) {
      return new URL(rawUrl, location.href).href;
    }
    return new URL(rawUrl).href;
  } catch {
    return rawUrl;
  }
}
function extractHost(rawUrl) {
  try {
    const parsed = typeof location !== "undefined" && location.href ? new URL(rawUrl, location.href) : new URL(rawUrl);
    return parsed.host || null;
  } catch {
    return null;
  }
}
function headersToRecord(headers) {
  const out = {};
  try {
    headers.forEach((val, key) => {
      out[key.toLowerCase()] = val;
    });
  } catch {
  }
  return out;
}
function parseXhrHeaders(raw) {
  const out = {};
  if (!raw) return out;
  for (const line of raw.trim().split(/[\r\n]+/)) {
    const idx = line.indexOf(":");
    if (idx > 0) {
      out[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
    }
  }
  return out;
}
var xhrMeta = /* @__PURE__ */ new WeakMap();
function installBreadcrumbs(hooks) {
  const cleanups = [];
  const safeUrl = (rawUrl) => filterUrlQuery(rawUrl, hooks.sendDefaultPii);
  const addListener = hooks.nativeAddEventListener || (typeof EventTarget !== "undefined" ? EventTarget.prototype.addEventListener : void 0);
  const removeListener = hooks.nativeRemoveEventListener || (typeof EventTarget !== "undefined" ? EventTarget.prototype.removeEventListener : void 0);
  const nativeConsoleWarn = typeof console !== "undefined" && typeof console.warn === "function" ? console.warn.bind(console) : () => void 0;
  if (typeof document !== "undefined" && addListener && removeListener) {
    const onClick = (ev) => {
      try {
        hooks.addBreadcrumb({ category: "ui.click", message: cssSelector(ev.target) }, { event: ev });
      } catch {
      }
    };
    addListener.call(document, "click", onClick, true);
    cleanups.push(() => removeListener.call(document, "click", onClick, true));
    let lastInputTarget = null;
    let lastInputAt = 0;
    const onInput = (ev) => {
      try {
        const now = Date.now();
        if (ev.target === lastInputTarget && now - lastInputAt < INPUT_DEBOUNCE_MS) {
          return;
        }
        lastInputTarget = ev.target;
        lastInputAt = now;
        hooks.addBreadcrumb({ category: "ui.input", message: cssSelector(ev.target) }, { event: ev });
      } catch {
      }
    };
    addListener.call(document, "input", onInput, true);
    cleanups.push(() => removeListener.call(document, "input", onInput, true));
  }
  if (typeof console !== "undefined") {
    const levels = [
      ["debug", "debug"],
      ["info", "info"],
      ["log", "log"],
      ["warn", "warning"],
      ["error", "error"]
    ];
    for (const [method, level] of levels) {
      const orig = console[method];
      if (typeof orig !== "function") continue;
      const wrapped = {
        __monitorio_console__(...args) {
          if (hooks.inHook()) return orig.apply(console, args);
          try {
            const safeArgs = jsonSafe(args, 4, 30);
            const msg = args.map((a) => typeof a === "string" ? a : safeString(a)).join(" ");
            hooks.addBreadcrumb(
              {
                category: "console",
                level,
                message: msg,
                data: { arguments: safeArgs, logger: "console" }
              },
              { input: args }
            );
            if (method === "error" && hooks.captureConsoleErrors) {
              const errArg = args.find((a) => a instanceof Error);
              const extra = { arguments: safeArgs };
              if (errArg) {
                hooks.captureException(errArg, {
                  level: "error",
                  logger: "console",
                  mechanism: { type: "auto.core.capture_console", handled: true },
                  extra
                });
              } else {
                hooks.captureMessage(msg, "error", {
                  level: "error",
                  logger: "console",
                  extra
                });
              }
            }
          } catch {
          }
          return orig.apply(console, args);
        }
      }.__monitorio_console__;
      console[method] = wrapped;
      cleanups.push(() => {
        if (console[method] === wrapped) console[method] = orig;
      });
    }
  }
  if (typeof globalThis.fetch === "function") {
    const origFetch = globalThis.fetch;
    const wrappedFetch = {
      __monitorio_fetch__(input, init2) {
        let method = "GET";
        let rawUrl = "";
        try {
          if (typeof input === "string") {
            rawUrl = input;
          } else if (typeof URL !== "undefined" && input instanceof URL) {
            rawUrl = input.href;
          } else if (input && typeof input === "object") {
            rawUrl = input.url || "";
            if (input.method) method = input.method;
          }
          if (init2 && init2.method) method = String(init2.method);
          method = method.toUpperCase();
        } catch {
        }
        if (rawUrl && hooks.isIngestUrl(rawUrl) || hooks.inHook()) {
          return origFetch.call(globalThis, input, init2);
        }
        const callStack = hooks.httpClientErrors ? new Error().stack : void 0;
        return origFetch.call(globalThis, input, init2).then(
          (response) => {
            try {
              const status = response.status;
              const crumb = {
                type: "http",
                category: "fetch",
                data: { method, url: safeUrl(rawUrl), status_code: status }
              };
              if (status >= 500) crumb.level = "error";
              else if (status >= 400) crumb.level = "warning";
              hooks.addBreadcrumb(crumb, { input: [input, init2], response });
              if (hooks.httpClientErrors && status >= 500 && status <= 599) {
                const msg = `HTTP Client Error with status code: ${status}`;
                const respHeaders = headersToRecord(response.headers);
                const contentLen = respHeaders["content-length"] ? Number(respHeaders["content-length"]) : void 0;
                const syntheticErr = new Error(msg);
                if (callStack) syntheticErr.stack = callStack;
                hooks.captureException(syntheticErr, {
                  mechanism: { type: "auto.http.client.fetch", handled: false },
                  request: {
                    method,
                    url: safeUrl(resolveFullUrl(rawUrl)),
                    headers: typeof navigator !== "undefined" && navigator.userAgent ? { "User-Agent": navigator.userAgent } : void 0
                  },
                  contexts: {
                    response: {
                      status_code: status,
                      headers: respHeaders,
                      ...contentLen !== void 0 && Number.isFinite(contentLen) ? { body_size: contentLen } : {}
                    }
                  }
                });
              }
            } catch {
            }
            return response;
          },
          (error) => {
            try {
              hooks.addBreadcrumb(
                {
                  type: "http",
                  category: "fetch",
                  level: "error",
                  data: { method, url: safeUrl(rawUrl) }
                },
                { input: [input, init2] }
              );
              if (error instanceof TypeError && error.message === "Failed to fetch" && rawUrl) {
                const host = extractHost(rawUrl);
                if (host) {
                  try {
                    error.message = `Failed to fetch (${host})`;
                  } catch {
                  }
                }
              }
            } catch {
            }
            throw error;
          }
        );
      }
    }.__monitorio_fetch__;
    globalThis.fetch = wrappedFetch;
    cleanups.push(() => {
      if (globalThis.fetch === wrappedFetch) globalThis.fetch = origFetch;
    });
  }
  if (typeof XMLHttpRequest !== "undefined" && XMLHttpRequest.prototype) {
    const origOpen = XMLHttpRequest.prototype.open;
    const origSend = XMLHttpRequest.prototype.send;
    const wrappedOpen = {
      __monitorio_xhr_open__(method, url, ...rest) {
        try {
          xhrMeta.set(this, {
            method: String(method || "GET").toUpperCase(),
            url: typeof url === "string" ? url : String(url)
          });
        } catch {
        }
        return origOpen.apply(this, [method, url, ...rest]);
      }
    }.__monitorio_xhr_open__;
    const wrappedSend = {
      __monitorio_xhr_send__(...args) {
        const xhr = this;
        const meta = xhrMeta.get(xhr);
        if (meta && !hooks.isIngestUrl(meta.url) && !hooks.inHook() && addListener) {
          const callStack = hooks.httpClientErrors ? new Error().stack : void 0;
          let recorded = false;
          const onReady = () => {
            if (xhr.readyState !== 4 || recorded) return;
            recorded = true;
            try {
              const status = xhr.status;
              const crumb = {
                type: "http",
                category: "xhr",
                data: { method: meta.method, url: safeUrl(meta.url), status_code: status }
              };
              if (status >= 500 || status === 0) crumb.level = "error";
              else if (status >= 400) crumb.level = "warning";
              hooks.addBreadcrumb(crumb, { xhr });
              if (hooks.httpClientErrors && status >= 500 && status <= 599) {
                const msg = `HTTP Client Error with status code: ${status}`;
                const respHeaders = parseXhrHeaders(xhr.getAllResponseHeaders());
                const syntheticErr = new Error(msg);
                if (callStack) syntheticErr.stack = callStack;
                hooks.captureException(syntheticErr, {
                  mechanism: { type: "auto.http.client.xhr", handled: false },
                  request: {
                    method: meta.method,
                    url: safeUrl(resolveFullUrl(meta.url)),
                    headers: typeof navigator !== "undefined" && navigator.userAgent ? { "User-Agent": navigator.userAgent } : void 0
                  },
                  contexts: {
                    response: {
                      status_code: status,
                      headers: respHeaders
                    }
                  }
                });
              }
            } catch {
            }
          };
          addListener.call(xhr, "readystatechange", onReady);
        }
        return origSend.apply(this, args);
      }
    }.__monitorio_xhr_send__;
    XMLHttpRequest.prototype.open = wrappedOpen;
    XMLHttpRequest.prototype.send = wrappedSend;
    cleanups.push(() => {
      if (XMLHttpRequest.prototype.open === wrappedOpen) XMLHttpRequest.prototype.open = origOpen;
      if (XMLHttpRequest.prototype.send === wrappedSend) XMLHttpRequest.prototype.send = origSend;
    });
  }
  let lastHref = currentHrefPath();
  const recordNav = () => {
    const to = currentHrefPath();
    if (!to) return;
    const from = lastHref;
    if (from === to) return;
    lastHref = to;
    hooks.addBreadcrumb({
      category: "navigation",
      data: { from: safeUrl(from), to: safeUrl(to) },
      timestamp: nowSeconds()
    });
  };
  if (typeof history !== "undefined") {
    for (const method of ["pushState", "replaceState"]) {
      const orig = history[method];
      if (typeof orig !== "function") continue;
      const wrapped = {
        __monitorio_history__(...args) {
          const result = orig.apply(this, args);
          try {
            recordNav();
          } catch {
          }
          return result;
        }
      }.__monitorio_history__;
      history[method] = wrapped;
      cleanups.push(() => {
        if (history[method] === wrapped) history[method] = orig;
      });
    }
  }
  if (typeof window !== "undefined" && addListener && removeListener) {
    const onPop = () => {
      try {
        recordNav();
      } catch {
      }
    };
    addListener.call(window, "popstate", onPop);
    addListener.call(window, "hashchange", onPop);
    cleanups.push(() => {
      removeListener.call(window, "popstate", onPop);
      removeListener.call(window, "hashchange", onPop);
    });
  }
  return {
    nativeConsoleWarn,
    teardown: () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        try {
          cleanups[i]();
        } catch {
        }
      }
    }
  };
}

// src/handlers.ts
var XHR_PROPS = ["onreadystatechange", "onload", "onerror", "onprogress"];
var EVENT_TARGET_STATE_KEY = /* @__PURE__ */ Symbol.for("monitorio.browser.eventTargetState");
var OWN_ADD_MARKER = /* @__PURE__ */ Symbol.for("monitorio.browser.wrappedAdd");
var OWN_REMOVE_MARKER = /* @__PURE__ */ Symbol.for("monitorio.browser.removeShim");
function unwrapMarked(fn, marker) {
  let cur = fn;
  const seen = /* @__PURE__ */ new Set();
  while (typeof cur === "function" && !seen.has(cur)) {
    seen.add(cur);
    const next = cur[marker];
    if (typeof next === "function") {
      cur = next;
    } else {
      break;
    }
  }
  return cur;
}
function getEventTargetState() {
  if (typeof EventTarget === "undefined" || !EventTarget.prototype) return null;
  const g = globalThis;
  if (!g[EVENT_TARGET_STATE_KEY]) {
    g[EVENT_TARGET_STATE_KEY] = {
      nativeAdd: unwrapMarked(EventTarget.prototype.addEventListener, OWN_ADD_MARKER),
      nativeRemove: unwrapMarked(EventTarget.prototype.removeEventListener, OWN_REMOVE_MARKER),
      allWrappers: /* @__PURE__ */ new WeakMap(),
      wrappedFlag: /* @__PURE__ */ new WeakSet()
    };
  }
  return g[EVENT_TARGET_STATE_KEY];
}
function installHandlers(hooks) {
  const cleanups = [];
  const wrappedListeners = /* @__PURE__ */ new WeakMap();
  let installed = true;
  const etState = getEventTargetState();
  const wrappedFlag = etState ? etState.wrappedFlag : /* @__PURE__ */ new WeakSet();
  const nativeAddEventListener = etState?.nativeAdd;
  const nativeRemoveEventListener = etState?.nativeRemove;
  const rawSetTimeout = typeof globalThis.setTimeout === "function" ? globalThis.setTimeout : void 0;
  const ignoredErrors = [];
  function ignoreNextOnError(err) {
    const entry = { value: err };
    ignoredErrors.push(entry);
    if (rawSetTimeout) {
      rawSetTimeout.call(
        globalThis,
        () => {
          const idx = ignoredErrors.indexOf(entry);
          if (idx >= 0) ignoredErrors.splice(idx, 1);
        },
        0
      );
    } else {
      ignoredErrors.length = 0;
    }
  }
  function consumeIgnoredError(errEv) {
    if (ignoredErrors.length === 0) return false;
    const rawErr = errEv.error;
    for (let i = 0; i < ignoredErrors.length; i++) {
      const candidate = ignoredErrors[i].value;
      if (Object.is(candidate, rawErr) || candidate === void 0 && rawErr === null && errEv.message === "Uncaught undefined") {
        ignoredErrors.splice(i, 1);
        return true;
      }
    }
    return false;
  }
  function wrapCallback(fn, mechanism) {
    if (typeof fn !== "function" || wrappedFlag.has(fn)) return fn;
    const wrapped = {
      __monitorio_wrap__(...args) {
        try {
          return fn.apply(this, args);
        } catch (err) {
          if (!installed) throw err;
          ignoreNextOnError(err);
          if (mechanism && !hooks.wasCaptured(err)) {
            hooks.markCaptured(err);
            hooks.captureException(err, {
              mechanism,
              extra: { arguments: jsonSafe(args, 3, 10) }
            });
          }
          throw err;
        }
      }
    }.__monitorio_wrap__;
    wrappedFlag.add(wrapped);
    return wrapped;
  }
  if (typeof window !== "undefined" && nativeAddEventListener && nativeRemoveEventListener) {
    const onError = (ev) => {
      try {
        const errEv = ev;
        if (!errEv.error && !errEv.message) return;
        if (consumeIgnoredError(errEv)) return;
        const rawErr = errEv.error;
        if (rawErr && hooks.wasCaptured(rawErr)) return;
        const synthetic = new Error(errEv.message || "Unknown error");
        synthetic.stack = "";
        if (errEv.filename) {
          const line = errEv.lineno || 0;
          const col = errEv.colno || 0;
          synthetic.stack = `${synthetic.name}: ${synthetic.message}
    at ${errEv.filename}:${line}:${col}`;
        }
        if (rawErr !== void 0 && rawErr !== null) {
          hooks.markCaptured(rawErr);
          hooks.captureException(rawErr, {
            mechanism: { type: "auto.browser.global_handlers.onerror", handled: false },
            syntheticException: synthetic
          });
          return;
        }
        hooks.captureException(synthetic, {
          mechanism: { type: "auto.browser.global_handlers.onerror", handled: false, synthetic: true }
        });
      } catch {
      }
    };
    nativeAddEventListener.call(window, "error", onError);
    cleanups.push(() => nativeRemoveEventListener.call(window, "error", onError));
    const onRejection = (ev) => {
      try {
        const rejEv = ev;
        const reason = rejEv.reason;
        if (reason && hooks.wasCaptured(reason)) return;
        if (reason && typeof reason === "object") hooks.markCaptured(reason);
        if (isErrorLike(reason)) {
          hooks.captureException(reason, {
            mechanism: { type: "auto.browser.global_handlers.onunhandledrejection", handled: false }
          });
        } else {
          const serialized = jsonSafe(reason, 4, 50);
          let value;
          if (reason !== null && typeof reason === "object" && !Array.isArray(reason)) {
            const keys = Object.keys(reason).sort();
            value = keys.length > 0 ? `Object captured as promise rejection with keys: ${keys.join(", ")}` : "Non-Error promise rejection captured with value: {}";
          } else {
            value = `Non-Error promise rejection captured with value: ${safeString(reason)}`;
          }
          const synthetic = new Error(value);
          synthetic.name = "UnhandledRejection";
          synthetic.stack = "";
          hooks.captureException(synthetic, {
            originalException: reason,
            mechanism: {
              type: "auto.browser.global_handlers.onunhandledrejection",
              handled: false,
              synthetic: true
            },
            extra: { __serialized__: serialized }
          });
        }
      } catch {
      }
    };
    nativeAddEventListener.call(window, "unhandledrejection", onRejection);
    cleanups.push(() => nativeRemoveEventListener.call(window, "unhandledrejection", onRejection));
    for (const [type, hook] of [
      ["pagehide", hooks.onPageHide],
      ["pageshow", hooks.onPageShow]
    ]) {
      const listener = () => {
        try {
          hook();
        } catch {
        }
      };
      nativeAddEventListener.call(window, type, listener);
      cleanups.push(() => nativeRemoveEventListener.call(window, type, listener));
    }
  }
  if (typeof globalThis.setTimeout === "function") {
    const origSetTimeout = globalThis.setTimeout;
    const wrappedSetTimeout = function(handler, timeout, ...args) {
      const fn = typeof handler === "function" ? wrapCallback(handler, { type: "auto.browser.browserapierrors.setTimeout", handled: false }) : handler;
      return origSetTimeout.apply(this, [fn, timeout, ...args]);
    };
    globalThis.setTimeout = wrappedSetTimeout;
    cleanups.push(() => {
      if (globalThis.setTimeout === wrappedSetTimeout) globalThis.setTimeout = origSetTimeout;
    });
  }
  if (typeof globalThis.setInterval === "function") {
    const origSetInterval = globalThis.setInterval;
    const wrappedSetInterval = function(handler, timeout, ...args) {
      const fn = typeof handler === "function" ? wrapCallback(handler, { type: "auto.browser.browserapierrors.setInterval", handled: false }) : handler;
      return origSetInterval.apply(this, [fn, timeout, ...args]);
    };
    globalThis.setInterval = wrappedSetInterval;
    cleanups.push(() => {
      if (globalThis.setInterval === wrappedSetInterval) globalThis.setInterval = origSetInterval;
    });
  }
  if (typeof globalThis.requestAnimationFrame === "function") {
    const origRaf = globalThis.requestAnimationFrame;
    const wrappedRaf = function(callback) {
      const fn = typeof callback === "function" ? wrapCallback(callback, {
        type: "auto.browser.browserapierrors.requestAnimationFrame",
        handled: false
      }) : callback;
      return origRaf.call(this, fn);
    };
    globalThis.requestAnimationFrame = wrappedRaf;
    cleanups.push(() => {
      if (globalThis.requestAnimationFrame === wrappedRaf) globalThis.requestAnimationFrame = origRaf;
    });
  }
  if (etState && nativeAddEventListener && nativeRemoveEventListener) {
    const delegateAdd = unwrapMarked(EventTarget.prototype.addEventListener, OWN_ADD_MARKER);
    let active = true;
    const wrappedAdd = function(type, listener, options) {
      if (active && typeof listener === "function" && !wrappedFlag.has(listener)) {
        let wrapped = wrappedListeners.get(listener);
        let set = etState.allWrappers.get(listener);
        if (!wrapped) {
          wrapped = wrapCallback(
            listener,
            type === "react-invokeguardedcallback" ? null : {
              type: "auto.browser.browserapierrors.addEventListener",
              handled: false,
              data: { event: type, handler: listener.name || "<anonymous>" }
            }
          );
          wrappedListeners.set(listener, wrapped);
          if (!set) {
            set = /* @__PURE__ */ new Set();
            etState.allWrappers.set(listener, set);
          }
          set.add(wrapped);
        }
        try {
          nativeRemoveEventListener.call(this, type, listener, options);
          for (const other of set || []) {
            if (other !== wrapped) nativeRemoveEventListener.call(this, type, other, options);
          }
        } catch {
        }
        return delegateAdd.call(this, type, wrapped, options);
      }
      return delegateAdd.call(this, type, listener, options);
    };
    wrappedAdd[OWN_ADD_MARKER] = delegateAdd;
    EventTarget.prototype.addEventListener = wrappedAdd;
    const currentRemove = EventTarget.prototype.removeEventListener;
    if (typeof currentRemove[OWN_REMOVE_MARKER] !== "function") {
      const delegateRemove = currentRemove;
      const removeShim = function(type, listener, options) {
        if (typeof listener === "function") {
          const wrappers = etState.allWrappers.get(listener);
          if (wrappers) {
            for (const w of wrappers) {
              delegateRemove.call(this, type, w, options);
            }
          }
        }
        return delegateRemove.call(this, type, listener, options);
      };
      removeShim[OWN_REMOVE_MARKER] = delegateRemove;
      EventTarget.prototype.removeEventListener = removeShim;
    }
    cleanups.push(() => {
      active = false;
      if (EventTarget.prototype.addEventListener === wrappedAdd) {
        EventTarget.prototype.addEventListener = delegateAdd;
      }
    });
  }
  if (typeof XMLHttpRequest !== "undefined" && XMLHttpRequest.prototype) {
    const origSend = XMLHttpRequest.prototype.send;
    const wrappedSend = function(...args) {
      for (const prop of XHR_PROPS) {
        const handler = this[prop];
        if (typeof handler === "function" && !wrappedFlag.has(handler)) {
          try {
            this[prop] = wrapCallback(handler, {
              type: `auto.browser.browserapierrors.xhr.${prop}`,
              handled: false,
              data: { handler: handler.name || "<anonymous>" }
            });
          } catch {
          }
        }
      }
      return origSend.apply(this, args);
    };
    XMLHttpRequest.prototype.send = wrappedSend;
    cleanups.push(() => {
      if (XMLHttpRequest.prototype.send === wrappedSend) XMLHttpRequest.prototype.send = origSend;
    });
  }
  return {
    nativeAddEventListener,
    nativeRemoveEventListener,
    teardown: () => {
      installed = false;
      for (let i = cleanups.length - 1; i >= 0; i--) {
        try {
          cleanups[i]();
        } catch {
        }
      }
    }
  };
}

// src/client.ts
var MAX_CHAIN_DEPTH = 10;
var MAX_TYPE_LEN = 128;
var MAX_VALUE_LEN = 4e3;
var CAPTURED_SYMBOL = /* @__PURE__ */ Symbol.for("monitorio.browser.captured");
var CAPTURED_EVENT_ID_SYMBOL = /* @__PURE__ */ Symbol.for("monitorio.browser.capturedEventId");
var GLOBAL_STATE_KEY = /* @__PURE__ */ Symbol.for("monitorio.browser.state");
var PRIMITIVE_CAPTURE_TTL_MS = 2e3;
function getGlobalState() {
  const g = globalThis;
  if (!g[GLOBAL_STATE_KEY]) {
    g[GLOBAL_STATE_KEY] = {
      client: null,
      captured: /* @__PURE__ */ new WeakSet(),
      capturedEventIds: /* @__PURE__ */ new WeakMap(),
      lastCapturedPrimitive: null
    };
  }
  return g[GLOBAL_STATE_KEY];
}
function getActiveClient() {
  return getGlobalState().client;
}
function setActiveClient(client) {
  const state = getGlobalState();
  state.client = client;
  state.lastCapturedPrimitive = null;
}
function markCaptured(err, eventId) {
  const state = getGlobalState();
  if (!err || typeof err !== "object") {
    if (eventId) {
      state.lastCapturedPrimitive = { value: err, eventId, ts: Date.now() };
    }
    return;
  }
  state.captured.add(err);
  if (eventId) {
    state.capturedEventIds.set(err, eventId);
  }
  try {
    Object.defineProperty(err, CAPTURED_SYMBOL, {
      value: true,
      enumerable: false,
      configurable: true
    });
    if (eventId) {
      Object.defineProperty(err, CAPTURED_EVENT_ID_SYMBOL, {
        value: eventId,
        enumerable: false,
        configurable: true
      });
    }
  } catch {
  }
}
function wasCaptured(err) {
  if (!err || typeof err !== "object") return false;
  if (getGlobalState().captured.has(err)) return true;
  try {
    return err[CAPTURED_SYMBOL] === true;
  } catch {
    return false;
  }
}
function getCapturedEventId(err) {
  const state = getGlobalState();
  if (!err || typeof err !== "object") {
    const last = state.lastCapturedPrimitive;
    if (last && Object.is(last.value, err) && Date.now() - last.ts <= PRIMITIVE_CAPTURE_TTL_MS) {
      return last.eventId;
    }
    return null;
  }
  const id = state.capturedEventIds.get(err);
  if (id) return id;
  try {
    const symId = err[CAPTURED_EVENT_ID_SYMBOL];
    return typeof symId === "string" ? symId : null;
  } catch {
    return null;
  }
}
function collectExceptionChain(root) {
  const seen = /* @__PURE__ */ new Set();
  let nextId = 0;
  const result = [];
  function visit(err, parentId, source) {
    if (nextId >= MAX_CHAIN_DEPTH || !isErrorLike(err) || seen.has(err)) return;
    seen.add(err);
    const id = nextId++;
    const errWithMembers = err;
    const isGroup = Array.isArray(errWithMembers.errors) && errWithMembers.errors.length > 0;
    const node = { error: err, id, parentId, source, isGroup };
    if (errWithMembers.cause !== void 0) {
      visit(errWithMembers.cause, id, "cause");
    }
    if (isGroup) {
      for (let i = 0; i < errWithMembers.errors.length; i++) {
        visit(errWithMembers.errors[i], id, `errors[${i}]`);
      }
    }
    result.push(node);
  }
  visit(root);
  return result;
}
function buildExceptionValues(err, mechanism, componentStack) {
  if (!isErrorLike(err)) {
    const text = err !== null && typeof err === "object" ? (() => {
      try {
        return JSON.stringify(jsonSafe(err, 4, 30));
      } catch {
        return safeString(err);
      }
    })() : safeString(err);
    return [
      {
        type: "Error",
        value: truncate(text, MAX_VALUE_LEN),
        mechanism: { ...mechanism, synthetic: true }
      }
    ];
  }
  const nodes = collectExceptionChain(err);
  const hasMultiple = nodes.length > 1 || Boolean(componentStack);
  const values = [];
  let nextExtraId = nodes.length;
  if (componentStack) {
    const primaryType = truncate(
      safeString(err.name || err.constructor && err.constructor.name || "Error"),
      MAX_TYPE_LEN
    );
    const compFrames = parseStack(componentStack, { componentStack: true });
    values.push({
      type: `React ErrorBoundary ${primaryType}`,
      value: truncate(safeString(err.message || ""), MAX_VALUE_LEN),
      mechanism: {
        type: "chained",
        handled: true,
        exception_id: nextExtraId++,
        parent_id: 0,
        source: "cause"
      },
      ...compFrames.length > 0 ? { stacktrace: { frames: compFrames } } : {}
    });
  }
  for (const node of nodes) {
    const link = node.error;
    const typeName = truncate(
      safeString(link.name || link.constructor && link.constructor.name || "Error"),
      MAX_TYPE_LEN
    );
    const val = truncate(safeString(link.message || ""), MAX_VALUE_LEN);
    const frames = parseStack(link.stack, { name: link.name, message: link.message });
    const isPrimary = node.id === 0;
    const mech = isPrimary ? { ...mechanism } : {
      type: "chained",
      handled: mechanism.handled
    };
    if (hasMultiple) {
      mech.exception_id = node.id;
      if (node.parentId !== void 0) mech.parent_id = node.parentId;
      if (node.source) mech.source = node.source;
      if (node.isGroup) mech.is_exception_group = true;
    }
    const entry = {
      type: typeName,
      value: val,
      mechanism: mech
    };
    if (frames.length > 0) {
      entry.stacktrace = { frames };
    }
    values.push(entry);
  }
  return values;
}
var HOOK_TIMEOUT_MS = 3e4;
var MonitorioClient = class {
  constructor(options, config = {}) {
    this.scope = new Scope();
    /** The scopes of the `withScope` callbacks that are running, the innermost last. */
    this.scopeStack = [];
    this.transport = null;
    this.lastEvent = null;
    this._lastEventId = null;
    this.isCapturing = false;
    /** True while `beforeBreadcrumb` or `beforeSend` runs: what a hook does is not recorded. */
    this.inHook = false;
    this.closed = false;
    this.pendingTasks = /* @__PURE__ */ new Set();
    this.teardowns = [];
    this.integrations = [];
    this.extraContextProviders = [];
    /** The share of events that is sent: `options.sampleRate` when it is valid, otherwise all. */
    this.sampleRate = 1;
    this.options = options;
    this.hookTimeoutMs = config.hookTimeoutMs || HOOK_TIMEOUT_MS;
    this.nativeWarn = typeof console !== "undefined" && typeof console.warn === "function" ? console.warn.bind(console) : () => void 0;
    this.nativeSetTimeout = globalThis.setTimeout.bind(globalThis);
    if (options.enabled === false) {
      this.enabled = false;
      this.credentials = null;
      return;
    }
    const rawRate = options.sampleRate;
    if (rawRate !== void 0 && rawRate !== null) {
      const rate = typeof rawRate === "string" && rawRate.trim() ? Number(rawRate) : rawRate;
      if (typeof rate === "number" && rate >= 0 && rate <= 1) {
        this.sampleRate = rate;
      } else {
        this.nativeWarn(
          `[monitorio-browser] sampleRate must be a number between 0 and 1, not ${safeString(rawRate)}. Every event is sent.`
        );
      }
    }
    const sdkName = config.sdkName || SDK_NAME;
    this.credentials = resolveCredentials(options, sdkName);
    if (!this.credentials) {
      this.enabled = false;
      this.nativeWarn(
        "[monitorio-browser] Missing or invalid ingestKey/dsn; SDK disabled as a no-op."
      );
      return;
    }
    this.enabled = true;
    const nativeFetch = typeof globalThis.fetch === "function" ? globalThis.fetch.bind(globalThis) : null;
    this.transport = new BrowserTransport({
      envelopeUrl: this.credentials.envelopeUrl,
      sdkName,
      debug: options.debug,
      customTransport: options.transport,
      nativeFetch,
      nativeWarn: this.nativeWarn,
      nativeSetTimeout: this.nativeSetTimeout
    });
    this.integrations.push("EventFilters", "LinkedErrors");
    if (options.dedupe !== false) this.integrations.push("Dedupe");
    if (config.installBrowserHooks !== false && typeof window !== "undefined") {
      const handlerHandle = installHandlers({
        captureException: (err, hint) => this.captureException(err, hint),
        wasCaptured,
        markCaptured,
        onPageHide: () => this.transport?.pageHide(),
        onPageShow: () => this.transport?.pageShow()
      });
      this.teardowns.push(handlerHandle.teardown);
      this.integrations.push("GlobalHandlers", "BrowserApiErrors");
      const crumbHandle = installBreadcrumbs({
        addBreadcrumb: (crumb, hint) => this.addBreadcrumb(crumb, hint),
        captureException: (err, hint) => this.captureException(err, hint),
        captureMessage: (msg, level, hint) => this.captureMessage(msg, level, hint),
        isIngestUrl: (url) => this._isOwnIngestUrl(url),
        inHook: () => this.inHook,
        captureConsoleErrors: Boolean(options.captureConsoleErrors),
        httpClientErrors: Boolean(options.httpClientErrors),
        sendDefaultPii: options.sendDefaultPii === true,
        nativeAddEventListener: handlerHandle.nativeAddEventListener,
        nativeRemoveEventListener: handlerHandle.nativeRemoveEventListener
      });
      this.nativeWarn = crumbHandle.nativeConsoleWarn;
      this.teardowns.push(crumbHandle.teardown);
      this.integrations.push("Breadcrumbs", "BrowserContext");
      if (options.captureConsoleErrors) this.integrations.push("CaptureConsole");
      if (options.httpClientErrors) this.integrations.push("HttpClient");
    }
  }
  addIntegrationName(name) {
    if (!this.integrations.includes(name)) {
      this.integrations.push(name);
    }
  }
  addContextProvider(provider) {
    this.extraContextProviders.push(provider);
  }
  _isOwnIngestUrl(rawUrl) {
    if (!this.credentials || !rawUrl) return false;
    return rawUrl.startsWith(this.credentials.endpointUrl) || rawUrl.startsWith(this.credentials.baseUrl + "/e");
  }
  /** The scope that setters and captures act on: the one of the innermost `withScope` callback. */
  currentScope() {
    return this.scopeStack[this.scopeStack.length - 1] || this.scope;
  }
  withScope(callback) {
    const depth = this.scopeStack.length;
    const forked = this.currentScope().clone();
    this.scopeStack.push(forked);
    try {
      return callback(forked);
    } finally {
      this.scopeStack.length = depth;
    }
  }
  /** Runs a hook of the application. A breadcrumb the hook causes would call the hook again. */
  _callHook(hook) {
    const outer = this.inHook;
    this.inHook = true;
    try {
      return hook();
    } finally {
      this.inHook = outer;
    }
  }
  addBreadcrumb(crumb, hint) {
    if (!this.enabled || this.closed || this.inHook) return;
    const rawMax = typeof this.options.maxBreadcrumbs === "number" ? this.options.maxBreadcrumbs : MAX_BREADCRUMBS;
    const maxBreadcrumbs = Math.min(rawMax, MAX_BREADCRUMBS);
    if (maxBreadcrumbs <= 0) return;
    let finalCrumb = {
      ...crumb,
      timestamp: crumb.timestamp ?? nowSeconds()
    };
    const beforeBreadcrumb = this.options.beforeBreadcrumb;
    if (typeof beforeBreadcrumb === "function") {
      try {
        const given = finalCrumb;
        finalCrumb = this._callHook(() => beforeBreadcrumb(given, hint));
      } catch {
        return;
      }
    }
    if (!finalCrumb) return;
    for (const scope of [this.scope, ...this.scopeStack]) scope.addBreadcrumb(finalCrumb, maxBreadcrumbs);
  }
  lastEventId() {
    return this._lastEventId;
  }
  captureException(error, hint) {
    if (!this.enabled || this.closed || this.isCapturing) return null;
    this.isCapturing = true;
    try {
      const mechanism = hint?.mechanism || { type: "generic", handled: true };
      const event = this._buildBaseEvent(
        hint?.level || hint?.captureContext?.level || "error",
        hint
      );
      const values = buildExceptionValues(error, mechanism, hint?.componentStack);
      const primary = values[values.length - 1];
      const synthetic = hint?.syntheticException;
      if (!primary.stacktrace && synthetic && typeof synthetic.stack === "string") {
        const frames = parseStack(synthetic.stack, { name: synthetic.name, message: synthetic.message });
        if (frames.length > 0) primary.stacktrace = { frames };
      }
      event.exception = { values };
      if (mechanism.type.startsWith("auto.http.client.") && isErrorLike(error) && error.message) {
        event.message = error.message;
      }
      attachDebugMeta(event);
      markCaptured(error);
      const eventId = this._processAndSend(event, { ...hint, originalException: hint?.originalException ?? error });
      if (eventId) markCaptured(error, eventId);
      return eventId;
    } catch (err) {
      if (this.options.debug) this.nativeWarn("[monitorio-browser] captureException failed:", err);
      return null;
    } finally {
      this.isCapturing = false;
    }
  }
  captureMessage(message, levelOrContext, hint) {
    if (!this.enabled || this.closed || this.isCapturing) return null;
    if (message === void 0 || message === null) return null;
    this.isCapturing = true;
    try {
      let level = "info";
      let captureContext = hint?.captureContext;
      if (typeof levelOrContext === "string") {
        level = normalizeLevel(levelOrContext, "info");
      } else if (levelOrContext && typeof levelOrContext === "object") {
        captureContext = levelOrContext;
        if (levelOrContext.level) level = normalizeLevel(levelOrContext.level, "info");
      }
      if (hint?.level) level = normalizeLevel(hint.level, level);
      const event = this._buildBaseEvent(level, { ...hint, captureContext });
      event.message = truncate(safeString(message), MAX_VALUE_LEN);
      return this._processAndSend(event, { ...hint, captureContext });
    } catch (err) {
      if (this.options.debug) this.nativeWarn("[monitorio-browser] captureMessage failed:", err);
      return null;
    } finally {
      this.isCapturing = false;
    }
  }
  _buildBaseEvent(level, hint) {
    const scope = hint?.captureContext ? this.currentScope().clone() : this.currentScope();
    if (hint?.captureContext) {
      scope.applyContext(hint.captureContext);
    }
    const eventId = generateEventId();
    const contexts = {
      ...collectBrowserContexts()
    };
    for (const provider of this.extraContextProviders) {
      try {
        Object.assign(contexts, provider());
      } catch {
      }
    }
    for (const key of Object.keys(scope.contexts)) {
      contexts[key] = { ...contexts[key] || {}, ...scope.contexts[key] };
    }
    if (hint?.contexts) {
      for (const key of Object.keys(hint.contexts)) {
        contexts[key] = { ...contexts[key] || {}, ...hint.contexts[key] };
      }
    }
    const tags = { ...scope.tags, ...hint?.tags || {} };
    const extra = { ...scope.extra, ...hint?.extra || {} };
    const event = {
      event_id: eventId,
      timestamp: nowSeconds(),
      level: normalizeLevel(level, "error"),
      platform: "javascript",
      environment: this.options.environment || "production",
      sdk: {
        name: SDK_NAME,
        version: SDK_VERSION,
        integrations: this.integrations.slice(),
        packages: [{ name: `npm:${SDK_PACKAGE}`, version: SDK_VERSION }]
      }
    };
    if (this.options.release) event.release = this.options.release;
    if (hint?.logger) event.logger = hint.logger;
    const req = hint?.request || collectRequestInfo(this.options.sendDefaultPii === true);
    if (req) event.request = req;
    if (scope.transaction) event.transaction = scope.transaction;
    if (Object.keys(contexts).length > 0) event.contexts = contexts;
    if (scope.user) event.user = { ...scope.user };
    if (Object.keys(tags).length > 0) event.tags = tags;
    if (Object.keys(extra).length > 0) event.extra = extra;
    if (scope.breadcrumbs.length > 0) event.breadcrumbs = scope.breadcrumbs.slice();
    if (scope.fingerprint && scope.fingerprint.length > 0) {
      event.fingerprint = scope.fingerprint.slice();
    }
    return event;
  }
  _processAndSend(event, hint) {
    const sampleRate = this.sampleRate;
    if (sampleRate < 1) {
      if (sampleRate <= 0 || Math.random() >= sampleRate) {
        if (this.options.debug) this.nativeWarn("[monitorio-browser] Event dropped by sampleRate.");
        return null;
      }
    }
    if (shouldFilterEvent(event, this.options)) {
      if (this.options.debug) this.nativeWarn("[monitorio-browser] Event dropped by filters.");
      return null;
    }
    if (this.options.dedupe !== false && isDuplicateEvent(event, this.lastEvent)) {
      if (this.options.debug) this.nativeWarn("[monitorio-browser] Duplicate event dropped.");
      return null;
    }
    const beforeSend = this.options.beforeSend;
    if (typeof beforeSend === "function") {
      let modified;
      try {
        const given = event;
        modified = this._callHook(() => beforeSend(given, hint));
      } catch (err) {
        if (this.options.debug) this.nativeWarn("[monitorio-browser] beforeSend threw:", err);
        return null;
      }
      if (modified && typeof modified.then === "function") {
        this._lastEventId = event.event_id;
        const pending = this._withDeadline(modified).then((resolved) => {
          if (!resolved) return;
          this.lastEvent = resolved;
          const sendPromise2 = this.transport?.send(resolved);
          return sendPromise2 || void 0;
        }).catch((err) => {
          if (this.options.debug) this.nativeWarn("[monitorio-browser] async beforeSend failed:", err);
        }).finally(() => {
          this.pendingTasks.delete(pending);
        });
        this.pendingTasks.add(pending);
        return event.event_id;
      }
      if (!modified) {
        if (this.options.debug) this.nativeWarn("[monitorio-browser] Event dropped by beforeSend.");
        return null;
      }
      event = modified;
    }
    this.lastEvent = event;
    this._lastEventId = event.event_id;
    const sendPromise = this.transport?.send(event);
    if (sendPromise) {
      const tracked = sendPromise.finally(() => {
        this.pendingTasks.delete(tracked);
      });
      this.pendingTasks.add(tracked);
    }
    return event.event_id;
  }
  /**
   * An async `beforeSend` that never settles would keep `flush()` and `close()` waiting for
   * ever. After the deadline its event is dropped.
   */
  _withDeadline(hook) {
    return new Promise((resolve, reject) => {
      const timer = this.nativeSetTimeout(
        () => reject(new Error(`beforeSend did not settle within ${this.hookTimeoutMs} ms; event dropped`)),
        this.hookTimeoutMs
      );
      timer.unref?.();
      const done = () => clearTimeout(timer);
      hook.then(resolve, reject).then(done, done);
    });
  }
  async flush(timeoutMs) {
    if (!this.transport) return true;
    const drain = async () => {
      while (this.pendingTasks.size > 0) {
        await Promise.all(Array.from(this.pendingTasks));
      }
      return this.transport ? this.transport.flush(0) : true;
    };
    const allTasks = drain();
    if (typeof timeoutMs !== "number" || !(timeoutMs > 0)) {
      return allTasks;
    }
    let timer;
    const timeout = new Promise((resolve) => {
      timer = this.nativeSetTimeout(() => resolve(false), timeoutMs);
    });
    try {
      return await Promise.race([allTasks, timeout]);
    } finally {
      if (timer !== void 0) clearTimeout(timer);
    }
  }
  teardown() {
    this.closed = true;
    for (let i = this.teardowns.length - 1; i >= 0; i--) {
      try {
        this.teardowns[i]();
      } catch {
      }
    }
    this.teardowns = [];
    if (getActiveClient() === this) {
      setActiveClient(null);
    }
  }
  async close(timeoutMs) {
    const wasClosed = this.closed;
    this.teardown();
    if (wasClosed) return true;
    return this.flush(timeoutMs);
  }
};

// src/index.ts
function init(options = {}) {
  const prev = getActiveClient();
  if (prev) {
    prev.teardown();
  }
  const client = new MonitorioClient(options);
  setActiveClient(client);
  return client;
}
function captureException(error, hint) {
  return getActiveClient()?.captureException(error, hint) ?? null;
}
function captureMessage(message, levelOrContext, hint) {
  return getActiveClient()?.captureMessage(message, levelOrContext, hint) ?? null;
}
function setUser(user) {
  getActiveClient()?.currentScope().setUser(user);
}
function setTag(key, value) {
  getActiveClient()?.currentScope().setTag(key, value);
}
function setTags(tags) {
  getActiveClient()?.currentScope().setTags(tags);
}
function setContext(name, context) {
  getActiveClient()?.currentScope().setContext(name, context);
}
function setExtra(key, value) {
  getActiveClient()?.currentScope().setExtra(key, value);
}
function setExtras(extras) {
  getActiveClient()?.currentScope().setExtras(extras);
}
function addBreadcrumb(breadcrumb, hint) {
  getActiveClient()?.addBreadcrumb(breadcrumb, hint);
}
function withScope(callback) {
  const client = getActiveClient();
  if (!client) {
    const { Scope: ScopeCtor } = { Scope: class NoopScope {
    } };
    void ScopeCtor;
    return callback({
      user: null,
      tags: {},
      contexts: {},
      extra: {},
      breadcrumbs: [],
      fingerprint: void 0,
      transaction: void 0,
      clone() {
        return this;
      },
      setUser() {
      },
      setTag() {
      },
      setTags() {
      },
      setContext() {
      },
      setExtra() {
      },
      setExtras() {
      },
      setFingerprint() {
      },
      setTransaction() {
      },
      addBreadcrumb() {
      },
      applyContext() {
      }
    });
  }
  return client.withScope(callback);
}
function flush(timeoutMs) {
  const client = getActiveClient();
  return client ? client.flush(timeoutMs) : Promise.resolve(true);
}
function close(timeoutMs) {
  const client = getActiveClient();
  return client ? client.close(timeoutMs) : Promise.resolve(true);
}
function lastEventId() {
  return getActiveClient()?.lastEventId() ?? null;
}
export {
  MonitorioClient,
  Scope,
  getActiveClient as _getActiveClient,
  getCapturedEventId as _getCapturedEventId,
  markCaptured as _markCaptured,
  wasCaptured as _wasCaptured,
  addBreadcrumb,
  captureException,
  captureMessage,
  close,
  flush,
  init,
  lastEventId,
  parseStack,
  setContext,
  setExtra,
  setExtras,
  setTag,
  setTags,
  setUser,
  withScope
};
