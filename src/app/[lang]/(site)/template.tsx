import type { ReactNode } from 'react';
/** Fondu de 180 ms entre deux pages, en CSS : voir `.page` dans globals.css. */
export default function Template({ children }: { children: ReactNode }) { return <div className="page">{children}</div>; }
