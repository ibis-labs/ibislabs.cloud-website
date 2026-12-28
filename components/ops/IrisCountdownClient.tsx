/**
 * Ibis Labs — Hidden Tax & IRIS A2A Launch Countdown
 *
 * Client component gated behind a session-scoped triple-knock unlock token.
 * Persistence: localStorage per device only (no backend/auth required).
 * Links: Official IRS IRIS, Pub 5718, TCC application, and key tax deadlines.
 */

'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';

export const IRIS_KNOCK_SESSION_KEY = 'ibislabs_iris_knock_unlocked';
const STORAGE_KEY = 'ibislabs_iris_countdown_v1';

type ChecklistItem = {
  id: string;
  label: string;
  detail: string;
  lane: 'Lane 1 (CSV MVP)' | 'Lane 2 (IRIS A2A)' | 'Platform';
  url?: string;
  urlLabel?: string;
};

type Milestone = {
  id: string;
  title: string;
  date: string; // ISO date string (end of day PST/local)
  subtitle: string;
  badge: string;
  url?: string;
  urlLabel?: string;
};

const MILESTONES: Milestone[] = [
  {
    id: '1099-nec',
    title: 'Form 1099-NEC Deadline',
    date: '2027-02-01T23:59:59-08:00',
    subtitle: 'TY2026 payee copies & IRS filing (shifted from Jan 31 Sunday). Lane 1 CSV MVP target.',
    badge: 'Lane 1 Target',
    url: 'https://www.irs.gov/filing/e-file-information-returns-with-iris',
    urlLabel: 'IRS IRIS Portal',
  },
  {
    id: '1099-misc',
    title: 'Form 1099-MISC e-File Deadline',
    date: '2027-03-31T23:59:59-07:00',
    subtitle: 'Electronic filing deadline for TY2026 1099-MISC via IRIS.',
    badge: 'Information Returns',
    url: 'https://www.irs.gov/forms-pubs/about-form-1099-misc',
    urlLabel: 'About Form 1099-MISC',
  },
  {
    id: '1120-h',
    title: 'Form 1120-H / 1040-ES / 7004',
    date: '2027-04-15T23:59:59-07:00',
    subtitle: 'Calendar-year HOAs (1120-H), Sole Props (Schedule C / Q1 est.), and 6-month extensions (7004).',
    badge: 'Income Tax',
    url: 'https://www.irs.gov/forms-pubs/about-form-1120-h',
    urlLabel: 'About Form 1120-H',
  },
  {
    id: '990-n',
    title: 'Form 990-N / 990-EZ Deadline',
    date: '2027-05-15T23:59:59-07:00',
    subtitle: 'Calendar-year small charities & nonprofits (501(c)(3) / 501(c)(4)).',
    badge: 'Nonprofits',
    url: 'https://www.irs.gov/charities-non-profits/annual-electronic-filing-requirement-for-small-exempt-organizations-form-990-n-e-postcard',
    urlLabel: 'IRS 990-N Info',
  },
];

const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'tcc-portal',
    label: 'Apply for free IRIS Taxpayer Portal TCC',
    detail: 'Ibis Labs LLC EIN — unlocks CSV uploads (up to 100 records/file) for Lane 1 MVP.',
    lane: 'Lane 1 (CSV MVP)',
    url: 'https://www.irs.gov/tax-professionals/information-returns-intake-system-iris-application-for-transmitter-control-code-tcc',
    urlLabel: 'IRIS TCC App',
  },
  {
    id: 'w9-tracker',
    label: 'Ship W-9 Line 3a & $2,000 threshold tracker in Kingfisher',
    detail: 'Auto-flag 2026 1099-NEC vendors ($2,000+ check/ACH/cash) and exclude card payments.',
    lane: 'Lane 1 (CSV MVP)',
  },
  {
    id: 'csv-export',
    label: 'Ship one-click IRIS CSV Exporter',
    detail: 'Multi-payer CSV export matching IRS Taxpayer Portal template (no Form 1096 needed).',
    lane: 'Lane 1 (CSV MVP)',
    url: 'https://www.irs.gov/filing/e-file-information-returns-with-iris',
    urlLabel: 'Portal Guide',
  },
  {
    id: 'tcc-a2a',
    label: 'Apply for IRIS A2A Transmitter TCC + API Client ID',
    detail: 'Select Transmitter (and/or Software Developer) role under Ibis Labs LLC (1 RO needed).',
    lane: 'Lane 2 (IRIS A2A)',
    url: 'https://www.irs.gov/e-file-providers/iris-application-for-tcc',
    urlLabel: 'ESAM / A2A TCC',
  },
  {
    id: 'pub-5718',
    label: 'Download Publication 5718 & 5719 + XML XSDs',
    detail: 'SchemaVersionNum 5.0.7 for TY2025/TY2026 SOAP/XML integration and ATS test data.',
    lane: 'Lane 2 (IRIS A2A)',
    url: 'https://www.irs.gov/forms-pubs/about-publication-5718',
    urlLabel: 'Pub 5718',
  },
  {
    id: 'soap-client',
    label: 'Build server-side SOAP/XML client & audit log',
    detail: 'Keep TCC & API Client ID strictly server-side; log receiptId & ack status in Firestore.',
    lane: 'Lane 2 (IRIS A2A)',
  },
  {
    id: 'ats-pass',
    label: 'Pass IRIS Assurance Testing System (ATS)',
    detail: 'Submit fake 000-XX-XXXX test TINs, retrieve Receipt ID & Accepted ack to unlock prod.',
    lane: 'Lane 2 (IRIS A2A)',
  },
  {
    id: 'bs-health-check',
    label: 'Ship Balance Sheet Health Check & Reserve Equity Wizard',
    detail: 'Zero-AI deterministic rules + monthly Reserve Interest Sweep during reconciliation.',
    lane: 'Platform',
  },
];

