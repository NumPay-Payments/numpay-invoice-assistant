export function validateInvoice(value) {
  const contact = String(value.contact || "").trim(),
    amount = String(value.amount || ""),
    invoiceId = String(value.invoiceId || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))
    throw Error("A valid billing email is required.");
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(amount) || Number(amount) <= 0)
    throw Error("A positive total with up to two decimals is required.");
  if (!/^[\w-]{1,60}$/.test(invoiceId))
    throw Error("An invoice identifier is required.");
  if (value.currency && !["USDC", "USD"].includes(value.currency))
    throw Error("Only USD/USDC invoice drafts are supported.");
  const due = String(value.due || "");
  if (due) {
    const date = new Date(due + "T00:00:00Z");
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(due) ||
      !Number.isFinite(+date) ||
      date.toISOString().slice(0, 10) !== due
    )
      throw Error("Invalid due date.");
  }
  return {
    invoiceId,
    contact,
    amount,
    currency: "USDC",
    due: due || null,
    description: String(value.description || "").slice(0, 300),
    status: "draft-needs-review",
  };
}
export function extractInvoice(text) {
  if (typeof text !== "string" || text.length > 12000)
    throw Error("Use a text invoice under 12,000 characters.");
  const emails = text.match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g) || [],
    totals = [
      ...text.matchAll(/^\s*Total:\s*\$?(\d+(?:\.\d+)?)\s*(USDC|USD)?\s*$/gim),
    ];
  if (emails.length !== 1 || totals.length !== 1)
    throw Error(
      "Sample parser requires one billing email and one Total: line.",
    );
  return validateInvoice({
    invoiceId: text.match(/^Invoice:\s*([\w-]+)/im)?.[1],
    contact: emails[0],
    amount: totals[0][1],
    currency: totals[0][2] || "USDC",
    due: text.match(/^Due:\s*(\S+)/im)?.[1],
    description: text.match(/^Description:\s*(.+)/im)?.[1],
  });
}
