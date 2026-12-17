import type { ReactNode } from 'react';
import { PropositionLangue } from '@/components/PropositionLangue';

export default function LayoutSite({ children }: { children: ReactNode }) { return <>{children}<PropositionLangue /></>; }
