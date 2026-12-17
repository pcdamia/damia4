import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildCatalog } from './build-catalog.mjs';
import { classify } from './classify.mjs';

const section = (title, assignedCategory = 'NETWORKING', manufacturer = '') => classify({ title, assignedCategory, manufacturer });

test('switches, access points and routers are told apart inside NETWORKING', () => {
  assert.equal(section('Aruba 2930F 24G PoE+ 4SFP+ Switch'), 'switches');
  assert.equal(section('Aruba AP-515 Wi-Fi 6 Indoor Access Point'), 'wireless');
  assert.equal(section('Meraki MX68 Cloud Managed Router'), 'routers-firewalls');
  assert.equal(section('SonicWall TZ370 Firewall Appliance', 'CYBERSECURITY'), 'routers-firewalls');
});

test('cabling, optics and power group together and stay out of switches', () => {
  assert.equal(section('Cat6A Patch Cable 10ft'), 'racks-cabling-power');
  assert.equal(section('10GBase-SR SFP+ Transceiver'), 'racks-cabling-power');
  assert.equal(section('APC Smart-UPS 1500VA', 'NETWORKING'), 'racks-cabling-power');
});

test('licences and subscriptions land in licensing even when they name hardware', () => {
  assert.equal(section('SonicWall TZ370 Secure Upgrade Plus 3YR', 'CYBERSECURITY'), 'licensing');
  assert.equal(section('Aruba Central Subscription 5 Year'), 'licensing');
  assert.equal(section('Microsoft 365 Business License', 'SOFTWARE'), 'licensing');
});

test('a multi-year warranty in a hardware title does not demote the hardware', () => {
  assert.equal(section('HPE 1930 24G Switch 3 YR Warranty'), 'switches');
});

test('non-network accessories are not mistaken for network gear', () => {
  assert.equal(section('HDMI KVM Switch 4 Port', 'BUSINESS COMPUTERS'), 'computers');
  assert.equal(section('USB Wi-Fi Adapter', 'BUSINESS COMPUTERS'), 'computers');
  assert.equal(section('Dell Latitude 5440 Laptop', 'BUSINESS LAPTOPS'), 'laptops-chromebooks');
});

test('catalog is ordered network-first with licensing last and drops duplicates', () => {
  const sections = buildCatalog([
    { partNumber: 'L1', title: 'Cloud License 3YR', assignedCategory: 'SOFTWARE' },
    { partNumber: 'S1', title: '24 Port PoE Switch', assignedCategory: 'NETWORKING' },
    { partNumber: 'S1', title: '24 Port PoE Switch', assignedCategory: 'NETWORKING' },
    { partNumber: 'W1', title: 'Wi-Fi 6 Access Point', assignedCategory: 'NETWORKING' },
  ]);
  assert.deepEqual(sections.map((s) => s.id), ['switches', 'wireless', 'licensing']);
  assert.equal(sections[0].items.length, 1);
});

test('wholesale price never reaches the public output', () => {
  const [{ items }] = buildCatalog([
    { product_code: 'S1', title: 'PoE Switch', category: 'NETWORKING', reseller_price: 412.5, price: '399', image_url: 'x.png' },
  ]);
  assert.deepEqual(Object.keys(items[0]).sort(), ['manufacturer', 'partNumber', 'title']);
});

test('manufacturer spellings are merged and shouting names are tidied', () => {
  const sections = buildCatalog([
    { partNumber: 'A', title: 'PoE Switch', manufacturer: 'SonicWall' },
    { partNumber: 'B', title: 'PoE Switch 2', manufacturer: 'SonicWALL' },
    { partNumber: 'C', title: 'PoE Switch 3', manufacturer: 'SONICWALL' },
    { partNumber: 'D', title: 'PoE Switch 4', manufacturer: 'HEWLETT PACKARD' },
  ]);
  const names = sections[0].items.map((i) => i.manufacturer);
  assert.deepEqual(names.sort(), ['Hewlett Packard', 'SonicWall', 'SonicWall', 'SonicWall']);
});

// Titles below are taken from the real catalog export.
test('SonicWall service terms that name a firewall model are licensing, not routers', () => {
  assert.equal(section('CONTENT FILTERING SERVICE PREMIUM BUSINESS EDITION FOR TZ680 5YR', 'CYBERSECURITY'), 'licensing');
  assert.equal(section('CAPTURE ADVANCED THREAT PROTECTION FOR NSA 3800 4YR', 'CYBERSECURITY'), 'licensing');
  assert.equal(section('SONICWALL SAAS 365 DAYS OF ADVANCED REPORTING AND ANALYTICS FOR TZ270/TZ270W 5YR', 'CYBERSECURITY'), 'licensing');
  assert.equal(section('NSA 2800 Appliance Only', 'CYBERSECURITY'), 'routers-firewalls');
});

