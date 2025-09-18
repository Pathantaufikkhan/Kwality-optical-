import { Eye } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-primary">
      <Eye className="h-7 w-7 text-accent" />
      <span className="text-2xl font-bold font-headline tracking-tight">
        Kwality Optical
      </span>
    </Link>
  );
}
