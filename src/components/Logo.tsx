import Image from 'next/image';

/** Logo officiel détouré. Tant que le fichier manque, le nom est écrit. */
export const Logo = ({ src, className = 'h-13' }: { src: string | null; className?: string }) => (src
  ? <Image src={src} alt="AVENI-RE" width={590} height={228} sizes="190px" preload className={`w-auto ${className}`} />
  : <span className="text-2xl font-bold tracking-tight text-bleu">AVENI-RE</span>);
