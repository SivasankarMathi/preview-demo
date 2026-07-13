/* global document, fetch, window, navigator */

const urlInput    = document.getElementById('urlInput');
const aliasInput  = document.getElementById('aliasInput');
const shortenBtn  = document.getElementById('shortenBtn');
const errorMsg    = document.getElementById('errorMsg');
const result      = document.getElementById('result');
const shortLink   = document.getElementById('shortLink');
const copyBtn     = document.getElementById('copyBtn');
const copiedMsg   = document.getElementById('copiedMsg');
const totalLinks  = document.getElementById('totalLinks');
const totalClicks = document.getElementById('totalClicks');
const linksBody   = document.getElementById('linksBody');
const emptyRow    = document.getElementById('emptyRow');

function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.classList.remove('hidden');
}
function clearError() {
  errorMsg.textContent = '';
  errorMsg.classList.add('hidden');
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function truncate(str, n = 55) {
  return str.length > n ? str.slice(0, n) + '…' : str;
}

function buildShortUrl(code) {
  return `${window.location.origin}/${code}`;
}

async function loadLinks() {
  const res = await fetch('/api/links');
  if (!res.ok) return;
  const data = await res.json();

  // Stats
  const clicks = data.reduce((s, l) => s + l.clickCount, 0);
  totalLinks.textContent  = data.length;
  totalClicks.textContent = clicks;

  // Table
  // Remove all rows except the empty-state sentinel
  Array.from(linksBody.querySelectorAll('tr:not(#emptyRow)')).forEach(r => r.remove());

  if (data.length === 0) {
    emptyRow.classList.remove('hidden');
    return;
  }
  emptyRow.classList.add('hidden');

  data.forEach(link => {
    const shortUrl = buildShortUrl(link.shortCode);
    const tr = document.createElement('tr');
    tr.dataset.code = link.shortCode;
    tr.innerHTML = `
      <td class="col-original" title="${link.originalUrl}">${truncate(link.originalUrl)}</td>
      <td class="col-short"><a href="${shortUrl}" target="_blank" rel="noopener noreferrer">${shortUrl}</a></td>
      <td class="col-clicks">${link.clickCount}</td>
      <td class="col-date">${formatDate(link.createdAt)}</td>
      <td class="col-action">
        <button class="btn btn-delete" data-code="${link.shortCode}">Delete</button>
      </td>
    `;
    linksBody.appendChild(tr);
  });
}

shortenBtn.addEventListener('click', async () => {
  clearError();
  result.classList.add('hidden');
  copiedMsg.classList.add('hidden');

  const url   = urlInput.value.trim();
  const alias = aliasInput.value.trim();

  if (!url) { showError('Please enter a URL.'); return; }

  const body = { url };
  if (alias) body.customAlias = alias;

  shortenBtn.disabled = true;
  shortenBtn.textContent = 'Shortening…';

  try {
    const res = await fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) {
      showError(data.error || 'Something went wrong.');
      return;
    }

    const sUrl = buildShortUrl(data.shortCode);
    shortLink.href        = sUrl;
    shortLink.textContent = sUrl;
    result.classList.remove('hidden');

    urlInput.value  = '';
    aliasInput.value = '';
    await loadLinks();
  } catch {
    showError('Network error. Please try again.');
  } finally {
    shortenBtn.disabled = false;
    shortenBtn.textContent = 'Shorten';
  }
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(shortLink.href).then(() => {
    copiedMsg.classList.remove('hidden');
    setTimeout(() => copiedMsg.classList.add('hidden'), 2000);
  });
});

// Allow Enter key in inputs
[urlInput, aliasInput].forEach(el => {
  el.addEventListener('keydown', e => { if (e.key === 'Enter') shortenBtn.click(); });
});

// Delete via event delegation
linksBody.addEventListener('click', async (e) => {
  const btn = e.target.closest('.btn-delete');
  if (!btn) return;
  const code = btn.dataset.code;
  btn.disabled = true;
  btn.textContent = '…';
  try {
    const res = await fetch(`/api/links/${code}`, { method: 'DELETE' });
    if (res.ok || res.status === 404) {
      await loadLinks();
    }
  } catch {
    btn.disabled = false;
    btn.textContent = 'Delete';
  }
});

// Initial load
loadLinks();
