/**
 * Venue names as they appear on the Publications page, and the group each belongs to.
 * Add a line here when a new venue shows up under "Other venues" and deserves its own heading.
 * Order inside each tier is the order on the page.
 */
export const TIERS = [
  { id: 1, title: 'Top-tier security conferences' },
  { id: 2, title: 'Internet measurement and networking' },
  { id: 3, title: 'Security and privacy' },
  { id: 4, title: 'Systems, data and machine learning' },
  { id: 5, title: 'Other venues' },
];

export const VENUES = [
  { short: 'IEEE Security & Privacy Magazine', tier: 3, match: /^ieee security (&|and) privacy$/i },
  { short: 'IEEE S&P', tier: 1, match: /symposium on security and privacy|\bS&P\b|\(SP\)/i, not: /euro|workshop/i },
  { short: 'USENIX Security', tier: 1, match: /usenix security/i },
  { short: 'ACM CCS', tier: 1, match: /computer and communications security|\bCCS\b/i, not: /asia|workshop/i },
  { short: 'NDSS', tier: 1, match: /network and distributed system security|\bNDSS\b/i, not: /workshop/i },

  { short: 'IMC', tier: 2, match: /internet measurement conference|\bIMC\b/i },
  { short: 'ACM SIGCOMM', tier: 2, match: /sigcomm/i, not: /review|workshop/i },
  { short: 'CoNEXT', tier: 2, match: /conext|on networking/i },
  { short: 'PAM', tier: 2, match: /passive and active (network )?measurement/i },
  { short: 'TMA', tier: 2, match: /traffic monitoring and analysis|\bTMA\b/i },
  { short: 'SIGMETRICS', tier: 2, match: /sigmetrics|performance evaluation review|measurement and analysis of computing systems/i },
  { short: 'IEEE/ACM ToN', tier: 2, match: /transactions on networking/i },
  { short: 'ACM CCR', tier: 2, match: /computer communication review/i },
  { short: 'The Web Conference', tier: 2, match: /web conference|\bWWW\b|world wide web/i },

  { short: 'IEEE EuroS&P', tier: 3, match: /european symposium on security and privacy|euros&p/i },
  { short: 'PoPETs', tier: 3, match: /privacy enhancing technologies|popets|\bPETS\b/i },
  { short: 'RAID', tier: 3, match: /research in attacks|\bRAID\b/i },
  { short: 'ACSAC', tier: 3, match: /annual computer security applications|\bACSAC\b/i },
  { short: 'ACM AsiaCCS', tier: 3, match: /asia ?ccs|asia conference on computer and communications/i },
  { short: 'ESORICS', tier: 3, match: /esorics|european symposium on research in computer security/i },
  { short: 'DIMVA', tier: 3, match: /dimva|detection of intrusions and malware/i },
  { short: 'eCrime', tier: 3, match: /ecrime|symposium on electronic crime/i },
  { short: 'Computers & Security', tier: 3, match: /computers ?& ?security/i },
  { short: 'IEEE TIFS', tier: 3, match: /transactions on information forensics/i },
  { short: 'IEEE TDSC', tier: 3, match: /transactions on dependable and secure/i },
  { short: 'ACM TOPS', tier: 3, match: /transactions on privacy and security/i },

  { short: 'EuroSys', tier: 4, match: /eurosys|european conference on computer systems/i },
  { short: 'IEEE/IFIP DSN', tier: 4, match: /dependable systems (&|and) networks/i },
  { short: 'IEEE CAMAD', tier: 2, match: /computer aided modeling and design of communication links/i },
  { short: 'IEEE INFOCOM', tier: 2, match: /infocom|conference on computer communications/i },
  { short: 'IFIP Networking', tier: 2, match: /ifip networking/i },
  { short: 'ACNS', tier: 3, match: /applied cryptography and network security/i },
  { short: 'EuroSec', tier: 3, match: /european workshop on system security/i },
  { short: 'USENIX ATC', tier: 4, match: /usenix annual technical/i },
  { short: 'VLDB', tier: 4, match: /vldb|very large data/i },
  { short: 'ICML', tier: 4, match: /international conference on machine learning|\bICML\b/i },
  { short: 'ACM PODC', tier: 4, match: /principles of distributed computing|\bPODC\b/i },
];

/** Preprint servers and repositories: not shown as venues. */
export const NOT_A_VENUE = /^(arxiv|corr|depositonce|zenodo|ssrn|research square|techrxiv)/i;

/** Map a raw venue name to { short, tier }. Unknown venues keep a tidied name in tier 5. */
export function classifyVenue(raw) {
  const name = (raw ?? '').trim();
  if (!name) return { short: '', tier: 5 };
  for (const v of VENUES) {
    if (v.match.test(name) && !(v.not && v.not.test(name))) return { short: v.short, tier: v.tier };
  }
  if (NOT_A_VENUE.test(name)) return { short: '', tier: 5 };
  const tidy = name
    .replace(/^(proceedings of (the )?)/i, '')
    .replace(/^(ieee |acm )?(\d{4}\s+|\d+(st|nd|rd|th)\s+)+/i, '$1')
    .replace(/^(ieee |acm )?(\d{4}\s+|\d+(st|nd|rd|th)\s+)+/i, '$1')
    .replace(/[,:]\s*[^,:]*\b(19|20)\d{2}\b.*$/, '')
    .replace(/\s*\(.*?\)\s*$/, '')
    .trim();
  const cased =
    tidy === tidy.toUpperCase()
      ? tidy.toLowerCase().replace(/\b([a-z])([a-z]*)/g, (w, a, b) =>
          /^(of|on|and|the|for|in)$/.test(w) ? w : (/^(acm|ieee|ifip)$/.test(w) ? w.toUpperCase() : a.toUpperCase() + b))
      : tidy;
  return { short: cased, tier: 5 };
}

