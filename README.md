# Loan EMI Calculator

A responsive React + Vite loan EMI calculator. Enter a principal amount, annual interest rate, and tenure to see the estimated monthly EMI, total interest, and total repayment.

## Features

- Calculates EMI using the standard reducing-balance formula.
- Shows principal, total interest, and total payment.
- Validates amount, interest rate (0–100%), and tenure (1–40 whole years).
- Handles a 0% interest rate.
- Responsive layout and accessible field labels/error messages.
- Reset button restores example values.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Formula

For principal `P`, monthly interest rate `r` (annual rate / 12 / 100), and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When the interest rate is 0%, EMI is `P / n`.

## Open in CodeSandbox or publish to GitHub

1. Create a new GitHub repository and upload the contents of this folder, or push it with Git.
2. In CodeSandbox, choose **Import repository** and paste the GitHub repository URL.
3. CodeSandbox detects the Vite project; run `npm install` and `npm run dev` if it does not start automatically.

This project is an estimate tool, not a lender quote. Actual repayment amounts can differ due to fees, rate changes, and lender-specific rounding.
