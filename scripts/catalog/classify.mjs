/**
 * Splits the coarse vendor categories into the sections the marketplace shows.
 * Order matters: SECTIONS is the display order, so network gear comes first and
 * licensing comes last.
 *
 * eRateCat2 marks sections whose equipment normally falls under E-Rate Category 2.
 * It is a hint for the badge, not a guarantee; the USAC Eligible Services List decides.
 */
export const SECTIONS = [
  { id: 'switches', label: 'Switches', eRateCat2: true },
  { id: 'wireless', label: 'Wireless Access Points', eRateCat2: true },
  { id: 'routers-firewalls', label: 'Routers & Firewalls', eRateCat2: true },
  { id: 'racks-cabling-power', label: 'Racks, Cabling & Power', eRateCat2: true },
  { id: 'networking-other', label: 'Other Networking', eRateCat2: false },
  { id: 'surveillance', label: 'Security Cameras', eRateCat2: false },
  { id: 'laptops-chromebooks', label: 'Laptops & Chromebooks', eRateCat2: false },
  { id: 'computers', label: 'Desktops & Workstations', eRateCat2: false },
  { id: 'displays', label: 'Monitors & Displays', eRateCat2: false },
  { id: 'storage', label: 'Storage', eRateCat2: false },
  { id: 'printers', label: 'Printers & Supplies', eRateCat2: false },
  { id: 'accessories', label: 'Accessories & Peripherals', eRateCat2: false },
  { id: 'other', label: 'Other Equipment', eRateCat2: false },
  { id: 'licensing', label: 'Software, Licenses & Services', eRateCat2: false },
];

const STRONG_LICENSE = /licen[sc]e|subscription|software|secure upgrade|service suite|protection service|care ?pack|extended warranty|support (plan|contract|renewal)|\bmaintenance\b|sec(ure)? upg|content filtering|dns (security|filtering)|advanced reporting|threat protection/i;
/** Vendors sell service terms as "... FOR NSA 3600 4YR": a trailing term is a subscription, not hardware. */
const TERM_SUFFIX = /\b\d\s?-?\s?(yr|year)s?\s*$/i;
const SERVICE_VENDOR = /services?\b/i;
const WEAK_LICENSE = /\b\d\s?-?\s?(yr|year)s?\b|\bsupport\b/i;

const SWITCH = /\bswitch(es)?\b|\b\d{1,2}[- ]?(port|pt)s?\b.*\b(poe|gig|gigabit|ge|sfp|10g)\b|\b(poe|gigabit|gig)\b.*\b\d{1,2}[- ]?(port|pt)s?\b/i;
const SWITCH_NOT = /kvm|\bkm\b|\ba b\b|patch panel|keystone|cable|injector|extender|splitter|\b(hdmi|displayport|usb|video|audio|selector|toggle|hub)\b/i;
const WIRELESS = /\b(access point|wireless ap|wap)\b|\bap-?\d{2,3}[a-z]?\b|\bwi-?fi ?(6e?|7)\b|\b802\.11(ax|be)\b/i;
const WIRELESS_NOT = /\b(adapter|dongle|usb|nic|extender|repeater|card|mouse|keyboard|headset|webcam)\b/i;
const ROUTER_FIREWALL = /\b(router|firewall|utm|security appliance|sd-?wan|vpn gateway)\b|\b(tz|nsa|nsv|nssp)\s?-?\d{2,4}\b|\bmx\d{2,3}\b/i;
const RACK_CABLE_POWER = /\b(cat ?[56]e?a?|patch (cable|panel)|ethernet cable|network cable|fiber|sfp\+?|qsfp\+?|transceiver|rack|cabinet|keystone|ups|uninterruptible|pdu)\b/i;
const NETWORK_OTHER = /\b(network (card|adapter)|ethernet (card|adapter)|nic|poe (injector|extender|splitter)|media converter)\b/i;
const PRINT_SUPPLY = /\b(ink|toner|cartridge|printhead|print head|printer|laserjet|scanner|copier|mfp)\b/i;
const NOT_FOR_SALE = /\bnfr\b|not for resale/i;
const DISPLAY = /\b(monitor|projector|signage|interactive (panel|display)|display)\b/i;
const ACCESSORY = /\b(keyboard|mouse|headset|headphones?|earbuds?|ear ?cushions?|webcam|docking|dock|hdmi|dvi|displayport|usb|adapter|adaptor|cable|cord|charger|power supply|case|sleeve|bag|stand|mount|bracket|battery|surge|outlet|transformer|charge station)\b/i;
const CAMERA = /\b(camera|nvr|dvr|surveillance)\b/i;
const LAPTOP = /\b(chromebook|laptop|notebook|ipad|tablet)\b/i;

/** The vendor's SURVEILLANCE bucket also holds laptops, webcams and cabling, so it is sorted by what each item is. */
const COMPUTER_MAKER = /\b(dell|hp|hewlett|acer|lenovo|asus)\b/i;
const CAMERA_PART = /\b(extender|adaptr|adapter|mount|mt|usb|cable|webcam|headset)\b/i;

function surveillanceSection(title, manufacturer) {
  if (COMPUTER_MAKER.test(manufacturer)) return 'laptops-chromebooks';
  return CAMERA_PART.test(title) ? 'accessories' : 'surveillance';
}

const BY_VENDOR_CATEGORY = {
  NETWORKING: 'networking-other',
  'BUSINESS LAPTOPS': 'laptops-chromebooks',
  'BUSINESS COMPUTERS': 'computers',
  'MONITORS & DISPLAYS': 'displays',
  STORAGE: 'storage',
  PRINTERS: 'printers',
  CYBERSECURITY: 'licensing',
  SOFTWARE: 'licensing',
};

function hardwareSection(title) {
  if (SWITCH.test(title) && !SWITCH_NOT.test(title)) return 'switches';
  if (WIRELESS.test(title) && !WIRELESS_NOT.test(title)) return 'wireless';
  if (ROUTER_FIREWALL.test(title)) return 'routers-firewalls';
  if (NETWORK_OTHER.test(title)) return 'networking-other';
  if (RACK_CABLE_POWER.test(title)) return 'racks-cabling-power';
  if (CAMERA.test(title)) return 'surveillance';
  if (LAPTOP.test(title)) return 'laptops-chromebooks';
  if (PRINT_SUPPLY.test(title)) return 'printers';
  if (DISPLAY.test(title)) return 'displays';
  return null;
}

/** Returns a section id, or null for items that must not be listed (not-for-resale units). */
export function classify({ title = '', assignedCategory = '', manufacturer = '' }) {
  const vendorCategory = assignedCategory.trim().toUpperCase();
  if (NOT_FOR_SALE.test(title)) return null;
  if (STRONG_LICENSE.test(title) || TERM_SUFFIX.test(title) || SERVICE_VENDOR.test(manufacturer)) return 'licensing';
  const hardware = hardwareSection(title);
  if (hardware) return hardware;
  if (WEAK_LICENSE.test(title) && vendorCategory !== 'NETWORKING') return 'licensing';
  if (vendorCategory === 'SURVEILLANCE') return surveillanceSection(title, manufacturer);
  if (BY_VENDOR_CATEGORY[vendorCategory]) return BY_VENDOR_CATEGORY[vendorCategory];
  return ACCESSORY.test(title) ? 'accessories' : 'other';
}
