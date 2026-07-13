/* ── DOM refs ── */
const urlInput    = document.getElementById('urlInput');
const aliasInput  = document.getElementById('aliasInput');
const shortenBtn  = document.getElementById('shortenBtn');
const formError   = document.getElementById('formError');
const resultBox   = document.getElementById('resultBox');
const resultLink  = document.getElementById('resultLink');
const copyBtn     = document.getElementById('copyBtn');
const copyLabel   = document.getElementById('copyLabel');
const linksBody   = document.getElementById('linksBody');
const emptyRow    = document.getElementById('emptyRow');
const statLinks   = document.getElementById('statLinks');
const statClicks  = document.getElementById('statClicks');

/* ── Helpers ── */
function showError(msg) {
  formError.textContent = msg;
  formError.classList.remove('hidden');
}

function clearError() {
  formError.textContent = '';
  formError.classList.add('hidden');
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

function truncate(str, max = 55) {
  return str.length <= max ? str : str.slice(0, max) + '…';
}

function shortUrl(code) {
  return `${location.origin}/${code}`;
}

/* ── Fetch all links and re-render ── */
async function loadLinks() {
  try {
    const res = await fetch('/api/links');
    if (!res.ok) throw new Error('Failed to load links');
    const links = await res.json();
    renderTable(links);
    renderStats(links);
  } catch (err) {
    console.error(err);
  }
}

function renderStats(links) {
  statLinks.textContent  = links.length;
  statClicks.textContent = links.reduce((sum, l) => sum + l.clickCount, 0);
}

function renderTable(links) {
  // Remove all rows except the permanent empty-state row
  Array.from(linksBody.querySelectorAll('tr[data-code]')).forEach(r => r.remove());

  if (links.length === 0) {
    emptyRow.classList.remove('hidden');
    return;
  }

  emptyRow.classList.add('hidden');

  links.forEach(link => {
    const url = shortUrl(link.shortCode);
    const tr  = document.createElement('tr');
    tr.dataset.code = link.shortCode;
    tr.innerHTML = `
      <td class="td-original" title="${escHtml(link.originalUrl)}">${escHtml(truncate(link.originalUrl))}</td>
      <td class="td-short"><a href="/${escHtml(link.shortCode)}" target="_blank" rel="noopener noreferrer">${escHtml(url)}</a></td>
      <td class="td-clicks">${link.clickCount}</td>
      <td class="td-date">${formatDate(link.createdAt)}</td>
      <td class="td-actions">
        <button class="btn btn-delete" data-code="${escHtml(link.shortCode)}">Delete</button>
      </td>
    `;
    linksBody.appendChild(tr);
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── Shorten ── */
shortenBtn.addEventListener('click', async () => {
  clearError();
  resultBox.classList.add('hidden');

  const url   = urlInput.value.trim();
  const alias = aliasInput.value.trim();

  if (!url) { showError('Please enter a URL.'); return; }

  shortenBtn.disabled = true;
  shortenBtn.textContent = 'Shortening…';

  try {
    const body = { url };
    if (alias) body.customAlias = alias;

    const res  = await fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      showError(data.error || 'Something went wrong.');
      return;
    }

    const full = shortUrl(data.shortCode);
    resultLink.href        = full;
    resultLink.textContent = full;
    resultBox.classList.remove('hidden');

    urlInput.value  = '';
    aliasInput.value = '';
    copyLabel.textContent = 'Copy';

    await loadLinks();
  } catch {
    showError('Network error. Please try again.');
  } finally {
    shortenBtn.disabled  = false;
    shortenBtn.textContent = 'Shorten';
  }
});

/* ── Copy to clipboard ── */
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(resultLink.href);
    copyLabel.textContent = 'Copied!';
    setTimeout(() => { copyLabel.textContent = 'Copy'; }, 2000);
  } catch {
    copyLabel.textContent = 'Failed';
  }
});

/* ── Delete (event delegation) ── */
linksBody.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-code]');
  if (!btn || !btn.classList.contains('btn-delete')) return;

  const code = btn.dataset.code;
  btn.disabled = true;
  btn.textContent = '…';

  try {
    const res = await fetch(`/api/links/${encodeURIComponent(code)}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete failed');
    await loadLinks();
  } catch {
    btn.disabled = false;
    btn.textContent = 'Delete';
  }
});

/* ── Allow Enter key in inputs ── */
[urlInput, aliasInput].forEach(el => {
  el.addEventListener('keydown', e => { if (e.key === 'Enter') shortenBtn.click(); });
});

/* ── Initial load ── */
loadLinks();
