# QA Walkthrough — Temporary Read-Only Access for Real Estate Agents, Prospective Buyers & CPAs

Open [`index.html`](./index.html) in your browser for 1-click Copy buttons and interactive progress checkboxes.

---

## Setup Tip (2 Browser Windows)
1. **Window 1 (Normal Browser):** Signed in as your **HOA Admin** account at `http://localhost:3000/members`.
2. **Window 2 (Incognito / InPrivate — `Ctrl+Shift+N`):** Used to sign up and test as the fake Real Estate Agent or Prospective Buyer at `http://localhost:3000/`.

---

## Scenario 1: Direct Email Grant by HOA Admin -> Realtor Claims Invite
1. In **Window 1 (HOA Admin)**, go to **Manage Members** (`/members`) and locate **💼 Temporary Real Estate, Buyer & Accountant Access**.
2. Enter:
   - **Pro / Buyer Account Email:** `sarah.chen.realtor@example.com`
   - **Name or Brokerage:** `Sarah Chen — Soundview Realty Group`
   - **Read-Only Access Profile:** `Real Estate Agent / Prospective Buyer / Escrow (Resale Read-Only)`
   - **Unit # Under Sale / Review:** `202`
   - **Assigned Parking / Storage Info:** `Covered Stall #14, Storage Locker #202-B`
   - **Unit Resale Note:** `Upper-floor unit (30 lb pet limit per House Rule 1); balcony inspected Oct 2026.`
   - **Access Time Frame:** `30 Days`
3. Click **Grant 30-Day Read-Only Access**.
4. In **Window 2 (Incognito)**, open `http://localhost:3000/`, click **Pro & Buyer Portal →** on the landing page, and create Sarah's account (`sarah.chen.realtor@example.com` / `TestPro!2026`).
5. Confirm Sarah lands straight on **My Associations Dashboard** (`/pro-portal`), sees the amber **Temporary Read-Only Invitation** banner, and clicks **Accept & Open →**.

---

## Scenario 2: Verify Scoped Read-Only Boundaries & Unit Resale Info
While signed in as **Sarah Chen**:
- **Top Ribbon:** Displays `Temporary Read-Only Access • [HOA Name] • Unit 202 • 30 days remaining` + `← My Pro Dashboard`.
- **Hidden Sections:** Confirm **Community Messages**, **Vote Here — Elections & Ballots**, and **Verified Vendors** do **not** appear in the top navigation bar or Home tiles (and visiting `/messages`, `/voting`, or `/verified-vendors` directly shows the Read-Only Scope notice).
- **Scoped Unit Info (`Unit Info` / `Unit Resale Info & Buyer Guide`):**
  - Displays `Unit 202`, its **Allocated Voting & Assessment Share %**, `Covered Stall #14, Storage Locker #202-B`, the Unit Resale Note, and the read-only **New Buyer Onboarding Guide** with `(?) What's this?` rule explanations.
  - Excludes all private current-owner documents (deeds, personal HO-6 insurance policies, lock codes, mortgagee info, and tenant records).
- **Allowed Read-Only Views:** Open **Documents** (including **Verify Signature & Authenticity**), **Financial Dashboard**, **Meetings & Minutes**, **Board & Governance**, **Building & Maintenance**, **Work Hall**, **12-Month Calendar**, **Community Newsletter**, and **How to Pay Dues** — confirming zero edit/upload/create buttons appear.
- **Zero Roster Pollution:** In **Window 1 (HOA Admin)**, open **Member List** and **Building & Maintenance -> Vendors** and verify Sarah Chen is **not** listed as a member or vendor.

---

## Scenario 3: Prospective Buyer Signs Up First -> Requests Access -> Admin Approves
1. Sign out of **Window 2 (Incognito)** and open `http://localhost:3000/pro-signup`.
2. Choose **Prospective Buyer / Home Shopper** and create **Alex Mercer** (`alex.mercer.buyer@example.com` / `TestPro!2026`).
3. In **Request Access to an Association** at the bottom of Alex's dashboard, search your HOA name, click **Request Temporary Access**, select **7 Days**, enter Unit `202` and note:
   `Prospective buyer under contract on Unit 202 — reviewing CC&Rs, Reserve Study & financials.`
4. In **Window 1 (HOA Admin)**, observe the **Members** badge increment in the top bar. Open **Manage Members** (or **New Users**), choose `7d`, `30d`, `60d`, or type any custom day count (e.g. `14`), and click **Approve**.
5. Confirm Alex's dashboard card updates immediately to **● Active Read-Only** with **Open Association (Read-Only) →**.

---

## Scenario 4: Immediate Revocation & Persistent Re-Request
1. In **Window 1 (HOA Admin)**, click **Revoke** next to Alex Mercer (or Sarah Chen) and confirm.
2. In **Window 2 (Incognito)**, confirm access to HOA content ends immediately, **while the association card remains on My Associations Dashboard** labeled **Access Ended / Revoked** with a **🔄 Request Access Again** button.
3. Click **Request Access Again**, enter a new note (`Escrow extended 10 days`), and confirm it re-queues cleanly for the HOA Admin!
