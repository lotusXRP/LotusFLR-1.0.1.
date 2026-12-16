import { calculateHealth, filterTransactions, formatNumber, shortenAddress } from "./lib.js";

const nodes = [
  { name: "Frankfurt-01", region: "EU Central", availability: 99.98, lag: 12 },
  { name: "Singapore-02", region: "AP Southeast", availability: 99.94, lag: 18 },
  { name: "Virginia-01", region: "US East", availability: 99.82, lag: 21 }
];

const transactions = [
  { hash: "A7F2...91C4", account: "rHb9...YJzz", counterparty: "rPT1...LB7", type: "Payment", amount: "12,500 XRP", status: "Validated", time: "14 sec ago" },
  { hash: "4BE8...0A21", account: "rZ8j...Bm2q", counterparty: "rN7n...P3xM", type: "NFT offer", amount: "2,100 XRP", status: "Validated", time: "31 sec ago" },
  { hash: "C91D...77F0", account: "rK9d...V4wN", counterparty: "rMwj...H9sA", type: "Trust set", amount: "—", status: "Validated", time: "48 sec ago" },
  { hash: "68E1...B943", account: "rF4z...R8jK", counterparty: "rXL1...T6mP", type: "DEX order", amount: "840 XRP", status: "Validated", time: "1 min ago" },
  { hash: "D3A0...52C8", account: "rB7m...Q2nZ", counterparty: "rP9w...M5kL", type: "Payment", amount: "6.42 XRP", status: "Validated", time: "2 min ago" }
];

const nodeList = document.querySelector("#nodeList");
const nodeRegistry = document.querySelector("#nodeRegistry");
const transactionRows = document.querySelector("#transactionRows");
const chart = document.querySelector("#activityChart");
const search = document.querySelector("#transactionSearch");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderNodes() {
  const cards = nodes.map((node) => `
    <div class="node-row">
      <span class="node-icon">⌁</span>
      <div><strong>${node.name}</strong><small>${node.region} · ${node.lag} ms</small></div>
      <span class="availability">${node.availability}%</span>
    </div>
  `).join("");
  nodeList.innerHTML = cards;
  nodeRegistry.innerHTML = nodes.map((node) => `
    <article class="registry-card">
      <strong>${node.name}</strong>
      <small>${node.region}</small>
      <div class="metric-label" style="margin-top:24px"><span>Availability</span><b>${node.availability}%</b></div>
      <div class="metric-label" style="margin-top:12px"><span>Ledger latency</span><b>${node.lag} ms</b></div>
    </article>
  `).join("");
  document.querySelector("#networkHealth").textContent = `${calculateHealth(nodes)}%`;
}

function renderTransactions(items = transactions) {
  transactionRows.innerHTML = items.map((item) => `
    <tr>
      <td><span class="hash">${shortenAddress(item.hash, 4, 4)}</span></td>
      <td>${item.type}</td>
      <td><strong>${item.amount}</strong></td>
      <td>${shortenAddress(item.account, 4, 4)}</td>
      <td><span class="status"><i></i>${item.status}</span></td>
      <td>${item.time}</td>
    </tr>
  `).join("");
  if (!items.length) transactionRows.innerHTML = '<tr><td colspan="6">No matching transactions</td></tr>';
}

function renderChart(range = 7) {
  const values = [
    28, 36, 31, 43, 39, 48, 44, 52, 47, 58, 54, 62, 57, 68, 63, 71, 66, 74, 69, 78, 72, 82, 76, 85,
    79, 88, 83, 91, 86, 94
  ];
  const count = Math.min(Number(range), values.length);
  chart.innerHTML = values.slice(-count).map((value) => `
    <span class="chart-bar" style="height:${value}%" title="${formatNumber(value * 520)} transactions"></span>
  `).join("");
}

function activateView(view) {
  document.querySelectorAll(".view").forEach((element) => element.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((element) => element.classList.toggle("active", element.dataset.view === view));
  document.querySelector(`#${view}View`).classList.add("active");
  const titles = {
    overview: ["Network overview", "Good morning, operator."],
    ledger: ["Ledger explorer", "Validated ledgers"],
    nodes: ["Infrastructure", "Global node registry"],
    settings: ["Console settings", "Your preferences"]
  };
  document.querySelector("#sectionEyebrow").textContent = titles[view][0];
  document.querySelector("#pageTitle").textContent = titles[view][1];
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => activateView(button.dataset.view));
});
document.querySelectorAll("[data-view-link]").forEach((button) => {
  button.addEventListener("click", () => activateView(button.dataset.viewLink));
});
search.addEventListener("input", (event) => renderTransactions(filterTransactions(transactions, event.target.value)));
document.querySelector("#chartRange").addEventListener("change", (event) => renderChart(event.target.value));
document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Dark mode enabled" : "Light mode enabled");
});
document.querySelector("#exportButton").addEventListener("click", () => {
  const report = ["LotusFLR Network Report", "", ...transactions.map((item) => `${item.hash} | ${item.type} | ${item.amount} | ${item.status}`)].join("\n");
  const blob = new Blob([report], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "lotusflr-report.txt";
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("Report exported");
});
document.querySelector("#compactToggle").addEventListener("change", (event) => {
  document.querySelector("table").classList.toggle("compact", event.target.checked);
});

let ledgerIndex = 89204811;
window.setInterval(() => {
  ledgerIndex += 1;
  const formatted = ledgerIndex.toLocaleString("en-US");
  document.querySelector("#ledgerIndex").textContent = formatted;
  document.querySelector("#ledgerDetailIndex").textContent = formatted;
}, 4000);

renderNodes();
renderTransactions();
renderChart();
