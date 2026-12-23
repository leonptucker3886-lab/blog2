import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'LeonLink Blog',
  description: 'Articles and guides from LeonLink.',
};

export default function HomePage() {
  return (
    <main className="bg-white text-gray-900">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">LeonLink Blog</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Ideas, guides, and updates from LeonLink.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">
          This is the blog of{' '}
          <a
            href="https://www.leonlink.net"
            className="font-medium text-gray-900 underline underline-offset-2 hover:text-gray-600"
          >
            leonlink.net
          </a>
          . It is a small, separate site for long-form articles: practical guides, tips, and
          product updates. New posts are added over time, so check back often.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
          >
            Read the blog →
          </Link>
          <a
            href="https://www.leonlink.net"
            className="inline-flex items-center rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
          >
            Visit leonlink.net
          </a>
        </div>
      </section>
    </main>
  );
}
