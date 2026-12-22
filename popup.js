'use strict';

const byId = id => document.getElementById(id);
const quantity = byId('quantity');
let quotes = null;

function render() {
  const count = readSpreadQuantity(quantity.value);
  const totals = spreadTotals(count, quotes?.buy, quotes?.sell);
  const invalid = Boolean(quantity.value.trim()) && count === null;
  quantity.setAttribute('aria-invalid', String(invalid));
  byId('results').hidden = !totals;
  setSpreadText(byId('cost'), totals?.cost ?? '–');
  setSpreadText(byId('spread'), totals?.difference ?? '–');
  setSpreadText(byId('status'), quotes ? '✓ Aktiv' : 'Keine Kurse');
  byId('status').classList.toggle('active', Boolean(quotes));
  setSpreadText(byId('hint'), invalid ? 'Gib eine ganze Stückzahl größer als null ein.'
    : quotes ? 'Kaufpreis ohne Gebühren. Der Spread entspricht der Differenz zum sofortigen Verkauf.'
    : 'Öffne eine Scalable-Wertpapierseite mit sichtbarem Kauf- und Verkaufskurs.');
}

async function refresh() {
  let next = null;
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (tab?.id !== undefined) {
      next = await chrome.tabs.sendMessage(tab.id, {type: 'spread-monitor-quotes'}, {frameId: 0});
    }
  } catch {
    // Auf anderen Seiten gibt es keinen Empfänger.
  }
  if (next?.buy !== quotes?.buy || next?.sell !== quotes?.sell) {
    quotes = next;
    render();
  }
  setTimeout(refresh, 1000);
}

function showLimit(value) {
  const limit = validSpreadLimit(value) ? value : spreadDefaultLimit;
  setSpreadText(byId('limit'), spreadLimitFormat.format(limit) + ' %');
}

byId('version').textContent = 'Version ' + chrome.runtime.getManifest().version;
byId('source').append(spreadProjectLink('Quellcode', spreadProject.githubUrl));
const imprint = spreadProjectLink('Impressum', spreadProject.imprintUrl);
if (imprint.href) byId('imprint').append(' · ', imprint);
byId('privacy').addEventListener('click', () => {
  const info = byId('privacy-info');
  info.hidden = !info.hidden;
  byId('privacy').setAttribute('aria-expanded', String(!info.hidden));
});
showLimit();
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && spreadLimitKey in changes) showLimit(changes[spreadLimitKey].newValue);
});
chrome.storage.local.get(spreadLimitKey).then(result => showLimit(result[spreadLimitKey])).catch(() => {});
quantity.addEventListener('input', render);
render();
refresh();
