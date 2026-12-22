export interface StickerItem {
  id: string;
  name: string;
  keywords: string[];
  svg: string;
  isColor?: boolean;
}

/**
 * Built-in vector stickers crafted for clean Cricut cutting & Print-Then-Cut.
 * Load instantaneously with zero network calls or rate limits.
 */
export const BUILTIN_STICKERS: StickerItem[] = [
  {
    id: 'builtin:lotus',
    name: 'Lotus Flower',
    keywords: ['lotus', 'flower', 'kamal', 'floral', 'sticker', 'indian', 'devanagari', 'cute'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">
      <path d="M60 12 C48 28 45 48 60 72 C75 48 72 28 60 12Z" fill="#ec4899"/>
      <path d="M60 72 C42 64 28 48 22 26 C38 30 50 42 60 72Z" fill="#f472b6"/>
      <path d="M60 72 C78 64 92 48 98 26 C82 30 70 42 60 72Z" fill="#f472b6"/>
      <path d="M60 72 C36 74 16 64 8 46 C26 44 44 54 60 72Z" fill="#fbcfe8"/>
      <path d="M60 72 C84 74 104 64 112 46 C94 44 76 54 60 72Z" fill="#fbcfe8"/>
      <path d="M32 76 C48 86 72 86 88 76 C74 72 46 72 32 76Z" fill="#10b981"/>
      <circle cx="60" cy="60" r="6" fill="#fbbf24"/>
    </svg>`,
  },
  {
    id: 'builtin:sparkles',
    name: 'Sparkle Cluster',
    keywords: ['sparkle', 'star', 'shine', 'magic', 'glitter', 'sticker', 'cute'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M44 10 L51 35 L76 42 L51 49 L44 74 L37 49 L12 42 L37 35 Z" fill="#f59e0b"/>
      <path d="M76 54 L80 68 L94 72 L80 76 L76 90 L72 76 L58 72 L72 68 Z" fill="#fbbf24"/>
      <path d="M22 64 L25 73 L34 76 L25 79 L22 88 L19 79 L10 76 L19 73 Z" fill="#fcd34d"/>
    </svg>`,
  },
  {
    id: 'builtin:heart-pop',
    name: 'Pop Heart',
    keywords: ['heart', 'love', 'cute', 'sticker', 'valentine'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M50 86 C20 66 8 48 8 31 C8 18 18 10 30 10 C39 10 46 15 50 23 C54 15 61 10 70 10 C82 10 92 18 92 31 C92 48 80 66 50 86Z" fill="#f43f5e"/>
      <path d="M24 27 C24 21 29 18 34 18" fill="none" stroke="#fda4af" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'builtin:crown',
    name: 'Golden Crown',
    keywords: ['crown', 'king', 'queen', 'royal', 'birthday', 'sticker', 'wedding'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">
      <path d="M12 68 L18 24 L42 46 L60 16 L78 46 L102 24 L108 68 Z" fill="#f59e0b"/>
      <rect x="12" y="68" width="96" height="12" rx="6" fill="#d97706"/>
      <circle cx="18" cy="20" r="6" fill="#fbbf24"/>
      <circle cx="60" cy="12" r="7" fill="#fbbf24"/>
      <circle cx="102" cy="20" r="6" fill="#fbbf24"/>
      <circle cx="60" cy="54" r="6" fill="#ef4444"/>
      <circle cx="36" cy="56" r="4" fill="#3b82f6"/>
      <circle cx="84" cy="56" r="4" fill="#3b82f6"/>
    </svg>`,
  },
  {
    id: 'builtin:daisy',
    name: 'Daisy Flower',
    keywords: ['flower', 'daisy', 'cute', 'floral', 'sticker', 'spring', 'leaf'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="50" cy="22" rx="11" ry="18" fill="#a78bfa"/>
      <ellipse cx="50" cy="78" rx="11" ry="18" fill="#a78bfa"/>
      <ellipse cx="22" cy="50" rx="18" ry="11" fill="#a78bfa"/>
      <ellipse cx="78" cy="50" rx="18" ry="11" fill="#a78bfa"/>
      <ellipse cx="30" cy="30" rx="11" ry="17" transform="rotate(-45 30 30)" fill="#c4b5fd"/>
      <ellipse cx="70" cy="70" rx="11" ry="17" transform="rotate(-45 70 70)" fill="#c4b5fd"/>
      <ellipse cx="70" cy="30" rx="11" ry="17" transform="rotate(45 70 30)" fill="#c4b5fd"/>
      <ellipse cx="30" cy="70" rx="11" ry="17" transform="rotate(45 30 70)" fill="#c4b5fd"/>
      <circle cx="50" cy="50" r="15" fill="#fbbf24"/>
    </svg>`,
  },
  {
    id: 'builtin:badge-star',
    name: 'Starburst Badge',
    keywords: ['badge', 'seal', 'stamp', 'star', 'label', 'sticker', 'sale'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M50 4 L60 15 L75 11 L79 26 L93 32 L89 47 L96 60 L85 71 L86 86 L71 87 L62 98 L50 90 L38 98 L29 87 L14 86 L15 71 L4 60 L11 47 L7 32 L21 26 L25 11 L40 15 Z" fill="#5b5bf0"/>
      <circle cx="50" cy="50" r="28" fill="#818cf8"/>
      <path d="M50 31 L55 43 L68 44 L58 53 L61 66 L50 59 L39 66 L42 53 L32 44 L45 43 Z" fill="#fef08a"/>
    </svg>`,
  },
  {
    id: 'builtin:ribbon-banner',
    name: 'Ribbon Banner',
    keywords: ['banner', 'ribbon', 'label', 'border', 'frame', 'sticker', 'wedding'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 64">
      <polygon points="4,22 30,22 30,54 4,54 16,38" fill="#d97706"/>
      <polygon points="156,22 130,22 130,54 156,54 144,38" fill="#d97706"/>
      <rect x="24" y="10" width="112" height="36" rx="8" fill="#f59e0b"/>
      <rect x="30" y="15" width="100" height="26" rx="5" fill="none" stroke="#fef3c7" stroke-width="2" stroke-dasharray="4 3"/>
    </svg>`,
  },
  {
    id: 'builtin:butterfly',
    name: 'Butterfly',
    keywords: ['butterfly', 'animal', 'nature', 'cute', 'sticker', 'floral'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">
      <path d="M60 48 C44 12 8 10 10 38 C12 56 38 60 60 54Z" fill="#06b6d4"/>
      <path d="M60 48 C76 12 112 10 110 38 C108 56 82 60 60 54Z" fill="#06b6d4"/>
      <path d="M60 54 C36 60 18 76 28 88 C38 96 54 80 60 58Z" fill="#67e8f9"/>
      <path d="M60 54 C84 60 102 76 92 88 C82 96 66 80 60 58Z" fill="#67e8f9"/>
      <rect x="57" y="28" width="6" height="48" rx="3" fill="#1e293b"/>
      <path d="M58 30 C52 18 46 14 42 14" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M62 30 C68 18 74 14 78 14" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'builtin:rainbow',
    name: 'Pastel Rainbow',
    keywords: ['rainbow', 'cute', 'pastel', 'sticker', 'cloud', 'happy'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90">
      <path d="M16 74 A54 54 0 0 1 124 74" fill="none" stroke="#f43f5e" stroke-width="11" stroke-linecap="round"/>
      <path d="M29 74 A41 41 0 0 1 111 74" fill="none" stroke="#fbbf24" stroke-width="11" stroke-linecap="round"/>
      <path d="M42 74 A28 28 0 0 1 98 74" fill="none" stroke="#34d399" stroke-width="11" stroke-linecap="round"/>
      <path d="M55 74 A15 15 0 0 1 85 74" fill="none" stroke="#60a5fa" stroke-width="11" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'builtin:leaf-duo',
    name: 'Leaf Branch',
    keywords: ['leaf', 'plant', 'botanical', 'nature', 'floral', 'sticker', 'green'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M18 84 Q42 54 78 18" fill="none" stroke="#047857" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 60 C24 56 18 40 24 26 C38 30 46 44 40 60Z" fill="#10b981"/>
      <path d="M56 44 C60 28 76 22 88 28 C82 42 70 48 56 44Z" fill="#34d399"/>
      <path d="M48 56 C62 56 76 66 76 78 C62 80 48 70 48 56Z" fill="#059669"/>
      <path d="M74 22 C74 10 84 6 92 8 C90 20 82 26 74 22Z" fill="#6ee7b7"/>
    </svg>`,
  },
  {
    id: 'builtin:sun',
    name: 'Happy Sun',
    keywords: ['sun', 'summer', 'cute', 'nature', 'sticker', 'happy'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <g stroke="#f59e0b" stroke-width="7" stroke-linecap="round">
        <line x1="50" y1="8" x2="50" y2="18"/>
        <line x1="50" y1="82" x2="50" y2="92"/>
        <line x1="8" y1="50" x2="18" y2="50"/>
        <line x1="82" y1="50" x2="92" y2="50"/>
        <line x1="20" y1="20" x2="27" y2="27"/>
        <line x1="73" y1="73" x2="80" y2="80"/>
        <line x1="80" y1="20" x2="73" y2="27"/>
        <line x1="27" y1="73" x2="20" y2="80"/>
      </g>
      <circle cx="50" cy="50" r="24" fill="#fbbf24"/>
    </svg>`,
  },
  {
    id: 'builtin:moon',
    name: 'Crescent Moon',
    keywords: ['moon', 'night', 'star', 'cute', 'sticker', 'celestial'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M64 14 A36 36 0 1 0 86 68 A28 28 0 1 1 64 14Z" fill="#6366f1"/>
      <path d="M72 24 L75 32 L83 35 L75 38 L72 46 L69 38 L61 35 L69 32 Z" fill="#fbbf24"/>
      <circle cx="58" cy="20" r="3.5" fill="#fde047"/>
    </svg>`,
  },
  {
    id: 'builtin:speech',
    name: 'Speech Bubble',
    keywords: ['speech', 'bubble', 'chat', 'label', 'text', 'sticker', 'quote'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 96">
      <path d="M22 10 H98 A16 16 0 0 1 114 26 V56 A16 16 0 0 1 98 72 H46 L22 90 V72 H22 A16 16 0 0 1 6 56 V26 A16 16 0 0 1 22 10Z" fill="#38bdf8"/>
      <circle cx="38" cy="41" r="6" fill="#ffffff"/>
      <circle cx="60" cy="41" r="6" fill="#ffffff"/>
      <circle cx="82" cy="41" r="6" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: 'builtin:coffee',
    name: 'Coffee Cup',
    keywords: ['coffee', 'tea', 'chai', 'cup', 'drink', 'cute', 'sticker'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M36 22 Q32 14 38 8" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M56 22 Q52 14 58 8" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M20 34 H72 V56 A26 26 0 0 1 20 56 Z" fill="#92400e"/>
      <path d="M72 40 H80 A10 10 0 0 1 80 60 H71" fill="none" stroke="#92400e" stroke-width="6"/>
      <rect x="14" y="80" width="64" height="8" rx="4" fill="#d97706"/>
    </svg>`,
  },
  {
    id: 'builtin:paw',
    name: 'Cute Paw',
    keywords: ['paw', 'dog', 'cat', 'pet', 'animal', 'cute', 'sticker'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="26" cy="36" rx="10" ry="13" transform="rotate(-18 26 36)" fill="#475569"/>
      <ellipse cx="44" cy="22" rx="10" ry="13" transform="rotate(-6 44 22)" fill="#475569"/>
      <ellipse cx="64" cy="24" rx="10" ry="13" transform="rotate(8 64 24)" fill="#475569"/>
      <ellipse cx="78" cy="40" rx="10" ry="13" transform="rotate(22 78 40)" fill="#475569"/>
      <path d="M50 44 C32 44 22 60 26 74 C29 84 40 84 50 78 C60 84 71 84 74 74 C78 60 68 44 50 44Z" fill="#475569"/>
    </svg>`,
  },
  {
    id: 'builtin:floral-divider',
    name: 'Wedding Flourish',
    keywords: ['wedding', 'flourish', 'divider', 'border', 'indian', 'sticker', 'floral', 'frame'],
    isColor: false,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 48">
      <path d="M10 24 H68 M112 24 H170" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <path d="M90 8 C96 16 102 20 110 24 C102 28 96 32 90 40 C84 32 78 28 70 24 C78 20 84 16 90 8Z" fill="#1e293b"/>
      <circle cx="58" cy="24" r="4" fill="#1e293b"/>
      <circle cx="122" cy="24" r="4" fill="#1e293b"/>
    </svg>`,
  },
  {
    id: 'builtin:star-gold',
    name: 'Bold Star',
    keywords: ['star', 'gold', 'cute', 'sticker', 'reward', 'shape'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M50 8 L63 36 L94 40 L71 61 L77 92 L50 76 L23 92 L29 61 L6 40 L37 36 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'builtin:love-envelope',
    name: 'Love Letter',
    keywords: ['love', 'letter', 'mail', 'heart', 'wedding', 'cute', 'sticker'],
    isColor: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">
      <rect x="8" y="14" width="104" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
      <path d="M10 18 L60 54 L110 18" fill="none" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/>
      <path d="M60 66 C48 58 44 50 44 44 C44 39 48 36 52 36 C56 36 59 38 60 41 C61 38 64 36 68 36 C72 36 76 39 76 44 C76 50 72 58 60 66Z" fill="#f43f5e"/>
    </svg>`,
  },
];

const ICONIFY_HOSTS = [
  'https://api.iconify.design',
  'https://api.unisvg.com',
  'https://api.simplesvg.com',
];

const searchCache = new Map<string, StickerItem[]>();

async function fetchJsonWithFallback(path: string): Promise<any> {
  let lastError: unknown;
  for (const host of ICONIFY_HOSTS) {
    try {
      const res = await fetch(`${host}${path}`);
      if (res.ok) {
        return await res.json();
      }
      lastError = new Error(`HTTP ${res.status} from ${host}`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('All icon servers unavailable');
}

function buildSvgFromIconifyData(
  body: string,
  width: number,
  height: number,
  left: number,
  top: number
): string {
  const safeBody = body.replace(/currentColor/g, '#1e293b');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}" width="${width}" height="${height}">${safeBody}</svg>`;
}

/**
 * Searches Iconify using BATCH JSON endpoints (3-5 requests total instead of 90!)
 * so Cloudflare never triggers 429 rate-limit / CORS errors.
 */
export async function searchIconifyBatch(
  rawQuery: string,
  limit: number = 36
): Promise<{ items: StickerItem[]; rateLimited: boolean }> {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return { items: [], rateLimited: false };

  const cached = searchCache.get(query);
  if (cached) {
    return { items: cached, rateLimited: false };
  }

  try {
    const searchData = await fetchJsonWithFallback(
      `/search?query=${encodeURIComponent(query)}&limit=${limit}`
    );
    const icons: string[] = searchData?.icons || [];
    if (icons.length === 0) {
      return { items: [], rateLimited: false };
    }

    // Group icons by prefix so each collection takes only ONE batch request
    const byPrefix = new Map<string, string[]>();
    icons.forEach((fullName) => {
      const [prefix, name] = fullName.split(':');
      if (!prefix || !name) return;
      const list = byPrefix.get(prefix) || [];
      list.push(name);
      byPrefix.set(prefix, list);
    });

    const items: StickerItem[] = [];

    // Fetch each prefix batch in parallel (usually 3-6 requests max!)
    await Promise.all(
      Array.from(byPrefix.entries()).map(async ([prefix, names]) => {
        try {
          const data = await fetchJsonWithFallback(
            `/${encodeURIComponent(prefix)}.json?icons=${encodeURIComponent(names.join(','))}`
          );
          const defaultW = data?.width || 24;
          const defaultH = data?.height || 24;
          const defaultLeft = data?.left || 0;
          const defaultTop = data?.top || 0;
          const iconMap = data?.icons || {};
          const aliasMap = data?.aliases || {};

          names.forEach((name) => {
            let iconDef = iconMap[name];
            if (!iconDef && aliasMap[name]?.parent) {
              iconDef = iconMap[aliasMap[name].parent];
            }
            if (!iconDef?.body) return;

            const w = iconDef.width || defaultW;
            const h = iconDef.height || defaultH;
            const l = iconDef.left ?? defaultLeft;
            const t = iconDef.top ?? defaultTop;
            const svg = buildSvgFromIconifyData(iconDef.body, w, h, l, t);
            const isColor = !iconDef.body.includes('currentColor');

            items.push({
              id: `${prefix}:${name}`,
              name: name.replace(/-/g, ' '),
              keywords: [prefix, name],
              svg,
              isColor,
            });
          });
        } catch {
          // Skip a single failed prefix gracefully while keeping other results
        }
      })
    );

    if (items.length > 0) {
      searchCache.set(query, items);
    }
    return { items, rateLimited: items.length === 0 && icons.length > 0 };
  } catch {
    return { items: [], rateLimited: true };
  }
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
