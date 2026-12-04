import React from 'react';
import { Terminal, ArrowLeft } from 'lucide-react';

interface NotFoundTerminalProps {
  pathname: string;
}

export default function NotFoundTerminal({ pathname }: NotFoundTerminalProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-5 py-16 text-ink">
      <div className="editorial-card w-full max-w-xl overflow-hidden rounded-surface border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-bg/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>router.py</span>
          </div>
          <span className="font-mono text-xs text-muted">HTTP 404</span>
        </div>

        <div className="p-6 sm:p-8 space-y-5 font-mono">
          <div className="space-y-2">
            <p className="text-xs text-accent font-semibold">
              $ curl -I https://hirva-portfolio.vercel.app{pathname}
            </p>
            <h1 className="font-heading text-2xl font-semibold text-ink">
              HTTP 404: route not found
            </h1>
            <p className="text-xs text-muted leading-relaxed">
              The path <code className="text-ink">{pathname}</code> does not exist on this server.
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block h-3.5 w-1.5 bg-accent align-middle animate-pulse"
              />
            </p>
          </div>

          <pre className="rounded-control border border-line bg-bg p-4 text-xs text-ink overflow-x-auto">
{`{
  "detail": "Not Found",
  "path": "${pathname}",
  "available_routes": ["/"]
}`}
          </pre>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-control bg-accent px-4 py-2 font-sans text-xs font-semibold text-accent-ink hover:opacity-95 active:scale-[0.97]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back home</span>
          </a>
        </div>
      </div>
    </main>
  );
}
