import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: {
    default: 'LeonLink Blog',
    template: '%s | LeonLink Blog',
  },
  description: 'Articles and guides from LeonLink.',
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <a
              href="https://www.leonlink.net"
              className="text-lg font-bold tracking-tight text-gray-900"
            >
              LeonLink
            </a>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <a href="https://www.leonlink.net" className="text-gray-600 transition hover:text-gray-900">
                Home
              </a>
              <Link href="/blog" className="text-gray-900 transition hover:text-gray-600">
                Blog
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-gray-200 bg-gray-50">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>© {new Date().getFullYear()} LeonLink. All rights reserved.</p>
            <nav className="flex items-center gap-4">
              <a href="https://www.leonlink.net" className="transition hover:text-gray-900">
                leonlink.net
              </a>
              <Link href="/blog" className="transition hover:text-gray-900">
                Blog
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