/**
 * DBLP streams (the "conf/ccs" part of a DBLP record key) for the venues above.
 * Keys are more reliable than venue names: DBLP abbreviates names ("SP", "USS").
 */
const DBLP_STREAMS = {
  'conf/sp': 'IEEE S&P',
  'conf/uss': 'USENIX Security',
  'conf/ccs': 'ACM CCS',
  'conf/ndss': 'NDSS',
  'conf/imc': 'IMC',
  'conf/sigcomm': 'ACM SIGCOMM',
  'conf/conext': 'CoNEXT',
  'journals/pacmnet': 'CoNEXT',
  'conf/pam': 'PAM',
  'conf/tma': 'TMA',
  'conf/sigmetrics': 'SIGMETRICS',
  'journals/pomacs': 'SIGMETRICS',
  'journals/ton': 'IEEE/ACM ToN',
  'journals/ccr': 'ACM CCR',
  'conf/www': 'The Web Conference',
  'conf/eurosp': 'IEEE EuroS&P',
  'journals/popets': 'PoPETs',
  'conf/raid': 'RAID',
  'conf/acsac': 'ACSAC',
  'conf/asiaccs': 'ACM AsiaCCS',
  'conf/esorics': 'ESORICS',
  'conf/dimva': 'DIMVA',
  'conf/ecrime': 'eCrime',
  'journals/compsec': 'Computers & Security',
  'journals/tifs': 'IEEE TIFS',
  'journals/tdsc': 'IEEE TDSC',
  'journals/tops': 'ACM TOPS',
  'journals/ieeesp': 'IEEE Security & Privacy Magazine',
  'conf/eurosys': 'EuroSys',
  'conf/dsn': 'IEEE/IFIP DSN',
  'conf/camad': 'IEEE CAMAD',
  'conf/infocom': 'IEEE INFOCOM',
  'conf/networking': 'IFIP Networking',
  'conf/acns': 'ACNS',
  'conf/eurosec': 'EuroSec',
  'conf/usenix': 'USENIX ATC',
  'journals/pvldb': 'VLDB',
  'conf/icml': 'ICML',
  'conf/podc': 'ACM PODC',
  'journals/tissec': 'ACM TOPS',
  // Venues that appear only through DBLP: [name on the page, tier].
  'conf/IEEEares': ['ARES', 3],
  'conf/csfw': ['IEEE CSF', 3],
  'conf/codaspy': ['ACM CODASPY', 3],
  'conf/isw': ['ISC', 3],
  'conf/securecomm': ['SecureComm', 3],
  'conf/pst': ['PST', 3],
  'conf/wifs': ['IEEE WIFS', 3],
  'conf/anrw': ['ANRW', 2],
  'conf/cnsm': ['CNSM', 2],
  'conf/noms': ['IEEE/IFIP NOMS', 2],
  'journals/tnsm': ['IEEE TNSM', 2],
  'conf/hotnets': ['ACM HotNets', 2],
  'conf/ancs': ['ANCS', 2],
  'journals/cn': ['Computer Networks', 2],
  'journals/jnsm': ['JNSM', 2],
  'journals/rfc': ['IETF RFC', 2],
  'conf/icdcs': ['IEEE ICDCS', 4],
  'conf/middleware': ['Middleware', 4],
  'conf/iclr': ['ICLR', 4],
  'conf/bigdataconf': ['IEEE BigData', 4],
  'conf/icwsm': ['ICWSM', 4],
  'journals/cacm': ['Communications of the ACM', 5],
  'journals/access': ['IEEE Access', 5],
  'journals/kbs': ['Knowledge-Based Systems', 5],
  'journals/tcs': ['Theoretical Computer Science', 5],
};

/** Venue names that mark a workshop, poster or companion volume, not the main venue. */
const SIDE_EVENT = /@|workshop|poster|demo|abstract|companion|adjunct|student/i;

/**
 * Classify a DBLP record by its key ("https://dblp.org/rec/conf/ccs/...") and DBLP venue name.
 * Unmapped venues keep DBLP's own short name in tier 5.
 */
export function dblpVenue(key, venueName = '') {
  const name = venueName.replace(/\s*\(\d+\)$/, '').trim();
  const stream = key.match(/\/rec\/((?:conf|journals)\/[^/]+)\//)?.[1];
  let entry = stream && DBLP_STREAMS[stream];
  if (stream === 'conf/ccs' && /asia/i.test(name)) entry = 'ACM AsiaCCS';
  // EuroSec is itself a workshop, held with EuroSys ("EuroSec@EuroSys").
  if (!entry || (stream !== 'conf/eurosec' && SIDE_EVENT.test(name))) return name ? { short: name, tier: 5 } : undefined;
  if (Array.isArray(entry)) return { short: entry[0], tier: entry[1] };
  return { short: entry, tier: VENUES.find((x) => x.short === entry)?.tier ?? 5 };
}
