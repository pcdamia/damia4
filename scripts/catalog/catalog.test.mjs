import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildCatalog } from './build-catalog.mjs';
import { classify } from './classify.mjs';

const section = (title, assignedCategory = 'NETWORKING') => classify({ title, assignedCategory });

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
  assert.deepEqual(Object.keys(items[0]).sort(), ['description', 'imageUrl', 'manufacturer', 'partNumber', 'sku', 'title', 'upc']);
  assert.equal(items[0].imageUrl, 'x.png');
});
