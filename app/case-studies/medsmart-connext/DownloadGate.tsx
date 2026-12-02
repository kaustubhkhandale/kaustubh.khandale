'use client';

import { useState } from 'react';
import { ArrowDownToLine, Check, LockKeyhole } from 'lucide-react';

// Relative from /case-studies/medsmart-connext/ so it also works when GitHub
// Pages serves the site below a repository base path.
const pdfPath = '../../case-studies/medsmart-connext-case-study.pdf';

export function DownloadGate() {
  const [email, setEmail] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData();
    formData.append('access_key', '1c57a4fc-ab59-454d-8ab6-0e00016d10ec');
    formData.append('email', email);
    formData.append('subject', 'MedSmart Connext case study download request');
    formData.append('from_name', 'Portfolio case study download');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'We could not submit your email. Please try again.');
      }

      setUnlocked(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-surface/70 p-5 sm:p-7">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-accent/20 bg-cyan-accent/10 text-cyan-accent">
          {unlocked ? <Check className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />}
        </div>
        <div>
          <h3 className="font-medium text-white">{unlocked ? 'Your download is ready' : 'Get the complete PDF'}</h3>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{unlocked ? 'Thanks for your interest. The case study is ready to download.' : 'Share an email address to unlock the original case study file.'}</p>
        </div>
      </div>

      {!unlocked ? (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="case-study-email">Email address</label>
          <input
            id="case-study-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-cyan-accent focus:outline-none"
          />
          <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-obsidian transition hover:bg-cyan-accent disabled:cursor-wait disabled:opacity-60">
            {isSubmitting ? 'Submitting…' : 'Submit & unlock'} {!isSubmitting && <ArrowDownToLine className="h-4 w-4" />}
          </button>
        </form>
      ) : (
        <a href={pdfPath} download="MedSmart-Connext-Case-Study-Kaustubh-Khandale.pdf" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-accent px-5 py-3 text-sm font-semibold text-obsidian transition hover:bg-white">
          Download case study <ArrowDownToLine className="h-4 w-4" />
        </a>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <p aria-live="polite" className="mt-4 text-xs leading-relaxed text-zinc-500">
        Your email is submitted through Web3Forms so the case study request can be recorded. The PDF unlocks after successful submission.
      </p>
    </div>
  );
}
