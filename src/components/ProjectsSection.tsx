import { Fragment, useEffect, useState } from 'react';
import {
  ARCH_STACK,
  FEDERATED_NODE,
  GITHUB_URL,
  VERIFIED_REPOS,
  type ArchNodeKey,
  type RepoItem,
} from '../data/portfolioData';

type RepoFilter = 'original' | 'all';

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  fork: boolean;
}

export function ProjectsSection() {
  const [selectedArchKey, setSelectedArchKey] = useState<ArchNodeKey>('contracts');
  const [repos, setRepos] = useState<RepoItem[]>(VERIFIED_REPOS);
  const [repoFilter, setRepoFilter] = useState<RepoFilter>('original');
  const [repoLimit, setRepoLimit] = useState<number>(6);
  const [syncStatus, setSyncStatus] = useState<string>(
    'Showing verified repositories for github.com/niNja2910'
  );

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/niNja2910/repos?sort=updated&per_page=20', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: unknown) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: RepoItem[] = (data as GitHubApiRepo[]).map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            updated_at: r.updated_at || '',
            html_url: r.html_url,
            fork: Boolean(r.fork),
          }));
          setRepos(mapped);
          setSyncStatus('Live synced with GitHub API · github.com/niNja2910');
        }
      })
      .catch(() => {
        // Gracefully keep verified cached repositories
      });

    return () => controller.abort();
  }, []);

  const allArchNodes = [...ARCH_STACK, FEDERATED_NODE];
  const activeArch =
    allArchNodes.find((n) => n.key === selectedArchKey) ?? ARCH_STACK[3];

  const filteredRepos =
    repoFilter === 'original' ? repos.filter((r) => !r.fork) : repos;
  const shownRepos = filteredRepos.slice(0, repoLimit);

  return (
    <section
      id="projects"
      className="border-b border-dark-outline-variant bg-dark-surface-container-low py-16 lg:py-section"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-16 px-4 sm:px-6 lg:px-gutter-lg">
        <div className="flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase text-dark-secondary">
            04 — The Builder&apos;s Lab
          </span>
          <h2 className="font-display text-display-lg text-dark-on-surface-bright">
            TECHNICAL ARCHITECTURE &amp; CODE.
          </h2>
        </div>

        {/* Flagship Project: Blockchain-Based Healthcare Record Management */}
        <div className="grid grid-cols-1 items-start gap-8 rounded-md border border-dark-outline-variant bg-dark-surface p-5 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <span className="font-label text-label-sm uppercase text-dark-secondary">
              Flagship Project · 2025
            </span>
            <h3 className="font-display text-headline-lg text-balance text-dark-on-surface-bright">
              BLOCKCHAIN-BASED HEALTHCARE RECORD MANAGEMENT
            </h3>
            <p className="font-label text-label-sm uppercase text-dark-on-surface-variant">
              Government College of Engineering and Ceramic Technology
            </p>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-dark-on-surface">
              <li className="flex items-start gap-2">
                <span className="text-dark-secondary">—</span>
                <span>Designed a blockchain-based healthcare record management system.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-dark-secondary">—</span>
                <span>Engineered smart contracts for electronic health record management.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-dark-secondary">—</span>
                <span>Used permission-based blockchain architecture for privacy and integrity.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-dark-secondary">—</span>
                <span>Enabled secure healthcare records for a federated learning system.</span>
              </li>
            </ul>

            {/* Interactive Component Spec Box */}
            <div className="mt-2 flex flex-col gap-3 rounded-sm border border-dark-secondary bg-dark-surface-container-low p-5">
              <span className="font-label text-label-lg uppercase text-dark-secondary">
                {activeArch.title}
              </span>
              <div className="flex flex-col gap-2 font-body text-body-md text-dark-on-surface">
                <p>
                  <strong className="text-dark-on-surface-bright">Role:</strong>{' '}
                  {activeArch.what}
                </p>
                <p>
                  <strong className="text-dark-on-surface-bright">
                    Why required:
                  </strong>{' '}
                  {activeArch.why}
                </p>
                <p>
                  <strong className="text-dark-on-surface-bright">
                    Interaction:
                  </strong>{' '}
                  {activeArch.how}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Architecture Diagram */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
              Interactive Architecture Exhibition (Click Any Layer)
            </span>

            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-4">
              <div className="flex flex-col gap-2 sm:col-span-8">
                {ARCH_STACK.map((node, index) => {
                  const isActive = selectedArchKey === node.key;
                  return (
                    <Fragment key={node.key}>
                      <button
                        type="button"
                        onClick={() => setSelectedArchKey(node.key)}
                        aria-pressed={isActive}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-sm border p-3.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary ${
                          isActive
                            ? 'border-dark-secondary bg-dark-surface-container'
                            : 'border-dark-outline-variant bg-dark-surface-container-low hover:border-dark-secondary'
                        }`}
                      >
                        <span
                          className={`font-label text-label-lg uppercase ${
                            isActive
                              ? 'text-dark-secondary'
                              : 'text-dark-on-surface-bright'
                          }`}
                        >
                          {node.layerLabel}
                        </span>
                        <span
                          className={`font-label text-label-sm ${
                            isActive
                              ? 'text-dark-on-surface-bright'
                              : 'text-dark-on-surface-variant'
                          }`}
                        >
                          {node.subLabel}
                        </span>
                      </button>
                      {index < ARCH_STACK.length - 1 && (
                        <div
                          className="flex justify-center font-label text-label-sm text-dark-on-surface-variant"
                          aria-hidden="true"
                        >
                          ↓
                        </div>
                      )}
                    </Fragment>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 border-t border-dashed border-dark-outline pt-4 sm:col-span-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <span className="font-label text-label-sm uppercase text-dark-tertiary">
                  Connected System
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArchKey(FEDERATED_NODE.key)}
                  aria-pressed={selectedArchKey === FEDERATED_NODE.key}
                  className={`flex cursor-pointer flex-col gap-2 rounded-sm border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-tertiary ${
                    selectedArchKey === FEDERATED_NODE.key
                      ? 'border-dark-tertiary bg-dark-surface-container'
                      : 'border-dark-tertiary/60 bg-dark-surface-container-low hover:border-dark-tertiary'
                  }`}
                >
                  <span className="font-label text-label-lg uppercase text-dark-tertiary">
                    {FEDERATED_NODE.layerLabel}
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant">
                    {FEDERATED_NODE.subLabel}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Archive: Repository Explorer */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-dark-outline-variant pb-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-dark-secondary">
                GitHub Archive · @niNja2910
              </span>
              <h3 className="font-headline text-headline-lg text-dark-on-surface-bright">
                REPOSITORY EXPLORER
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setRepoFilter('original')}
                className={`cursor-pointer rounded-sm px-3 py-1.5 font-label text-label-sm uppercase transition-colors whitespace-nowrap shrink-0 ${
                  repoFilter === 'original'
                    ? 'bg-dark-secondary text-dark-on-secondary'
                    : 'border border-dark-outline bg-dark-surface text-dark-on-surface-variant hover:border-dark-secondary'
                }`}
              >
                Original Projects
              </button>
              <button
                type="button"
                onClick={() => setRepoFilter('all')}
                className={`cursor-pointer rounded-sm px-3 py-1.5 font-label text-label-sm uppercase transition-colors whitespace-nowrap shrink-0 ${
                  repoFilter === 'all'
                    ? 'bg-dark-secondary text-dark-on-secondary'
                    : 'border border-dark-outline bg-dark-surface text-dark-on-surface-variant hover:border-dark-secondary'
                }`}
              >
                All Repositories
              </button>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-dark-outline px-4 py-1.5 font-label text-label-sm uppercase text-dark-on-surface-bright transition-colors hover:border-dark-primary hover:text-dark-primary whitespace-nowrap shrink-0"
              >
                Explore the GitHub →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shownRepos.map((repo) => (
              <a
                key={repo.html_url}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 rounded-sm border border-dark-outline-variant bg-dark-surface p-5 transition-colors hover:border-dark-secondary"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 font-label text-label-sm uppercase">
                    <span
                      className={
                        repo.fork
                          ? 'text-dark-on-surface-variant'
                          : 'text-dark-secondary'
                      }
                    >
                      {repo.fork ? 'Fork' : 'Original'}
                    </span>
                    <span className="text-dark-on-surface-variant">
                      {repo.language || '—'}
                    </span>
                  </div>
                  <h4 className="font-title text-title-lg text-dark-on-surface-bright transition-colors group-hover:text-dark-secondary">
                    {repo.name}
                  </h4>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {repo.description || 'Repository on GitHub'}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-dark-outline-variant pt-3 font-label text-label-sm tabular-nums text-dark-on-surface-variant">
                  <span>
                    ★ {repo.stars} · ⑂ {repo.forks}
                  </span>
                  <span>{(repo.updated_at || '').slice(0, 10)}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-label text-label-sm text-dark-on-surface-variant">
              {syncStatus}
            </span>
            {filteredRepos.length > 6 && (
              <button
                type="button"
                onClick={() => setRepoLimit((prev) => (prev === 6 ? 20 : 6))}
                className="cursor-pointer font-label text-label-sm uppercase text-dark-secondary transition-colors hover:text-dark-on-surface-bright whitespace-nowrap"
              >
                {repoLimit === 6
                  ? 'Show All Repositories ↓'
                  : 'Show Curated Top 6 ↑'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
