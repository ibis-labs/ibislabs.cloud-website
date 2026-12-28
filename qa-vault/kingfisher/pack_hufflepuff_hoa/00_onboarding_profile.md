# Hufflepuff Gardens HOA — Kingfisher Onboarding QA Pack

- **Entity Type:** HOA / Condo Association
- **Units:** 12 units
- **Treasurer / Admin:** Hannah Abbott (`hannah.a@hogwarts.edu`)
- **Tax ID (EIN):** `91-0007240`
- **Address:** 42 Badger Den Courtyard, Burien, WA 98146
- **Bank Accounts:**
  - `Gringotts Operating Checking` (`••••7240`) — Book Balance (Nov 30, 2026): **$48,486.50** | Statement Ending Balance: **$48,975.00**
  - `Gringotts Capital Reserve Savings` (`••••7249`) — Book & Statement Ending Balance (Nov 30, 2026): **$81,497.32**
- **Reserve Fund Balance (Equity) as of Nov 30, 2026:** **$0.00** *(Variance vs. Reserve Cash: **$81,497.32**)*
- **2026 YTD Reserve Interest Earned:** **$2,684.04** *(Cumulative 2024–2026: $7,247.32)*

## Built-In Onboarding QA Scenarios Covered
- **No Reserve Fund Balance equity account at all** (triggers Rule 1 `unsegregated_reserve_equity` — create new Reserve Fund Balance + live Roll-Forward Proof).
- **12 units with uniform `$295.00/mo` dues** (auto-detected from register history in Guided Recurring Dues Setup; Unit 206 unpaid in Nov 2026).
- **2 stale uncashed checks** (`#1042` for `$415.00` from Mar 2026 and `#1055` for `$88.50` from May 2026).
- **Unentered `$15.00` bank fee** on Nov 2026 Checking Statement PDF (`+ Add & Match` test).
- **Nov 2026 Reserve Savings Interest** on Reserve Statement PDF (triggers Reserve Interest Sweep!).
- **2027 Annual Master Property Insurance invoice (`$7,200.00`)** in `06_sample_vendor_invoices/` for Guided Prepaid Insurance testing.

## Files Included
- `01_chart_of_accounts.csv`
- `02_customers_members_or_donors.csv` (12 units)
- `03_vendors.csv`
- `04_plain_journal_2024_to_2026.csv` (1793 balanced ledger lines)
- `05_trial_balance_as_of_2026_11_30.csv`
- `06_sample_vendor_invoices/` (unpaid A/P + utilities + 2027 annual insurance bills)
- `07_bank_statements_2026_11/` (`gringotts_checking_7240_2026_11.pdf` & `gringotts_reserve_7249_2026_11.pdf`)
- `08_prior_year_budget_2026.csv`
