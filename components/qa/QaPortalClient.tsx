'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import type { QaAppWorkspace } from '@/lib/qa/catalog';

interface QaPortalClientProps {
  initiallyUnlocked: boolean;
  initialApps: QaAppWorkspace[] | null;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function QaPortalClient({
  initiallyUnlocked,
  initialApps,
}: QaPortalClientProps) {
  const [unlocked, setUnlocked] = useState<boolean>(initiallyUnlocked);
  const [apps, setApps] = useState<QaAppWorkspace[]>(initialApps || []);
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [selectedAppSlug, setSelectedAppSlug] = useState<string>('heron-hoa');
  const [viewMode, setViewMode] = useState<'guide' | 'files'>('guide');
  const [selectedGuideIdx, setSelectedGuideIdx] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFolder, setSelectedFolder] = useState<string>('ALL');

  const activeApp = useMemo(
    () => apps.find((a) => a.slug === selectedAppSlug) || apps[0] || null,
    [apps, selectedAppSlug]
  );

  const activeGuide = useMemo(() => {
    if (!activeApp || activeApp.guides.length === 0) return null;
    return activeApp.guides[selectedGuideIdx] || activeApp.guides[0];
  }, [activeApp, selectedGuideIdx]);

  const folders = useMemo(() => {
    if (!activeApp) return ['ALL'];
    const set = new Set<string>(activeApp.files.map((f) => f.folder));
    return ['ALL', ...Array.from(set)];
  }, [activeApp]);

  const filteredFiles = useMemo(() => {
    if (!activeApp) return [];
    const q = searchQuery.trim().toLowerCase();
    return activeApp.files.filter((file) => {
      if (selectedFolder !== 'ALL' && file.folder !== selectedFolder) return false;
      if (!q) return true;
      return (
        file.name.toLowerCase().includes(q) ||
        file.folder.toLowerCase().includes(q) ||
        file.ext.toLowerCase().includes(q)
      );
    });
  }, [activeApp, searchQuery, selectedFolder]);

  const groupedFiles = useMemo(() => {
    const groups = new Map<string, typeof filteredFiles>();
    for (const f of filteredFiles) {
      const list = groups.get(f.folder) || [];
      list.push(f);
      groups.set(f.folder, list);
    }
    return Array.from(groups.entries());
  }, [filteredFiles]);

  const findPackForFolder = (folder: string) => {
    if (!activeApp) return null;
    const leaf = folder.split('/').pop()?.toLowerCase();
    if (!leaf) return null;
    return (
      activeApp.packs.find(
        (p) => !p.isMasterBundle && p.name.replace(/\.zip$/i, '').toLowerCase() === leaf
      ) || null
    );
  };

