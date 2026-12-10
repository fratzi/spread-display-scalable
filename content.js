(() => {
  'use strict';

  const tradeRowSelector = '[class*="-buySellButtons"]';
  const buttonSelector = 'button, [role="button"], a';
  const quotePattern = /^(Kaufen|Verkaufen)\s*(\d+(?:\.\d{3})*(?:,\d+)?)(?:\s*(?:EUR|€))?$/i;
  const euro = new Intl.NumberFormat('de-DE', {minimumFractionDigits: 2, maximumFractionDigits: 6});
  const percent = new Intl.NumberFormat('de-DE', {minimumFractionDigits: 1, maximumFractionDigits: 1});
  let limit = spreadDefaultLimit;
  let view;
  let pending = false;
  let quotesDirty = true;
  let quotePath;
  let tradePair;

  function visible(element) {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility === 'visible';
  }

  function readPair(container) {
    let buy;
    let sell;
    for (const button of container.querySelectorAll(buttonSelector)) {
      if (view?.panel.contains(button) || !/kaufen/i.test(button.textContent)) continue;
      const labels = button.querySelectorAll('span[class*="_label_"]');
      const subtitles = button.querySelectorAll('span[class*="_subtitle_"]');
      let text;
      if (labels.length || subtitles.length) {
        if (labels.length !== 1 || subtitles.length !== 1 || !visible(labels[0]) || !visible(subtitles[0])) continue;
        text = labels[0].innerText.trim() + ' ' + subtitles[0].innerText.trim();
      } else {
        text = button.innerText.trim();
      }
      const match = text.match(quotePattern);
      if (!match || !visible(button)) continue;
      const value = Number(match[2].replace(/\./g, '').replace(',', '.'));
      if (!Number.isFinite(value)) return null;
      const quote = {button, value};
      if (match[1].toLowerCase() === 'kaufen') {
        if (buy) return null;
        buy = quote;
      } else {
        if (sell) return null;
        sell = quote;
      }
    }
    return buy && sell ? {buy, sell} : null;
  }

  function findTradeRow() {
    const rows = [...document.querySelectorAll(tradeRowSelector)].filter(visible);
    if (rows.length === 1) {
      const pair = readPair(rows[0]);
      return pair && {row: rows[0], ...pair};
    }
    if (rows.length > 1) return null;

    // Older layouts have no marked trade row. Require one pair in a compact shared row.
    const pair = readPair(document);
    if (!pair) return null;
    const {buy, sell} = pair;
    if (Math.abs(buy.button.getBoundingClientRect().top - sell.button.getBoundingClientRect().top) > 24) return null;
    let row = buy.button.parentElement;
    for (let depth = 0; row && depth < 5; depth++, row = row.parentElement) {
      if (!row.contains(sell.button)) continue;
      if (row === document.body || row.querySelectorAll(buttonSelector).length > 8 || row.getBoundingClientRect().height > 180) return null;
      return {row, ...pair};
    }
    return null;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function createPanel() {
    const panel = document.createElement('div');
    panel.id = 'sc-spread-monitor';
    const header = element('div', 'sd-header');
    const labelGroup = element('span', 'sd-caption', 'Spread');
    labelGroup.append(element('span', 'sd-warning', ' – Warnschwelle überschritten'));
    const quote = element('span', 'sd-quote');
    const amount = element('span', 'sd-amount');
    const percentage = element('span', 'sd-percent');
    quote.append(amount, ' · ', percentage);
    const help = element('button', 'sd-help', '?');
    help.type = 'button';
    help.setAttribute('aria-label', 'Spread erklären und Warnschwelle einstellen');
    help.title = 'Spread und Warnschwelle';
    help.setAttribute('aria-controls', 'sd-spread-settings');
    help.setAttribute('aria-expanded', 'false');
    const settings = element('div', 'sd-settings');
    settings.hidden = true;
    settings.id = 'sd-spread-settings';
    const explanation = element('p', 'sd-explanation',
      'Der Spread ist die Differenz zwischen Kauf- und Verkaufskurs. Die Prozentangabe bezieht sich auf den Mittelwert beider Kurse.');
    const label = element('label', 'sd-label', 'Warnschwelle');
    label.htmlFor = 'sd-spread-threshold';
    const controls = element('div', 'sd-controls');
    const field = element('div', 'sd-field');
    const input = element('input', 'sd-threshold');
    input.id = label.htmlFor;
    input.type = 'text';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    input.setAttribute('aria-describedby', 'sd-spread-unit sd-spread-note sd-spread-feedback');
    const unit = element('span', 'sd-unit', '%');
    unit.id = 'sd-spread-unit';
    field.append(input, unit);
    const save = element('button', 'sd-save', 'Speichern');
    save.type = 'button';
    const feedback = element('div', 'sd-feedback');
    feedback.id = 'sd-spread-feedback';
    feedback.setAttribute('role', 'status');
    const note = element('small', 'sd-note', 'Für die Warnung zählt der ungerundete Wert.');
    note.id = 'sd-spread-note';
    controls.append(field, save);
    const links = element('div', 'sd-project-links');
    const support = spreadProjectLink('☕ Buy me a coffee', spreadProject.coffeeUrl);
    support.classList.add('sd-support');
    links.append(spreadProjectLink('GitHub', spreadProject.githubUrl), support);
    const calculator = element('div', 'sd-calculator');
    const count = element('input', 'sd-count');
    count.type = 'text';
    count.inputMode = 'numeric';
    count.placeholder = 'Stück';
    count.autocomplete = 'off';
    count.setAttribute('aria-label', 'Stückzahl für den Spread-Rechner');
    count.setAttribute('aria-describedby', 'sd-count-error');
    header.append(labelGroup, count, quote, help);
    const countError = element('p', 'sd-count-error', 'Gib eine ganze Stückzahl größer als null ein.');
    countError.id = 'sd-count-error';
    countError.hidden = true;
    const total = element('output', 'sd-total');
    total.title = 'Gesamter Spread in Euro und Spread in Prozent vom Mittelkurs';
    const purchase = element('small', 'sd-purchase');
    calculator.hidden = true;
    calculator.append(total, purchase);
    count.addEventListener('input', renderCalculator);
    settings.append(explanation, label, controls, note, feedback, links);
    panel.append(header, countError, calculator, settings);

    function toggle(open) {
      settings.hidden = !open;
      help.setAttribute('aria-expanded', String(open));
      input.value = spreadLimitFormat.format(limit);
      input.removeAttribute('aria-invalid');
      feedback.textContent = '';
    }
    async function persist() {
      const raw = input.value.trim().replace(',', '.');
      const value = Number(raw);
      if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw) || !validSpreadLimit(value)) {
        input.setAttribute('aria-invalid', 'true');
        feedback.textContent = 'Gib eine Zahl von 0 bis 200 ein, zum Beispiel 0,5.';
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      save.disabled = true;
      try {
        await chrome.storage.local.set({[spreadLimitKey]: value});
        limit = value;
        renderWarning();
        input.value = spreadLimitFormat.format(value);
        feedback.textContent = 'In diesem Browser gespeichert.';
      } catch {
        feedback.textContent = 'Speichern fehlgeschlagen. Lade die Seite neu und versuche es erneut.';
      } finally {
        save.disabled = false;
      }
    }

    help.addEventListener('click', () => toggle(settings.hidden));
    save.addEventListener('click', persist);
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !settings.hidden) {
        event.preventDefault();
        event.stopPropagation();
        toggle(false);
        help.focus();
      } else if (event.key === 'Enter' && (event.target === input || event.target === count)) {
        event.preventDefault();
        event.stopPropagation();
        if (event.target === input && !save.disabled) persist();
      }
    });
    return {panel, amount, percentage, input, calculator, total, purchase, count, countError};
  }

  function currentPair() {
    const path = location.pathname;
    if (quotesDirty || quotePath !== path) {
      quotesDirty = false;
      quotePath = path;
      const pair = /^\/broker\/security(?:\/|$)/.test(path) && findTradeRow();
      tradePair = pair && pair.sell.value > 0 && pair.buy.value >= pair.sell.value ? pair : null;
    }
    return tradePair;
  }

  chrome.runtime.onMessage.addListener((message, _sender, respond) => {
    if (message?.type !== 'spread-monitor-quotes') return;
    const pair = currentPair();
    respond(pair ? {buy: pair.buy.value, sell: pair.sell.value} : null);
  });

  function renderCalculator() {
    const count = readSpreadQuantity(view.count.value);
    const totals = spreadTotals(count, view.buy, view.sell);
    const hidden = !totals;
    if (view.calculator.hidden !== hidden) view.calculator.hidden = hidden;
    const invalid = Boolean(view.count.value.trim()) && hidden;
    if (view.countError.hidden === invalid) view.countError.hidden = !invalid;
    if (view.count.getAttribute('aria-invalid') !== String(invalid)) view.count.setAttribute('aria-invalid', String(invalid));
    if (hidden) return;
    setSpreadText(view.total, 'Spread gesamt: ' + totals.difference + ' – ' + view.percentage.textContent);
    setSpreadText(view.purchase, 'Kaufpreis gesamt: ' + totals.cost);
  }

  function renderWarning() {
    if (!view) return;
    const tolerance = Math.max(100, view.percentValue, limit) * Number.EPSILON * 4;
    const state = view.percentValue - limit > tolerance ? 'warning' : 'normal';
    if (view.panel.dataset.state !== state) view.panel.dataset.state = state;
  }

  function update() {
    const pair = currentPair();
    if (!pair) {
      view?.panel.remove();
      view = undefined;
      return;
    }
    const buy = pair.buy.value;
    const sell = pair.sell.value;
    view ??= createPanel();
    if (view.buy !== buy || view.sell !== sell) {
      view.buy = buy;
      view.sell = sell;
      const spread = buy - sell;
      view.percentValue = spread / (sell + spread / 2) * 100;
      const amount = spread > 0 && spread < 0.000001 ? '< 0,000001' : euro.format(spread);
      setSpreadText(view.amount, amount + ' €');
      setSpreadText(view.percentage, percent.format(view.percentValue) + ' %');
      renderWarning();
      renderCalculator();
    }
    if (pair.row.nextElementSibling !== view.panel) pair.row.after(view.panel);
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; update(); });
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !(spreadLimitKey in changes)) return;
    applyLimit(changes[spreadLimitKey].newValue);
  });
  function applyLimit(value) {
    limit = validSpreadLimit(value) ? value : spreadDefaultLimit;
    if (view && document.activeElement !== view.input) view.input.value = spreadLimitFormat.format(limit);
    renderWarning();
  }
  chrome.storage.local.get(spreadLimitKey).then(result => applyLimit(result[spreadLimitKey])).catch(() => {});

  function invalidateQuotes() {
    quotesDirty = true;
    schedule();
  }

  new MutationObserver(records => {
    if (records.some(({target}) => {
      if (view?.panel.contains(target)) return false;
      // Chart redraws within SVG do not update HTML quote buttons.
      const node = target.nodeType === Node.ELEMENT_NODE ? target : target.parentElement;
      return node?.namespaceURI !== 'http://www.w3.org/2000/svg' || Boolean(node.closest(tradeRowSelector));
    })) invalidateQuotes();
  }).observe(document.body, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'role']
  });
  window.addEventListener('resize', invalidateQuotes);
  window.addEventListener('pageshow', invalidateQuotes);
  window.addEventListener('popstate', invalidateQuotes);
  window.navigation?.addEventListener('currententrychange', invalidateQuotes);
  schedule();
})();
