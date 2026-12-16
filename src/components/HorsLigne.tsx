'use client';
import { useEffect } from 'react';
/** En production, garde la page « hors connexion » dans le navigateur pour l'afficher si le réseau tombe. */
export function HorsLigne() { useEffect(() => { if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => null); }, []); return null; }