test('maintenance contracts and onsite services are not switches', () => {
  assert.equal(section('1 YR Maintenance for Networking Cisco Switch C9500-48Y4C-A 51-500'), 'licensing');
  assert.equal(section('24 Port Gig Web PoE Switch', 'NETWORKING', 'TD SYNNEX ONSITE SERVICES'), 'licensing');
  assert.equal(section('JetStream 8-Port L2+ Switch', 'PRINTERS'), 'switches');
});

test('KVM switches stay out of the network switch section', () => {
  assert.equal(section('2 ptDisplayptKVM Switch TAA', 'MONITORS & DISPLAYS'), 'displays');
});

test('rack power and network cards are found even when the vendor says OFFICE EQUIPMENT', () => {
  assert.equal(section('Rack PDU Zero U 15A 120V', 'OFFICE EQUIPMENT'), 'racks-cabling-power');
  assert.equal(section('Smart UPS SRT 1500VA RM 12', 'OFFICE EQUIPMENT'), 'racks-cabling-power');
  assert.equal(section('4 Port 2.5G PCIe Network Card', 'OFFICE EQUIPMENT'), 'networking-other');
  assert.equal(section('HP 730F 300ml Magenta Ink Cartridge', 'OFFICE EQUIPMENT'), 'printers');
  assert.equal(section('1m HDMI to DVI Cable', 'OFFICE EQUIPMENT'), 'accessories');
});

test('port-count switches without the word switch are still switches', () => {
  assert.equal(section('Catalyst 1300 24-port GE, Full PoE, 4x1G SFP'), 'switches');
  assert.equal(section('24 Port Cat6 Patch Panel'), 'racks-cabling-power');
});

test('security upgrades are licensing and not-for-resale units are not listed', () => {
  assert.equal(section('NSA 2800 Sec Upg Only', 'CYBERSECURITY'), 'licensing');
  assert.equal(section('SONICWALL NSA 2800 NOT FOR RESALE WITH 2YR APSS', 'CYBERSECURITY'), null);
  assert.equal(section('SONICWALL TZ370 WIRELESS-AC NFR', 'SOFTWARE'), null);
});

test('printers and surge protectors from the OFFICE EQUIPMENT bucket are sorted out', () => {
  assert.equal(section('HP LaserJet Enterprise M507x Printer', 'OFFICE EQUIPMENT'), 'printers');
  assert.equal(section('6-OUTLET SURGE 3 1FT OUTLET SA', 'OFFICE EQUIPMENT'), 'accessories');
});

test('a PoE injector is not a switch just because it mentions a port', () => {
  assert.equal(section('1-Port Gigabit PoE Injector', 'SOFTWARE'), 'networking-other');
});

test('data switches that are not network switches stay out of Switches', () => {
  assert.equal(section('8PT II KM Switch'), 'networking-other');
  assert.equal(section('CAT6 A B Switch Latching'), 'racks-cabling-power');
});

test('the vendor with the most products in a section is listed first', () => {
  const [{ items }] = buildCatalog([
    { partNumber: '1', title: 'A Switch', manufacturer: 'Zed', assignedCategory: 'NETWORKING' },
    { partNumber: '2', title: 'B Switch', manufacturer: 'Acme', assignedCategory: 'NETWORKING' },
    { partNumber: '3', title: 'C Switch', manufacturer: 'Zed', assignedCategory: 'NETWORKING' },
  ]);
  assert.deepEqual(items.map((i) => i.manufacturer), ['Zed', 'Zed', 'Acme']);
});

test('laptops the vendor filed under SURVEILLANCE are listed as laptops, not cameras', () => {
  const surveillance = (title, manufacturer) => classify({ title, manufacturer, assignedCategory: 'SURVEILLANCE' });
  assert.equal(surveillance('CC11260 11.6" N100 8G 64G CRM', 'Dell Commercial'), 'laptops-chromebooks');
  assert.equal(surveillance('14 Z8G2i14 U5325 16G 512GB', 'HP Business'), 'laptops-chromebooks');
});

test('cabling and mounts in the vendor SURVEILLANCE bucket are accessories, real cameras stay', () => {
  const surveillance = (title, manufacturer) => classify({ title, manufacturer, assignedCategory: 'SURVEILLANCE' });
  assert.equal(surveillance('100m USB Extender for PTZ Cam', 'AVer Information'), 'accessories');
  assert.equal(surveillance('G6 Pro Bullet White', 'Ubiquiti Inc'), 'surveillance');
  assert.equal(surveillance('Mevo Start 3 Pack', 'Logitech Core'), 'surveillance');
});
