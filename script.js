
// CHANGE THIS to your Render backend URL
const API_URL = "https://YOUR-RENDER-APP.onrender.com/analyze";

async function runScan() {
  const status = document.getElementById("status");
  const tbody = document.querySelector("#resultsTable tbody");
  tbody.innerHTML = "";
  status.textContent = "Running scan...";

  const tickers = document.getElementById("tickers").value
    .split(",")
    .map(t => t.trim())
    .filter(Boolean);

  const years = Number(document.getElementById("years").value);
  const top_n = Number(document.getElementById("topn").value);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tickers, years, top_n })
    });

    if (!res.ok) throw new Error("Backend error");

    const data = await res.json();
    status.textContent = `Received ${data.length} stocks`;

    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${row.Rank}</td>
        <td>${row.ticker}</td>
        <td>₹${row.latest_price.toFixed(2)}</td>
        <td>${row.composite_score.toFixed(3)}</td>
        <td>${row.momentum_score.toFixed(3)}</td>
        <td>${row.quality_score.toFixed(3)}</td>
        <td>${row.return_252d.toFixed(2)}%</td>
        <td>${row.volatility_annual_%?.toFixed(2) ?? "-"}</td>
        <td>${row.above_200_sma ? "✓" : "✗"}</td>
      `;
      tbody.appendChild(tr);
    });

  } catch (err) {
    status.textContent = "Error: " + err.message;
  }
}
