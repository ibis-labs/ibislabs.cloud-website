# Slytherin Towers Condominium Association — Kingfisher Onboarding QA Pack

- **Entity Type:** HOA / Condo Association
- **Units:** 6 units
- **Treasurer / Admin:** Draco Malfoy (`draco.m@hogwarts.edu`)
- **Tax ID (EIN):** `91-0007350`
- **Address:** 100 Dungeon Waterfront Way, Burien, WA 98146
- **Bank Accounts:**
  - `Gringotts Operating Checking` (`••••7350`) — Book Balance (Nov 30, 2026): **$67,107.50** | Statement Ending Balance: **$67,313.50**
  - `Gringotts Capital Reserve Savings` (`••••7359`) — Book & Statement Ending Balance (Nov 30, 2026): **$96,558.29**
- **Reserve Fund Balance (Equity) as of Nov 30, 2026:** **$90,278.36** *(Variance vs. Reserve Cash: **$6,279.93**)*
- **2026 YTD Reserve Interest Earned:** **$3,760.33** *(Cumulative 2024–2026: $10,058.29)*

## Built-In Onboarding QA Scenarios Covered
- **Treasurer mirrored Reserve Transfers & Interest into `3100 Capital Reserve Fund Balance` through June 2026, then STOPPED in July 2026!** (Triggers Rule 2 `reserve_balance_variance` for Jul–Nov 2026 transfers + interest).
- **6 luxury units with custom per-unit dues (`$425.00` to `$680.00`)** — automatically switches Guided Recurring Dues Setup to **Custom amount per unit** with exact register-detected amounts!
- **1 stale uncashed check** (`#3019` to Borgin & Burkes Plumbing for `$210.00` from Feb 2026).
- **Unentered `$4.00` paper statement fee** on Nov 2026 Checking Statement PDF.
- **Nov 2026 Reserve Savings Interest** on Reserve Statement PDF (triggers Reserve Interest Sweep!).
- **2027 Annual D&O (`$2,400`) & Earthquake (`$9,600`) invoices** in `06_sample_vendor_invoices/`.

## Files Included
- `01_chart_of_accounts.csv`
- `02_customers_members_or_donors.csv` (6 units)
- `03_vendors.csv`
- `04_plain_journal_2024_to_2026.csv` (1282 balanced ledger lines)
- `05_trial_balance_as_of_2026_11_30.csv`
- `06_sample_vendor_invoices/` (unpaid A/P + utilities + 2027 annual insurance bills)
- `07_bank_statements_2026_11/` (`gringotts_checking_7350_2026_11.pdf` & `gringotts_reserve_7359_2026_11.pdf`)
- `08_prior_year_budget_2026.csv`
