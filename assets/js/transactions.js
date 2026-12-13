document.addEventListener("DOMContentLoaded", async () => {
  const body = document.getElementById("transactionsBody");
  if (!body) return;
  let records = [];
  const search = document.getElementById("searchInput");
  const type = document.getElementById("typeFilter");
  const category = document.getElementById("categoryFilter");
  const empty = document.getElementById("emptyState");
  const count = document.getElementById("transactionCount");
  const modal = document.getElementById("transactionModal");
  const form = document.getElementById("transactionForm");

  function render() {
    const q = search.value.toLowerCase();
    const filtered = records.filter(t =>
      (t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) &&
      (type.value === "all" || t.type === type.value) &&
      (category.value === "all" || t.category === category.value)
    );
    body.innerHTML = filtered.map(t => `<tr>
      <td><div class="transaction-name"><span class="transaction-icon">${t.type === "income" ? "↗" : "•"}</span>${escapeHtml(t.name)}</div></td>
      <td>${escapeHtml(t.category)}</td><td>${formatDate(t.date)}</td><td>${escapeHtml(t.payment)}</td>
      <td><span class="trend ${t.type === "income" ? "positive" : "negative"}">${t.type}</span></td>
      <td class="${t.type === "income" ? "amount-positive" : "amount-negative"}">${t.type === "income" ? "+" : "−"}${formatRupees(t.amount)}</td>
    </tr>`).join("");
    empty.hidden = filtered.length > 0;
    count.textContent = records.length;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
  }

  async function getCsrf() {
    const response = await fetch("api/csrf.php", {credentials:"same-origin"});
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Could not get security token.");
    return data.csrf_token;
  }

  async function loadTransactions() {
    const response = await fetch("api/transactions/list.php", {credentials:"same-origin"});
    const data = await response.json();
    if (response.status === 401) { window.location.href = "login.html"; return; }
    if (!response.ok) throw new Error(data.message || "Could not load transactions.");
    records = data.transactions || [];
    render();
  }

  [search, type, category].forEach(el => el.addEventListener("input", render));

  document.getElementById("addTransactionBtn").addEventListener("click", () => {
    modal.hidden = false;
    form.elements.date.value = new Date().toISOString().slice(0, 10);
  });
  document.getElementById("closeModal").addEventListener("click", () => modal.hidden = true);
  modal.addEventListener("click", event => { if (event.target === modal) modal.hidden = true; });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    const payload = {
      description: form.elements.description.value,
      amount: Number(form.elements.amount.value),
      type: form.elements.type.value,
      category: form.elements.category.value,
      date: form.elements.date.value,
      payment: form.elements.payment.value
    };
    try {
      const csrf = await getCsrf();
      const response = await fetch("api/transactions/create.php", {
        method:"POST", credentials:"same-origin",
        headers:{"Content-Type":"application/json","X-CSRF-Token":csrf},
        body:JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.status === 401) { window.location.href = "login.html"; return; }
      if (!response.ok) throw new Error(data.message || "Could not save transaction.");
      form.reset();
      modal.hidden = true;
      await loadTransactions();
      alert("Transaction saved successfully.");
    } catch (error) {
      alert(error.message);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const rows = [["Description","Category","Date","Payment","Type","Amount"], ...records.map(t => [t.name,t.category,t.date,t.payment,t.type,t.amount])];
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], {type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "autoledger-transactions.csv"; link.click();
    URL.revokeObjectURL(url);
  });

  try { await loadTransactions(); }
  catch (error) { alert(error.message + "\nCheck that Apache, the database service and database setup are ready."); }
});
