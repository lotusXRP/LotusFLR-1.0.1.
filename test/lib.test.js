import test from "node:test";
import assert from "node:assert/strict";
import { calculateHealth, filterTransactions, formatNumber, shortenAddress } from "../src/lib.js";

test("formatNumber uses a readable numeric format", () => {
  assert.equal(formatNumber(12500), "12,500");
});

test("shortenAddress preserves short values", () => {
  assert.equal(shortenAddress("rHb9", 4, 4), "rHb9");
  assert.equal(shortenAddress("rHb9XZpT8MZxQz4uFJ9wM2e", 4, 4), "rHb9...wM2e");
});

test("filterTransactions searches all meaningful fields", () => {
  const transactions = [
    { hash: "ABC123", account: "rAlice", counterparty: "rBob", type: "Payment" },
    { hash: "XYZ789", account: "rCarol", counterparty: "rDan", type: "NFT offer" }
  ];
  assert.deepEqual(filterTransactions(transactions, "alice"), [transactions[0]]);
  assert.deepEqual(filterTransactions(transactions, "NFT"), [transactions[1]]);
  assert.equal(filterTransactions(transactions, "  ").length, 2);
});

test("calculateHealth averages node availability", () => {
  assert.equal(calculateHealth([{ availability: 100 }, { availability: 98 }, { availability: 99 }]), 99);
  assert.equal(calculateHealth([]), 0);
});
