export function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

export function shortenAddress(address, start = 6, end = 4) {
  if (!address || address.length <= start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

export function filterTransactions(transactions, query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return transactions;
  return transactions.filter((transaction) =>
    [transaction.hash, transaction.account, transaction.counterparty, transaction.type]
      .some((value) => String(value).toLowerCase().includes(normalized))
  );
}

export function calculateHealth(nodes) {
  if (!nodes.length) return 0;
  const total = nodes.reduce((sum, node) => sum + node.availability, 0);
  return Math.round(total / nodes.length);
}

export function readPreference(storage, key, fallback) {
  try {
    const value = storage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function writePreference(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // The console remains usable when browser storage is unavailable.
  }
}
