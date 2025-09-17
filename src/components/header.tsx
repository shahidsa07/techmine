import Link from 'next/link';
import { MountainIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-4 md:px-6 bg-transparent text-white">
      <Link href="/" className="flex items-center gap-2" prefetch={false}>
        <MountainIcon className="h-6 w-6" />
        <span className="text-lg font-semibold">MotionMaster</span>
      </Link>
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
        <Link href="#" className="hover:underline hover:underline-offset-4" prefetch={false}>
          Products
        </Link>
        <Link href="#" className="hover:underline hover:underline-offset-4" prefetch={false}>
          Career
        </Link>
        <Link href="#" className="hover:underline hover:underline-offset-4" prefetch={false}>
          News
        </Link>
        <Link href="#" className="hover:underline hover:underline-offset-4" prefetch={false}>
          Catalogs
        </Link>
      </nav>
      <Button variant="ghost" size="icon" className="md:hidden">
        <MenuIcon className="h-6 w-6" />
        <span className="sr-only">Toggle navigation menu</span>
      </Button>
    </header>
  );
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
