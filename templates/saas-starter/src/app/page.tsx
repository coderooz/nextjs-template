import React from 'react';

export default function SaaSPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800 mb-4">
          Next.js 16 • React 19 • SaaS Platform
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Build and scale your next SaaS product
        </h1>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
          Equipped with App Router architecture, subscription billing webhooks, authentication boundaries, and modular component support.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="/dashboard"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500"
          >
            Go to Dashboard
          </a>
          <a
            href="/pricing"
            className="rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            View Pricing
          </a>
        </div>
      </div>
    </div>
  );
}
