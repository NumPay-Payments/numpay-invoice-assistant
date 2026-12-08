# Numpay Invoice Assistant

**Runnable developer demo · v0.1.0 · MIT**

Extract and validate an invoice before turning it into a payment-request draft. Supports pasted text or small .txt uploads.

![Demo screenshot](docs/screenshot.png)

## Run locally

Requires Node.js 22.12+ (Node 24 recommended). No production Numpay account is needed.

```bash
git clone https://github.com/NumPay-Payments/numpay-invoice-assistant.git
cd numpay-invoice-assistant
npm start
```

Open http://localhost:3000. Use `PORT=3001 npm start` to change the port.

## What you can try

- Extract invoice ID, billing email, total, due date and description.
- Reject ambiguous totals and invalid dates.
- Try the included text invoice.
- Use optional model extraction for less structured text.

## Example

```text
Invoice INV-1042 → 245.75 USDC request draft for alex@example.com.
```

## Validation

```bash
npm test
```

## Optional AI mode

Without a model key, the UI uses an explicitly labeled field parser with `Invoice:`, `Total:`, `Due:` and `Description:` lines. For model extraction, copy `.env.example` to `.env`, set `AI_API_KEY` and `AI_MODEL`, and restart. The endpoint must implement HTTPS chat completions. Inputs are sent to the configured provider only in model mode and outputs are validated. Provider billing may apply. No key is exposed to the browser.

PDF parsing, OCR, currency conversion, email delivery and actual payment-request creation are not implemented.

## Scope

This repository is an independent example, not a production Numpay integration or a claim that an experimental feature is live in the Numpay app. No production customer records are included. Review inputs before taking any financial action outside the demo.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). [MIT licensed](LICENSE).