  const handleSelectApp = (slug: string) => {
    setSelectedAppSlug(slug);
    setSelectedGuideIdx(0);
    setSelectedFolder('ALL');
    setSearchQuery('');
    const target = apps.find((a) => a.slug === slug);
    if (target && target.guides.length === 0 && target.files.length > 0) {
      setViewMode('files');
    } else {
      setViewMode('guide');
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim() || submitting) return;
    setSubmitting(true);
    setError('');

    try {
      const authRes = await fetch('/api/qa/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin.trim() }),
      });

      if (!authRes.ok) {
        setError('Incorrect access PIN. Please check with your QA lead.');
        setPin('');
        setSubmitting(false);
        return;
      }

      const catRes = await fetch('/api/qa/catalog', { cache: 'no-store' });
      if (!catRes.ok) {
        setError('Failed to load QA catalog. Please try again.');
        setSubmitting(false);
        return;
      }

      const data = (await catRes.json()) as { apps: QaAppWorkspace[] };
      setApps(data.apps || []);
      setUnlocked(true);
      setPin('');
    } catch {
      setError('Network error verifying PIN.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLock = async () => {
    try {
      await fetch('/api/qa/auth', { method: 'DELETE' });
    } catch {
      // Ignore network errors on logout
    }
    setUnlocked(false);
    setApps([]);
    setPin('');
  };

  if (!unlocked) {
    return (
      <main className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-6 relative selection:bg-cyber-cyan selection:text-black">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

        <div className="w-full max-w-md border border-cyber-cyan/60 bg-black/90 rounded-lg p-8 shadow-[0_0_45px_rgba(31,170,254,0.18)]">
          <div className="text-center space-y-2 mb-6">
            <span className="font-display text-[10px] uppercase tracking-[0.25em] text-cyber-cyan border border-cyber-cyan/40 bg-cyber-cyan/10 px-2.5 py-1 rounded inline-block">
              Restricted Remote QA Portal
            </span>
            <h1 className="text-2xl font-bold uppercase tracking-[0.15em] text-white pt-1">
              QA &amp; Test Asset Vault
            </h1>
            <p className="text-xs text-gray-400 leading-relaxed">
              Enter your 4-digit tester PIN to access guided QA workbenches and downloadable synthetic upload files.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label
                htmlFor="qa-pin-input"
                className="block font-display text-[10px] uppercase tracking-widest text-gray-400 mb-2"
              >
                Access PIN
              </label>
              <input
                id="qa-pin-input"
                type="password"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                autoFocus
                className="w-full text-center font-mono text-2xl tracking-[0.5em] py-3 px-4 rounded bg-black border border-gray-700 focus:border-cyber-cyan focus:outline-none text-white placeholder:text-gray-700"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-500/40 rounded px-3 py-2 text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || pin.trim().length === 0}
              className="w-full font-display text-xs uppercase tracking-widest font-bold py-3 rounded border border-cyber-cyan bg-cyber-cyan text-black hover:bg-cyber-cyan/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {submitting ? 'Verifying…' : 'Unlock QA Vault →'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-8 lg:p-12 relative selection:bg-cyber-cyan selection:text-black">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Portal Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="font-display text-[10px] uppercase tracking-[0.22em] text-emerald-400 border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 rounded">
                QA Session Unlocked
              </span>
              <span className="text-xs text-gray-500 font-mono">
                Unlisted Remote Tester Workspace
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-white">
              Ibis Labs QA &amp; Test Asset Vault
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Select an application below to follow its interactive tester guide (<code>index.html</code>) and download synthetic test files for upload testing.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLock}
            className="self-start sm:self-auto font-display text-xs uppercase tracking-widest px-4 py-2.5 rounded border border-gray-700 hover:border-rose-400 text-gray-300 hover:text-rose-300 transition-colors cursor-pointer shrink-0"
          >
            Lock QA Vault
          </button>
        </header>

        {/* 4 Application Workspaces Selector */}
        <section aria-label="Application QA Workspaces" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {apps.map((app) => {
            const isSelected = activeApp?.slug === app.slug;
            const hasAssets = app.guides.length > 0 || app.files.length > 0;

            return (
              <button
                key={app.slug}
                type="button"
                onClick={() => handleSelectApp(app.slug)}
                className={`text-left p-4 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'border-cyber-cyan bg-cyber-cyan/10 shadow-[0_0_24px_rgba(31,170,254,0.22)]'
                    : 'border-gray-800 hover:border-cyber-cyan/50 bg-black/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={app.icon}
                        alt={`${app.name} icon`}
                        width={32}
                        height={32}
                        className="rounded bg-white/5"
                      />
                      <span className="font-display text-sm font-bold text-white uppercase tracking-wider">
                        {app.name}
                      </span>
                    </div>
                    <span
                      className={`font-display text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                        hasAssets
                          ? 'border-cyber-cyan/60 text-cyber-cyan bg-cyber-cyan/10'
                          : 'border-gray-700 text-gray-500'
                      }`}
                    >
                      {hasAssets ? 'Active Kit' : 'Empty Slot'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {app.tagline}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-800/80 flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span>
                    {app.guides.length} {app.guides.length === 1 ? 'guide' : 'guides'}
                  </span>
                  <span>
                    {app.files.length} {app.files.length === 1 ? 'file' : 'files'} · {app.packs.length} zip
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {/* Selected Application Workspace */}
        {activeApp && (
          <section className="border border-gray-800 bg-black/80 rounded-xl p-5 sm:p-6 space-y-6">
            {/* App Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-800 pb-5">
              <div className="flex items-center gap-3.5">
                <Image
                  src={activeApp.icon}
                  alt={activeApp.name}
                  width={44}
                  height={44}
                  className="rounded-lg"
                />
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                    {activeApp.name} — QA Workspace
                  </h2>
                  <p className="text-xs text-gray-400">{activeApp.tagline}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-display">
                <button
                  type="button"
                  onClick={() => setViewMode('guide')}
                  className={`px-3.5 py-2 rounded border uppercase tracking-wider transition-colors cursor-pointer ${
                    viewMode === 'guide'
                      ? 'border-cyber-cyan bg-cyber-cyan text-black font-bold'
                      : 'border-gray-700 text-gray-300 hover:border-cyber-cyan/60'
                  }`}
                >
                  Interactive Guide ({activeApp.guides.length})
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('files')}
                  className={`px-3.5 py-2 rounded border uppercase tracking-wider transition-colors cursor-pointer ${
                    viewMode === 'files'
                      ? 'border-cyber-cyan bg-cyber-cyan text-black font-bold'
                      : 'border-gray-700 text-gray-300 hover:border-cyber-cyan/60'
                  }`}
                >
                  Test Files &amp; Zips ({activeApp.files.length})
                </button>
                <a
                  href={activeApp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded border border-cyber-cyan/60 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan uppercase tracking-wider transition-colors"
                >
                  Open Live App ↗
                </a>
              </div>
            </div>

            {/* Local Test Folder Packages Download Card */}
            {activeApp.packs.length > 0 && (
              <div className="bg-gray-950/95 border border-cyber-cyan/40 rounded-lg p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-display text-[11px] uppercase tracking-[0.2em] text-cyber-cyan block">
                      Local Test Folder Packages (.zip)
                    </span>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Download and unzip to your Desktop or Downloads — each package extracts into a clean local folder of PDFs &amp; CSVs so you can pick files from your upload dialog just like a real user.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {activeApp.packs.map((pack) => (
                    <a
                      key={pack.relPath}
                      href={pack.downloadUrl}
                      download={pack.name}
                      className={`inline-flex items-center gap-2 text-xs px-3.5 py-2 rounded border transition-all ${
                        pack.isMasterBundle
                          ? 'border-cyber-cyan bg-cyber-cyan text-black font-display font-bold uppercase tracking-wider shadow-[0_0_18px_rgba(31,170,254,0.35)] hover:bg-cyber-cyan/90'
                          : 'border-gray-700 hover:border-cyber-cyan bg-black text-gray-200 hover:text-cyber-cyan font-medium'
                      }`}
                    >
                      <span>⬇ {pack.label}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          pack.isMasterBundle ? 'text-black/75' : 'text-gray-500'
                        }`}
                      >
                        ({formatBytes(pack.sizeBytes)})
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Empty Workspace State (Thoth's Notebook / Trainer Notebook Pro until populated) */}
            {activeApp.guides.length === 0 && activeApp.files.length === 0 && (
              <div className="border border-dashed border-gray-700 rounded-lg p-12 text-center space-y-3">
                <p className="font-display text-sm uppercase tracking-widest text-gray-300">
                  No QA Test Files Uploaded Yet for {activeApp.name}
                </p>
                <p className="text-xs text-gray-400 max-w-lg mx-auto leading-relaxed">
                  This dedicated app slot is ready. Drop an <code>index.html</code> tester guide and test files into{' '}
                  <code className="text-cyber-cyan">qa-vault/{activeApp.slug}/</code> and they will appear here automatically behind PIN protection.
                </p>
              </div>
            )}

            {/* VIEW MODE 1: Interactive index.html Tester Guide */}
            {viewMode === 'guide' && activeGuide && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeApp.guides.map((g, idx) => (
                      <button
                        key={g.relPath}
                        type="button"
                        onClick={() => setSelectedGuideIdx(idx)}
                        className={`text-xs px-3 py-1.5 rounded border transition-colors cursor-pointer ${
                          idx === selectedGuideIdx
                            ? 'border-cyber-cyan bg-cyber-cyan/15 text-cyber-cyan font-semibold'
                            : 'border-gray-800 bg-black text-gray-400 hover:text-gray-200 hover:border-gray-600'
                        }`}
                      >
                        {g.title}
                      </button>
                    ))}
                  </div>

                  <a
                    href={activeGuide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start sm:self-auto font-display text-[11px] uppercase tracking-wider text-cyber-cyan hover:underline shrink-0"
                  >
                    Open Guide in Full Browser Tab ↗
                  </a>
                </div>

                <div className="rounded-lg overflow-hidden border border-gray-700 bg-white">
                  <iframe
                    key={activeGuide.url}
                    src={activeGuide.url}
                    title={activeGuide.title}
                    className="w-full h-[80vh] min-h-[700px] border-0"
                  />
                </div>
              </div>
            )}

            {/* VIEW MODE 2: Searchable Downloadable Test Files Browser */}
            {viewMode === 'files' && activeApp.files.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Filter ${activeApp.files.length} test files by name, folder, or type (PDF, CSV, JSON)...`}
                    className="flex-1 rounded border border-gray-700 focus:border-cyber-cyan focus:outline-none bg-black px-3.5 py-2 text-sm text-white placeholder:text-gray-500"
                  />
                  <select
                    aria-label="Filter by folder"
                    value={selectedFolder}
                    onChange={(e) => setSelectedFolder(e.target.value)}
                    className="rounded border border-gray-700 focus:border-cyber-cyan focus:outline-none bg-black px-3 py-2 text-xs font-mono text-gray-200"
                  >
                    {folders.map((folder) => (
                      <option key={folder} value={folder}>
                        {folder === 'ALL' ? 'All Folders' : folder}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                  {groupedFiles.map(([folderName, folderFiles]) => {
                    const matchingPack = findPackForFolder(folderName);
                    return (
                      <div
                        key={folderName}
                        className="border border-gray-800 rounded-lg overflow-hidden bg-black/60"
                      >
                        <div className="px-4 py-3 bg-gray-950 border-b border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-cyber-cyan font-mono text-xs">📁</span>
                            <span className="font-mono text-xs sm:text-sm text-gray-200 font-semibold">
                              {folderName}
                            </span>
                            <span className="text-[11px] font-mono text-gray-500">
                              ({folderFiles.length} {folderFiles.length === 1 ? 'file' : 'files'})
                            </span>
                          </div>
                          {matchingPack && (
                            <a
                              href={matchingPack.downloadUrl}
                              download={matchingPack.name}
                              className="self-start sm:self-auto font-display text-[11px] px-3 py-1 rounded border border-cyber-cyan bg-cyber-cyan/15 hover:bg-cyber-cyan hover:text-black text-cyber-cyan uppercase tracking-wider font-bold transition-colors"
                            >
                              ⬇ Download All {matchingPack.label} (.zip)
                            </a>
                          )}
                        </div>

                        <div className="divide-y divide-gray-800/80">
                          {folderFiles.map((file) => (
                            <div
                              key={file.relPath}
                              className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-900/50 transition-colors"
                            >
                              <div className="min-w-0 flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan">
                                  {file.ext}
                                </span>
                                <span className="text-sm text-white font-medium break-all">
                                  {file.name}
                                </span>
                                <span className="text-xs font-mono text-gray-500">
                                  {formatBytes(file.sizeBytes)}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 text-xs font-display">
                                <a
                                  href={file.previewUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-2.5 py-1 rounded border border-gray-700 hover:border-cyber-cyan/60 text-gray-300 hover:text-cyber-cyan uppercase tracking-wider transition-colors"
                                >
                                  View ↗
                                </a>
                                <a
                                  href={file.downloadUrl}
                                  download={file.name}
                                  className="px-3 py-1 rounded border border-cyber-cyan/70 bg-cyber-cyan/10 hover:bg-cyber-cyan hover:text-black text-cyber-cyan uppercase tracking-wider font-bold transition-colors"
                                >
                                  ⬇ Download
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}

                  {groupedFiles.length === 0 && (
                    <div className="p-8 text-center text-xs text-gray-500 border border-gray-800 rounded-lg">
                      No test files match your filter.
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
