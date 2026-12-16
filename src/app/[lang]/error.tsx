'use client';
import { useEffect } from 'react';
import { Etat } from '@/components/Etat';
import { BoutonAction } from '@/components/ui';
import { useLangue } from '@/i18n/Contexte';
export default function Erreur({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLangue();
  useEffect(() => console.error(error), [error]);
  return <Etat quoi="erreur" code={500} action={<BoutonAction onClick={reset}>{t.etats.reessayer}</BoutonAction>} />;
}
