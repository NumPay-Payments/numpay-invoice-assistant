import { start } from "./http.mjs";
import { extractInvoice, validateInvoice } from "./core.mjs";
import { modelJSON } from "./ai.mjs";
start({
  "POST /api/extract": async (body) => {
    if (typeof body.text !== "string" || body.text.length > 12000)
      throw Error("Invalid input");
    const ai = await modelJSON(
      "Extract invoice fields {invoiceId,contact,amount,currency,due,description}. contact must be the billing email; amount is a decimal string. due is YYYY-MM-DD or empty.",
      body.text,
    );
    return {
      invoice: ai ? validateInvoice(ai) : extractInvoice(body.text),
      engine: ai ? "configured-model" : "local-field-parser",
      sent: false,
    };
  },
});
