const spreadProject = {
  coffeeUrl: 'https://ko-fi.com/fratzi',
  githubUrl: 'https://github.com/fratzi/spread-display-scalable',
  imprintUrl: ''
};

function spreadProjectLink(label, address) {
  let url;
  try {
    url = new URL(address);
  } catch {
    // Bis zur Konfiguration bleibt der Eintrag als Text sichtbar.
  }
  const enabled = url?.protocol === 'https:';
  const node = document.createElement(enabled ? 'a' : 'span');
  node.textContent = label;
  node.className = enabled ? 'sd-project-link' : 'sd-project-placeholder';
  if (enabled) {
    node.href = url.href;
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
  } else {
    node.title = 'Link noch nicht hinterlegt';
  }
  return node;
}

const spreadLimitKey = 'spreadWarningPercent';
const spreadDefaultLimit = 0.5;
const spreadLimitFormat = new Intl.NumberFormat('de-DE', {useGrouping: false, maximumSignificantDigits: 21});
const spreadMoney = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'});

function validSpreadLimit(value) {
  return Number.isFinite(value) && value >= 0 && value <= 200;
}

function readSpreadQuantity(value) {
  const text = value.trim();
  const count = Number(text);
  return /^\d+$/.test(text) && Number.isSafeInteger(count) && count > 0 ? count : null;
}

function spreadTotals(count, buy, sell) {
  if (count === null || !Number.isFinite(buy) || !Number.isFinite(sell) || sell <= 0 || buy < sell) return null;
  const cost = count * buy;
  const difference = count * (buy - sell);
  if (!Number.isFinite(cost) || !Number.isFinite(difference)) return null;
  // Remove floating-point noise before rounding totals to cents.
  return {
    cost: spreadMoney.format(Number(cost.toPrecision(15))),
    difference: spreadMoney.format(Number(difference.toPrecision(15)))
  };
}

function setSpreadText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}
