import fs from 'fs';
import path from 'path';

export interface QaGuideEntry {
  title: string;
  relPath: string;
  url: string;
  folder: string;
}

export interface QaPackZipEntry {
  name: string;
  label: string;
  relPath: string;
  downloadUrl: string;
  sizeBytes: number;
  isMasterBundle: boolean;
}

export interface QaTestFileEntry {
  name: string;
  relPath: string;
  folder: string;
  ext: string;
  sizeBytes: number;
  previewUrl: string;
  downloadUrl: string;
}

export interface QaAppWorkspace {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  liveUrl: string;
  guides: QaGuideEntry[];
  packs: QaPackZipEntry[];
  files: QaTestFileEntry[];
}

const APP_DEFINITIONS: Omit<QaAppWorkspace, 'guides' | 'packs' | 'files'>[] = [
  {
    slug: 'heron-hoa',
    name: 'Heron HOA',
    tagline: 'Association Onboarding Kits, WUCIOA Disclosures & Pro Portal Personas',
    icon: '/heron-hoa-icon-128.png',
    liveUrl: 'https://www.heronhoa.cloud/',
  },
  {
    slug: 'kingfisher',
    name: 'Kingfisher',
    tagline: '3–4 Year Synthetic Ledgers, Realistic Bank Statements & PDF Studio',
    icon: '/kingfisher-icon-192.png',
    liveUrl: 'https://kingfisher.ibislabs.cloud',
  },
  {
    slug: 'thoths-notebook',
    name: "Thoth's Notebook",
    tagline: 'Zero-Knowledge Productivity, Rituals & E2E Encrypted Messaging QA',
    icon: '/thoth-icon-192x192.png',
    liveUrl: 'https://thoths-notebook.ibislabs.cloud',
  },
  {
    slug: 'trainer-notebook-pro',
    name: 'Trainer Notebook Pro',
    tagline: 'Zero-Knowledge Coaching, Workout Programming & Session Log QA',
    icon: '/trainer-notebook-pro-icon-512.png',
    liveUrl: 'https://trainer-notebook-pro.ibislabs.cloud',
  },
];

function encodeRelPath(relPath: string): string {
  return relPath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

function formatPackLabel(filename: string): string {
  const isMaster = /^00_/i.test(filename);
  const cleaned = filename
    .replace(/\.zip$/i, '')
    .replace(/^00_/i, '')
    .replace(/^pack_/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\bhoa\b/gi, 'HOA')
    .replace(/\bhoas\b/gi, 'HOAs')
    .replace(/\bqa\b/gi, 'QA')
    .replace(/\borg\b/gi, 'Org')
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .trim();
  return isMaster ? `★ ${cleaned}` : `${cleaned} Folder`;
}

function extractHtmlTitle(filePath: string, fallback: string): string {
  try {
    const headChunk = fs.readFileSync(filePath, 'utf8').slice(0, 4096);
    const match = headChunk.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (match && match[1]) {
      return match[1]
        .replace(/&amp;/g, '&')
        .replace(/&mdash;/g, '—')
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .trim();
    }
  } catch {
    // Ignore read errors
  }
  return fallback;
}

export function getQaVaultRoot(): string {
  return path.resolve(process.cwd(), 'qa-vault');
}

export function buildQaCatalog(): QaAppWorkspace[] {
  const vaultRoot = getQaVaultRoot();

  return APP_DEFINITIONS.map((appDef) => {
    const appDir = path.join(vaultRoot, appDef.slug);
    const guides: QaGuideEntry[] = [];
    const packs: QaPackZipEntry[] = [];
    const files: QaTestFileEntry[] = [];

    if (fs.existsSync(appDir)) {
      const walk = (currentDir: string) => {
        const entries = fs
          .readdirSync(currentDir, { withFileTypes: true })
          .sort((a, b) => a.name.localeCompare(b.name));

        for (const entry of entries) {
          if (entry.name.startsWith('.')) continue;
          const fullPath = path.join(currentDir, entry.name);
          if (entry.isDirectory()) {
            walk(fullPath);
            continue;
          }

          const relPath = path.relative(appDir, fullPath).replace(/\\/g, '/');
          const stat = fs.statSync(fullPath);
          const depth = relPath.split('/').length;
          const folder = path.dirname(relPath) === '.' ? 'Root' : path.dirname(relPath);
          const ext = path.extname(entry.name).replace(/^\./, '').toUpperCase() || 'FILE';
          const encodedUrlBase = `/api/qa/files/${appDef.slug}/${encodeRelPath(relPath)}`;

          // Detect index.html tester guides (at app root or 1 subfolder deep)
          if (entry.name.toLowerCase() === 'index.html' && depth <= 2) {
            guides.push({
              title: extractHtmlTitle(
                fullPath,
                folder === 'Root' ? `${appDef.name} QA Guide` : `${folder} Guide`
              ),
              relPath,
              url: encodedUrlBase,
              folder,
            });
            continue;
          }

          // Detect downloadable .zip packs
          if (ext === 'ZIP') {
            packs.push({
              name: entry.name,
              label: formatPackLabel(entry.name),
              relPath,
              downloadUrl: `${encodedUrlBase}?download=1`,
              sizeBytes: stat.size,
              isMasterBundle: /^00_/i.test(entry.name),
            });
            continue;
          }

          // Skip placeholder README.md in empty workspaces
          if (entry.name === 'README.md' && depth === 1) {
            continue;
          }

          files.push({
            name: entry.name,
            relPath,
            folder,
            ext,
            sizeBytes: stat.size,
            previewUrl: encodedUrlBase,
            downloadUrl: `${encodedUrlBase}?download=1`,
          });
        }
      };

      walk(appDir);
    }

    return {
      ...appDef,
      guides,
      packs,
      files,
    };
  });
}
