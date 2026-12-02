import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowDownToLine, ArrowUpRight, BriefcaseBusiness, Clock3, Layers3, Mail, Stethoscope } from 'lucide-react';
import { HeaderNav } from '../../../src/components/HeaderNav';
import { Footer } from '../../../src/components/Footer';
import { DownloadGate } from './DownloadGate';

export const metadata: Metadata = {
  title: 'MedSmart Connext | Case Study',
  description: 'A project overview of MedSmart Connext, a healthcare staffing experience, with the full case study available as a PDF.',
};

const projectFacts = [
  { icon: Stethoscope, label: 'Industry', value: 'Healthcare staffing' },
  { icon: BriefcaseBusiness, label: 'Role', value: 'UI/UX design & development' },
  { icon: Clock3, label: 'Engagement', value: '2022–2023' },
  { icon: Layers3, label: 'Tools', value: 'Adobe XD · React · Next.js · Builder.io' },
];

export default function MedSmartConnextCaseStudy() {
  return (
    <div className="min-h-screen bg-obsidian text-zinc-100 antialiased">
      <HeaderNav activeSection="case-study" />
      <main className="relative z-10 px-4 pb-24 pt-32 sm:px-6 lg:px-12">
        <article className="mx-auto max-w-5xl">
          <Link href="/#missions" className="mb-12 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-cyan-accent">
            <ArrowLeft className="h-4 w-4" /> Back to selected work
          </Link>

          <header id="top" className="mb-12 border-b border-white/10 pb-12">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-widest">
              <span className="cyan-badge rounded-full px-3 py-1">Case study 02</span>
              <span className="text-zinc-500">Healthcare · Product experience</span>
            </div>
            <h1 className="max-w-4xl text-4xl font-light tracking-tight text-white sm:text-6xl lg:text-7xl">
              MedSmart <span className="font-serif italic text-zinc-400">Connext</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
              A healthcare staffing platform experience shaped around clear, usable workflows across desktop and responsive web.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#download" className="inline-flex items-center gap-2 rounded-full bg-cyan-accent px-5 py-3 text-sm font-semibold text-obsidian transition hover:bg-white">
                Get the full case study <ArrowDownToLine className="h-4 w-4" />
              </a>
              <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-zinc-200 transition hover:border-cyan-accent hover:text-white">
                Discuss a project <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </header>

          <section aria-label="Project details" className="mb-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {projectFacts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-charcoal p-5 sm:p-6">
                <Icon className="mb-4 h-4 w-4 text-cyan-accent" />
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{label}</div>
                <div className="mt-2 text-sm leading-relaxed text-zinc-200">{value}</div>
              </div>
            ))}
          </section>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_250px]">
            <div className="space-y-12">
              <section>
                <p className="mb-3 text-xs font-mono uppercase tracking-widest text-cyan-accent">01 / Project overview</p>
                <h2 className="mb-4 text-2xl font-medium text-white sm:text-3xl">Designing for high-trust healthcare workflows</h2>
                <p className="max-w-3xl leading-8 text-zinc-300">
                  MedSmart Connext is presented here as a healthcare staffing platform project. The work covered UI/UX design and development, with the goal of making key web workflows easier to understand and use across screen sizes. The detailed project narrative and visuals are provided in the downloadable case study below.
                </p>
              </section>
              <section className="rounded-2xl border border-white/10 bg-surface/50 p-6 sm:p-8">
                <p className="mb-3 text-xs font-mono uppercase tracking-widest text-cyan-accent">02 / Scope of work</p>
                <h2 className="mb-5 text-2xl font-medium text-white">From interface design to implementation</h2>
                <p className="leading-8 text-zinc-300">
                  The project combined interface design with frontend development. The listed toolset includes Adobe XD, React, Next.js, and Builder.io. This page keeps the public summary focused on confirmed project details; the full PDF contains the case study material prepared for sharing.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Adobe XD', 'React', 'Next.js', 'Builder.io'].map((tag) => <span key={tag} className="rounded-lg border border-white/10 bg-obsidian px-3 py-2 text-xs font-mono text-zinc-300">{tag}</span>)}
                </div>
              </section>
              <section>
                <p className="mb-3 text-xs font-mono uppercase tracking-widest text-cyan-accent">03 / Full document</p>
                <h2 className="mb-4 text-2xl font-medium text-white sm:text-3xl">Explore the case study PDF</h2>
                <p className="mb-7 max-w-3xl leading-8 text-zinc-300">
                  The PDF includes the original case study presentation. Enter your email to unlock the download on this device. Your address is not submitted or stored by this static website.
                </p>
                <div id="download"><DownloadGate /></div>
              </section>
            </div>

            <aside className="h-fit rounded-2xl border border-white/10 bg-charcoal p-5 lg:sticky lg:top-28">
              <p className="mb-4 text-[10px] font-mono uppercase tracking-widest text-zinc-500">On this page</p>
              <nav className="flex flex-col gap-3 text-sm text-zinc-400">
                <a className="hover:text-cyan-accent" href="#top">Project overview</a>
                <a className="hover:text-cyan-accent" href="#download">Download case study</a>
                <Link className="hover:text-cyan-accent" href="/#missions">More selected work</Link>
              </nav>
              <div className="mt-6 border-t border-white/10 pt-5">
                <Link href="/#contact" className="inline-flex items-center gap-2 text-xs text-cyan-accent hover:text-white"><Mail className="h-3.5 w-3.5" /> Get in touch</Link>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
