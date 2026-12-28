# Ravenclaw Observatory Townhomes HOA — Kingfisher Onboarding QA Pack

- **Entity Type:** HOA / Condo Association
- **Units:** 10 units
- **Treasurer / Admin:** Padma Patil (`padma.p@hogwarts.edu`)
- **Tax ID (EIN):** `91-0007460`
- **Address:** 88 Eagle Spire Terrace, Burien, WA 98146
- **Bank Accounts:**
  - `Gringotts Operating Checking` (`••••7460`) — Book Balance (Nov 30, 2026): **$58,927.50** | Statement Ending Balance: **$59,190.50**
  - `Gringotts Capital Reserve Savings` (`••••7469`) — Book & Statement Ending Balance (Nov 30, 2026): **$77,519.73**
- **Reserve Fund Balance (Equity) as of Nov 30, 2026:** **$70,000.00** *(Variance vs. Reserve Cash: **$7,519.73**)*
- **2026 YTD Reserve Interest Earned:** **$2,848.34** *(Cumulative 2024–2026: $7,519.73)*

## Built-In Onboarding QA Scenarios Covered
- **All monthly Reserve Transfers (`$800/mo`) WERE mirrored into `3100 Capital Reserve Fund Balance`, but Reserve Interest was NEVER swept!** (Exact Reserve Variance === cumulative Reserve Savings Interest!).
- **Leftover `$1,450.00` in `3900 Opening Balance Equity`** (triggers Rule 3 `nonzero_opening_balance_equity` on the Balance Sheet Health Check!).
- **10 townhomes with 2-tier dues (`$320.00` Garden / `$410.00` Spire)** — auto-detected per unit from register history.
- **1 stale uncashed check** (`#2088` to Ollivanders Skylight & Glass for `$275.00` from Apr 2026).
- **Unentered `$12.00` lockbox fee** on Nov 2026 Checking Statement PDF.
- **Nov 2026 Reserve Savings Interest** on Reserve Statement PDF (triggers Reserve Interest Sweep!).

## Files Included
- `01_chart_of_accounts.csv`
- `02_customers_members_or_donors.csv` (10 units)
- `03_vendors.csv`
- `04_plain_journal_2024_to_2026.csv` (1653 balanced ledger lines)
- `05_trial_balance_as_of_2026_11_30.csv`
- `06_sample_vendor_invoices/` (unpaid A/P + utilities + 2027 annual insurance bills)
- `07_bank_statements_2026_11/` (`gringotts_checking_7460_2026_11.pdf` & `gringotts_reserve_7469_2026_11.pdf`)
- `08_prior_year_budget_2026.csv`
