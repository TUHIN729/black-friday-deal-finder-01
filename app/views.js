// DealHound views — HTML for the list and the deal pages. Every value is escaped
// before it goes into the page. Verdict chips carry the signal: LOWEST YET,
// GENUINE STEAL, REAL DEAL, MODEST CUT, CHECK FIRST.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const verdictClass = (v) =>
  ({ 'LOWEST YET': 'v-lowest', 'GENUINE STEAL': 'v-steal', 'REAL DEAL': 'v-real', 'MODEST CUT': 'v-modest', 'CHECK FIRST': 'v-check' })[v] ?? 'v-modest';

export function whenChecked(iso) {
  const d = new Date(iso);
  const dhaka = d.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dhaka' });
  const utc = d.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });
  return `${dhaka} Dhaka (${utc} UTC)`;
}

export function card(d) {
  return `<article class="card">
  <a class="card-link" href="#/deal/${encodeURIComponent(d.id)}">
    <span class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)}</span>
    <h3>${escape(d.title)}</h3>
    <p class="blurb">${escape(d.blurb)}</p>
    <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
    <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
    <p class="save">You save ${usd(saved(d))}</p>
    <p class="checked">Checked ${whenChecked(d.checked)}</p>
  </a>
  <a class="buy" href="${escape(d.url)}" rel="noopener" target="_blank">See it at ${escape(d.store)} ↗</a>
</article>`;
}

export function list(deals, state) {
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const best = deals.reduce((a, b) => (percentOff(b) > percentOff(a) ? b : a), deals[0]);
  const steals = deals.filter((d) => d.verdict === 'GENUINE STEAL' || d.verdict === 'LOWEST YET').length;
  return `<section class="hero">
  <p class="kicker">Black Friday 27 Nov — Cyber Monday 30 Nov 2026</p>
  <h1>Real deals. Checked today. No inflated “was” prices.</h1>
  <p class="lede">DealHound read every price on this page in a deals source that names the store,
  on Saturday 28 November 2026 — and tells you whether each cut is a genuine steal, a real deal,
  or a sale to check twice. Every deal links straight to its store.</p>
  <dl class="stats">
    <div><dt>Deals checked</dt><dd>${deals.length}</dd></div>
    <div><dt>Total savings if you bought one of each</dt><dd>${usd(totalSaved)}</dd></div>
    <div><dt>Steals &amp; lowest-yet</dt><dd>${steals}</dd></div>
    <div><dt>Deepest cut</dt><dd>${percentOff(best)}% · ${escape(best.title)}</dd></div>
  </dl>
</section>
<section class="filters" aria-label="Find a deal">
  <label class="search">Search <input id="q" type="search" placeholder="Try “headphones”, “LEGO”, “TV”…" value="${escape(state.q)}"></label>
  <label>Category
    <select id="f-cat">
      <option value="">All categories</option>
      ${state.categories.map((c) => `<option${c === state.cat ? ' selected' : ''}>${escape(c)}</option>`).join('')}
    </select>
  </label>
  <label>Store
    <select id="f-store">
      <option value="">All stores</option>
      ${state.stores.map((s) => `<option${s === state.store ? ' selected' : ''}>${escape(s)}</option>`).join('')}
    </select>
  </label>
  <label>Discount
    <select id="f-disc">
      <option value="0"${state.disc === 0 ? ' selected' : ''}>Any discount</option>
      <option value="30"${state.disc === 30 ? ' selected' : ''}>30% off or more</option>
      <option value="50"${state.disc === 50 ? ' selected' : ''}>50% off or more</option>
      <option value="60"${state.disc === 60 ? ' selected' : ''}>60% off or more</option>
    </select>
  </label>
  <label>Sort by
    <select id="f-sort">
      <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
      <option value="saving"${state.sort === 'saving' ? ' selected' : ''}>Most dollars saved</option>
      <option value="price-asc"${state.sort === 'price-asc' ? ' selected' : ''}>Price: low to high</option>
      <option value="price-desc"${state.sort === 'price-desc' ? ' selected' : ''}>Price: high to low</option>
    </select>
  </label>
</section>
<p class="count" id="count"></p>
<div class="grid" id="grid"></div>
<section class="method">
  <h2>How DealHound decides if a deal is really a deal</h2>
  <ul>
    <li><span class="verdict v-lowest">LOWEST YET</span> — a source says it is the lowest price of the year so far.</li>
    <li><span class="verdict v-steal">GENUINE STEAL</span> — 50% or more off the usual price.</li>
    <li><span class="verdict v-real">REAL DEAL</span> — 30–49% off. Worth buying if you wanted it anyway.</li>
    <li><span class="verdict v-modest">MODEST CUT</span> — 15–29% off. A real cut, not a bargain.</li>
    <li><span class="verdict v-check">CHECK FIRST</span> — under 15% off, or the “was” price needs a second look. Read the note on the deal page before you buy.</li>
  </ul>
  <p>Every price was read on <strong>28 Nov 2026, 11:05 Dhaka (05:05 UTC)</strong> in a deals source that
  names the store — The Shortcut’s Black Friday hub, Hunt4Freebies’ live list, Benzinga via TradingView,
  or Yahoo Shopping’s roundup. Store product pages block automated reads (Walmart shows a human-check
  page; Best Buy’s search is JavaScript-rendered), so each deal page names the exact source and when
  that source checked the price. Prices move fast over Black Friday weekend — confirm at checkout.</p>
</section>`;
}

export function deal(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <span class="verdict big ${verdictClass(d.verdict)}">${escape(d.verdict)}</span>
  <h1>${escape(d.title)}</h1>
  <p class="blurb big">${escape(d.blurb)}</p>
  <dl class="facts">
    <div><dt>Store</dt><dd>${escape(d.store)}</dd></div>
    <div><dt>Category</dt><dd>${escape(d.category)}</dd></div>
    <div><dt>Sale price</dt><dd class="big-price">${usd(d.price)}</dd></div>
    <div><dt>Usual price</dt><dd><s>${usd(d.was)}</s> — ${percentOff(d)}% off, you save ${usd(saved(d))}</dd></div>
    <div><dt>Price checked</dt><dd>${whenChecked(d.checked)}</dd></div>
    <div><dt>Read in</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  <h2>Is it really a deal?</h2>
  <p class="note">${escape(d.note)}</p>
  <p><a class="buy big" href="${escape(d.url)}" rel="noopener" target="_blank">See it at ${escape(d.store)} ↗</a></p>
  <p class="fine">DealHound links to the store’s own search for this exact product — the store’s live
  listing is the final word on price and stock. This page was built on 28 Nov 2026; prices can change.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
