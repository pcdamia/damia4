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
  { id: 'other', label: 'Other Equipment', eRateCat2: false },
  { id: 'licensing', label: 'Software & Licensing', eRateCat2: false },
];

const STRONG_LICENSE = /licen[sc]e|subscription|software|secure upgrade|service suite|protection service|care ?pack|extended warranty|support (plan|contract|renewal)/i;
const WEAK_LICENSE = /\b\d\s?-?\s?(yr|year)s?\b|\bsupport\b/i;

const SWITCH = /\bswitch(es)?\b/i;
const SWITCH_NOT = /\b(kvm|hdmi|displayport|usb|video|audio|selector|toggle)\b/i;
const WIRELESS = /\b(access point|wireless ap|wap)\b|\bap-?\d{2,3}[a-z]?\b|\bwi-?fi ?(6e?|7)\b|\b802\.11(ax|be)\b/i;
const WIRELESS_NOT = /\b(adapter|dongle|usb|nic|extender|repeater|card|mouse|keyboard|headset|webcam)\b/i;
const ROUTER_FIREWALL = /\b(router|firewall|utm|security appliance|sd-?wan|vpn gateway)\b|\b(tz|nsa|nsv|nssp)\s?-?\d{2,4}\b|\bmx\d{2,3}\b/i;
const RACK_CABLE_POWER = /\b(cat ?[56]e?a?|patch (cable|panel)|ethernet cable|network cable|fiber|sfp\+?|qsfp\+?|transceiver|rack|cabinet|keystone|ups|uninterruptible|pdu)\b/i;
const CAMERA = /\b(camera|nvr|dvr|surveillance)\b/i;
const LAPTOP = /\b(chromebook|laptop|notebook|ipad|tablet)\b/i;

const BY_VENDOR_CATEGORY = {
  NETWORKING: 'networking-other',
  SURVEILLANCE: 'surveillance',
  'BUSINESS LAPTOPS': 'laptops-chromebooks',
  'BUSINESS COMPUTERS': 'computers',
  'MONITORS & DISPLAYS': 'displays',
  STORAGE: 'storage',
  PRINTERS: 'printers',
  CYBERSECURITY: 'licensing',
  SOFTWARE: 'licensing',
};

function hardwareSection(title, vendorCategory) {
  if (SWITCH.test(title) && !SWITCH_NOT.test(title)) return 'switches';
  if (WIRELESS.test(title) && !WIRELESS_NOT.test(title)) return 'wireless';
  if (ROUTER_FIREWALL.test(title)) return 'routers-firewalls';
  if (RACK_CABLE_POWER.test(title) && (vendorCategory === 'NETWORKING' || !vendorCategory)) return 'racks-cabling-power';
  if (CAMERA.test(title)) return 'surveillance';
  if (LAPTOP.test(title)) return 'laptops-chromebooks';
  return null;
}

export function classify({ title = '', assignedCategory = '' }) {
  const vendorCategory = assignedCategory.trim().toUpperCase();
  if (STRONG_LICENSE.test(title)) return 'licensing';
  const hardware = hardwareSection(title, vendorCategory);
  if (hardware) return hardware;
  if (WEAK_LICENSE.test(title) && vendorCategory !== 'NETWORKING') return 'licensing';
  return BY_VENDOR_CATEGORY[vendorCategory] ?? 'other';
}
