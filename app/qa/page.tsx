import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { isQaAuthenticated } from '@/lib/qa/auth';
import { buildQaCatalog } from '@/lib/qa/catalog';
import QaPortalClient from '@/components/qa/QaPortalClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Remote QA Vault | Ibis Labs LLC',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function QaVaultPage() {
  const cookieStore = await cookies();
  const unlocked = isQaAuthenticated(cookieStore);
  const initialApps = unlocked ? buildQaCatalog() : null;

  return (
    <QaPortalClient
      initiallyUnlocked={unlocked}
      initialApps={initialApps}
    />
  );
}
