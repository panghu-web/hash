export const APP_NAME = import.meta.env.VITE_APP_NAME || "hash";
export const TENANT_ID = import.meta.env.VITE_TENANT_ID || APP_NAME;

export const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

export const STATIC_URL =
  import.meta.env.VITE_STATIC_URL || "//static.cdnlyweb.com/static/";

export const CDN_URL = import.meta.env.VITE_CDN_URL || "//static.cdnlyweb.com";

export const API = import.meta.env.VITE_API_URL || "";

const _WS = import.meta.env.VITE_WS_URL || "";
export const WS = _WS || `wss://${window.location.host}/ws/`;

// 轮询间隔时间
export const POLL_INTERVAL = 300;
// 最大轮询次数
export const MAX_POLL_TIMES = 20;

export const SENTRY_DSN =
  "https://2f32766bab3b43f9aec06319d0982f36@sentry.io/1505753";

export const NAME_PREFIX = "hash";

// 平台ID
export const PLATFORM_IDS: Record<string, number> = {};
const HJ_PLAT_ID_NAME_PREFIXS: Record<number, string> = {};

export const PLATFORM_ID = PLATFORM_IDS[APP_NAME] || 0;
export const HJ_PLAT_ID_NAME_PREFIX =
  HJ_PLAT_ID_NAME_PREFIXS[PLATFORM_ID] || "";

export const API_GAME_LAUNCH = "/game/l";
export const API_WALLETS = "/game/wallets";

export const API_GAME_TRANSFER = {
  balance: "/game/balance",
  p2p: "/game/transfer/p2p",
  in: "/game/transfer/in",
  "in-all": "/game/transfer/in-all",
  out: "/game/transfer/out",
};
