import test from "node:test";
import assert from "node:assert/strict";
import { extractInvoice, validateInvoice } from "../core.mjs";
const sample =
  "Invoice: INV-42\nBill to: alex@example.com\nTotal: 245.75 USDC\nDue: 2027-01-15";
test("extracts a reviewable draft", () =>
  assert.equal(extractInvoice(sample).amount, "245.75"));
test("rejects ambiguous totals, missing email and impossible dates", () => {
  assert.throws(() => extractInvoice(sample + "\nTotal: 20 USDC"));
  assert.throws(() => extractInvoice("Invoice: INV-1\nTotal: 20"));
  assert.throws(() =>
    validateInvoice({
      invoiceId: "INV-1",
      contact: "a@example.com",
      amount: "20",
      due: "2027-02-30",
    }),
  );
});