const REFERENCE_LINKS = [
  { label: 'IRIS Overview & Filing', url: 'https://www.irs.gov/filing/e-file-information-returns-with-iris' },
  { label: 'IRS IRIS TCC Application', url: 'https://www.irs.gov/e-file-providers/iris-application-for-tcc' },
  { label: 'Publication 5718 (A2A Specs)', url: 'https://www.irs.gov/forms-pubs/about-publication-5718' },
  { label: 'Publication 5719 (ATS Tests)', url: 'https://www.irs.gov/forms-pubs/about-publication-5719' },
  { label: 'Kingfisher Live App', url: 'https://kingfisher.ibislabs.cloud' },
  { label: 'Heron HOA Live App', url: 'https://www.heronhoa.cloud' },
  { label: 'Remote QA Vault (/qa)', url: '/qa' },
];

const PROGRESS_WIDTH_CLASSES = [
  'w-0',
  'w-[12.5%]',
  'w-1/4',
  'w-[37.5%]',
  'w-1/2',
  'w-[62.5%]',
  'w-3/4',
  'w-[87.5%]',
  'w-full',
] as const;

type SavedState = {
  checked: Record<string, boolean>;
  notes: string;
};

function readInitialSavedState(): SavedState {
  if (typeof window === 'undefined') {
    return { checked: {}, notes: '' };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      return {
        checked: parsed.checked && typeof parsed.checked === 'object' ? parsed.checked : {},
        notes: typeof parsed.notes === 'string' ? parsed.notes : '',
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { checked: {}, notes: '' };
}

function getTimeLeft(targetIso: string, nowMs: number) {
  const diff = new Date(targetIso).getTime() - nowMs;
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { expired: false, days, hours, minutes, seconds };
}

function subscribeToGate(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', onStoreChange);
  return () => window.removeEventListener('storage', onStoreChange);
}

function getClientGateSnapshot(): 'unlocked' | 'locked' {
  try {
    return window.sessionStorage.getItem(IRIS_KNOCK_SESSION_KEY) === '1'
      ? 'unlocked'
      : 'locked';
  } catch {
    return 'locked';
  }
}

function getServerGateSnapshot(): 'pending' {
  return 'pending';
}

function IrisCountdownTracker({ onLockVault }: { onLockVault: () => void }) {
  const [now, setNow] = useState<number>(() => Date.now());
  const [saved, setSaved] = useState<SavedState>(() => readInitialSavedState());

  const { checked, notes } = saved;

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage errors
    }
  }, [saved]);

  // Tick every second
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const toggleItem = (id: string) => {
    setSaved((prev) => ({
      ...prev,
      checked: { ...prev.checked, [id]: !prev.checked[id] },
    }));
  };

  const setNotes = (nextNotes: string) => {
    setSaved((prev) => ({ ...prev, notes: nextNotes }));
  };

  const resetProgress = () => {
    if (!window.confirm('Clear all checked items and notes on this device?')) return;
    setSaved({ checked: {}, notes: '' });
  };

  const completedCount = INITIAL_CHECKLIST.filter((i) => checked[i.id]).length;
  const pct = Math.round((completedCount / INITIAL_CHECKLIST.length) * 100);
  const progressWidthClass = PROGRESS_WIDTH_CLASSES[completedCount] ?? 'w-0';

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-100 px-4 py-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="border-b border-slate-700/80 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
              Ibis Labs LLC • Internal Tracker (Unlisted)
            </p>
            <h1 className="text-3xl font-bold tracking-tight mt-1">
              Kingfisher &ldquo;Year-End Tax King&rdquo; Countdown
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Local device persistence only ({STORAGE_KEY}). Not linked in public navigation.
            </p>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
            <div className="text-right">
              <div className="text-2xl font-bold text-emerald-400">{pct}%</div>
              <div className="text-xs text-slate-400">
                {completedCount} of {INITIAL_CHECKLIST.length} tasks done
              </div>
            </div>
            <button
              type="button"
              onClick={onLockVault}
              className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border border-slate-600 text-slate-300 hover:text-amber-300 hover:border-amber-400/60 transition-colors cursor-pointer"
            >
              Lock &amp; Exit
            </button>
          </div>
        </header>

        {/* Live Countdown Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MILESTONES.map((m) => {
            const t = getTimeLeft(m.date, now);
            return (
              <div
                key={m.id}
                className="rounded-xl bg-slate-800/80 border border-slate-700 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-700 text-amber-300">
                      {m.badge}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(m.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold mt-2">{m.title}</h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{m.subtitle}</p>
                </div>

                <div className="flex items-end justify-between gap-3">
                  {t.expired ? (
                    <span className="text-sm font-semibold text-emerald-400">Deadline Reached</span>
                  ) : (
                    <div className="flex items-baseline gap-3 font-mono">
                      <div>
                        <span className="text-3xl font-bold text-white">{t.days}</span>
                        <span className="text-xs text-slate-400 ml-1">d</span>
                      </div>
                      <div>
                        <span className="text-xl font-semibold text-slate-200">
                          {String(t.hours).padStart(2, '0')}
                        </span>
                        <span className="text-xs text-slate-400 ml-0.5">h</span>
                      </div>
                      <div>
                        <span className="text-xl font-semibold text-slate-200">
                          {String(t.minutes).padStart(2, '0')}
                        </span>
                        <span className="text-xs text-slate-400 ml-0.5">m</span>
                      </div>
                      <div>
                        <span className="text-xl font-semibold text-amber-300">
                          {String(t.seconds).padStart(2, '0')}
                        </span>
                        <span className="text-xs text-slate-400 ml-0.5">s</span>
                      </div>
                    </div>
                  )}

                  {m.url && (
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-sky-400 hover:text-sky-300 underline shrink-0"
                    >
                      {m.urlLabel} ↗
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* Action Checklist */}
        <section className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Launch Checklist</h2>
            <button
              type="button"
              onClick={resetProgress}
              className="text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
            >
              Reset device state
            </button>
          </div>

          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full bg-emerald-400 transition-all duration-300 ${progressWidthClass}`}
            />
          </div>

          <ul className="divide-y divide-slate-700/70">
            {INITIAL_CHECKLIST.map((item) => {
              const isDone = Boolean(checked[item.id]);
              return (
                <li key={item.id} className="py-3 flex items-start gap-3">
                  <input
                    id={item.id}
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggleItem(item.id)}
                    className="mt-1 h-4 w-4 rounded border-slate-500 text-emerald-500 focus:ring-emerald-400 bg-slate-900 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor={item.id}
                        className={`text-sm font-medium cursor-pointer ${
                          isDone ? 'line-through text-slate-500' : 'text-slate-100'
                        }`}
                      >
                        {item.label}
                      </label>
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-700/80 text-slate-300">
                        {item.lane}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{item.detail}</p>
                  </div>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-sky-400 hover:text-sky-300 underline shrink-0 mt-0.5"
                    >
                      {item.urlLabel} ↗
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Scratchpad Notes */}
        <section className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 space-y-2">
          <label htmlFor="scratchpad" className="block text-sm font-semibold">
            Device Notes (TCC status, ATS receipt IDs, next steps)
          </label>
          <textarea
            id="scratchpad"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Applied for IRIS Portal TCC on 12/27/2026..."
            className="w-full rounded-lg bg-slate-900 border border-slate-700 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
          />
        </section>

        {/* Quick Reference Links */}
        <footer className="rounded-xl bg-slate-900/70 border border-slate-800 p-5">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
            Quick Reference Links
          </h3>
          <div className="flex flex-wrap gap-3">
            {REFERENCE_LINKS.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sky-400 hover:text-sky-300 hover:border-slate-500 transition-colors"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}

export default function IrisCountdownClient() {
  const router = useRouter();
  const gateStatus = useSyncExternalStore(
    subscribeToGate,
    getClientGateSnapshot,
    getServerGateSnapshot
  );

  useEffect(() => {
    if (gateStatus === 'locked') {
      router.replace('/');
    }
  }, [gateStatus, router]);

  const handleLockVault = () => {
    try {
      window.sessionStorage.removeItem(IRIS_KNOCK_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    router.replace('/');
  };

  if (gateStatus !== 'unlocked') {
    return <div className="min-h-screen bg-black" />;
  }

  return <IrisCountdownTracker onLockVault={handleLockVault} />;
}
