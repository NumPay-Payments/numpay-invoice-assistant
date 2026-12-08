const $ = (id) => document.getElementById(id);
const status = (text) => {
  $("status").textContent = text;
};
const result = (data) => {
  $("result").textContent = JSON.stringify(data, null, 2);
};
async function post(route, body) {
  const response = await fetch(route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data;
}
async function action(button, fn) {
  button.disabled = true;
  status("Working…");
  try {
    await fn();
  } catch (error) {
    status(error.message);
  } finally {
    button.disabled = false;
  }
}
$("file").onchange = async () => {
  const f = $("file").files[0];
  if (!f) return;
  if (f.size > 12000) {
    status("Choose a text file smaller than 12 KB.");
    return;
  }
  $("invoice").value = await f.text();
};
$("extract").onclick = () =>
  action($("extract"), async () => {
    const d = await post("/api/extract", { text: $("invoice").value });
    result(d);
    $("review").textContent =
      d.invoice.invoiceId +
      " · " +
      d.invoice.amount +
      " USDC · " +
      d.invoice.contact;
    status(
      (d.engine === "configured-model"
        ? "Model extraction"
        : "Local field extraction") +
        ". Review the draft; nothing has been sent.",
    );
  });
