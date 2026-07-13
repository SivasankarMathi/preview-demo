// In-memory store for shortened links
const links = new Map();

function getAll() {
  return Array.from(links.values()).sort((a, b) => b.clickCount - a.clickCount);
}

function get(shortCode) {
  return links.get(shortCode) || null;
}

function set(shortCode, entry) {
  links.set(shortCode, entry);
}

function remove(shortCode) {
  return links.delete(shortCode);
}

function has(shortCode) {
  return links.has(shortCode);
}

function clear() {
  links.clear();
}

module.exports = { getAll, get, set, remove, has, clear };
