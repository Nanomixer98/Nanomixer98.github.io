import { ExternalLink, GitFork, RefreshCw, Star } from 'lucide-react'
import { githubConfig } from '../data/portfolioData'
import { trackEvent } from '../hooks/useAnalytics'
import useGithubRepos from '../hooks/useGithubRepos'
import { useLanguage } from '../hooks/useLanguage'
import type { GithubRepo } from '../types'
import SectionHeading from './ui/SectionHeading'

const langColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Vue: '#41b883',
  PHP: '#4F5D95',
  Java: '#b07219',
  Shell: '#89e051',
}

function ProjectCard({ repo }: { repo: GithubRepo }) {
  const { t } = useLanguage()
  const hasPages = githubConfig.githubPages.includes(repo.name)
  const pagesUrl = `https://${githubConfig.username}.github.io/${repo.name}`

  return (
    <article className="nb-card flex h-full flex-col p-6 transition-[box-shadow] duration-150 hover:shadow-[6px_6px_0_0_var(--shadow)]">
      <div className="flex-1">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('project-click', { repo: repo.name })}
              className="inline-block py-1 underline-offset-4 transition-colors duration-150 hover:underline"
            >
              {repo.name}
            </a>
          </h3>
          {hasPages && (
            <a
              href={pagesUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('project-demo-click', { repo: repo.name })}
              className="nb-icon-button shrink-0"
              aria-label={t('projects.demo')}
              title={t('projects.demo')}
            >
              <ExternalLink size={16} strokeWidth={1.75} />
            </a>
          )}
        </div>

        {repo.description && (
          <p className="line-clamp-2 text-sm leading-relaxed text-[var(--ink-soft)]">
            {repo.description}
          </p>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-[var(--line)] pt-4 text-xs font-medium text-[var(--ink-muted)]">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[3px] border border-[var(--line)]"
              style={{ backgroundColor: langColors[repo.language] || '#8b8b8b' }}
            />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Star size={14} strokeWidth={1.75} />
            {repo.stargazers_count}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <GitFork size={14} strokeWidth={1.75} />
            {repo.forks_count}
          </span>
        )}
      </div>
    </article>
  )
}

function ProjectSkeletons() {
  const { t } = useLanguage()

  return (
    <div aria-busy="true" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">{t('projects.loading')}</span>
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} aria-hidden="true" className="nb-card p-6">
          <div className="h-5 w-2/3 rounded-md border-2 border-[var(--line)] bg-[var(--raised)]" />
          <div className="mt-4 h-4 w-full rounded-md bg-[var(--raised)]" />
          <div className="mt-2 h-4 w-4/5 rounded-md bg-[var(--raised)]" />
          <div className="mt-8 flex gap-4 border-t-2 border-[var(--line)] pt-4">
            <div className="h-3 w-16 rounded-sm bg-[var(--raised)]" />
            <div className="h-3 w-10 rounded-sm bg-[var(--raised)]" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Projects() {
  const { repos, loading, error, retry } = useGithubRepos()
  const { t } = useLanguage()

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          number="03"
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        {loading && <ProjectSkeletons />}

        {error && (
          <div className="nb-card max-w-2xl p-6 md:p-8">
            <p role="alert" className="text-sm font-medium">
              {t('projects.error')}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={retry}
                className="nb-button nb-button-primary"
                data-cuelume-press
                data-cuelume-release
              >
                <RefreshCw size={18} strokeWidth={1.75} />
                {t('projects.retry')}
              </button>
              <a
                href={`https://github.com/${githubConfig.username}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-button nb-button-secondary"
                data-cuelume-press
                data-cuelume-release
              >
                {t('projects.viewAll')}
                <ExternalLink size={18} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="nb-card max-w-2xl p-6 md:p-8">
            <p className="text-sm font-medium">{t('projects.empty')}</p>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.slice(0, 9).map((repo) => (
              <ProjectCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}

        {!loading && !error && repos.length > 9 && (
          <div className="mt-12">
            <a
              href={`https://github.com/${githubConfig.username}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-button nb-button-secondary"
              data-cuelume-press
              data-cuelume-release
            >
              {t('projects.viewAll')}
              <ExternalLink size={16} strokeWidth={1.75} />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
