'use client';

/** Dernier filet : la mise en page elle-même a échoué, peut-être avec sa feuille de style. Tout est donc écrit ici. */
const bouton = { font: 'inherit', fontWeight: 600, border: 0, borderRadius: 99, padding: '16px 28px', background: '#eb6d32', color: '#071d49', cursor: 'pointer' } as const;
export default function ErreurGenerale({ reset }: { reset: () => void }) {
  return (
    <html lang="fr"><head><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Site indisponible | AVENI-RE</title></head>
      <body style={{ margin: 0, padding: 10, boxSizing: 'border-box', minHeight: '100svh', display: 'grid', font: '18px/1.45 "Host Grotesk Variable", system-ui, sans-serif' }}>
        <main style={{ display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 20, padding: '32px 24px', borderRadius: 36, background: '#0c2f70', color: '#fff', textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 'clamp(32px, 5vw, 58px)', lineHeight: 1.03, letterSpacing: '-.04em', fontWeight: 600 }}>Le site n’a pas pu s’afficher</h1>
          <p style={{ margin: 0, maxWidth: '44ch', color: '#d3def4' }}>L’incident vient de notre côté. Réessayez dans un instant.<br /><span lang="en">The site could not be displayed. Please try again.</span></p>
          <button type="button" onClick={reset} style={bouton}>Réessayer</button>
          <p style={{ margin: 0 }}><a href="tel:+2252722229255" style={{ color: '#fff' }}>+225 27 22 22 92 55</a></p>
        </main></body></html>
  );
}
