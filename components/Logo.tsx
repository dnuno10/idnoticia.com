import Link from 'next/link';
import Image from 'next/image';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-white" aria-label="AI Noticia inicio">
      <Image src="/images/logo-ai-noticia.png" alt="AI Noticia" width={180} height={32} priority />
    </Link>
  );
}
