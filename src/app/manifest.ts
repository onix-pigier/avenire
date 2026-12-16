import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest { return { name: 'AVENI-RE, le réassureur de proximité', short_name: 'AVENI-RE', start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#0c2f70', icons: [{ src: '/marque/icone-512.png', sizes: '512x512', type: 'image/png' }] }; }
