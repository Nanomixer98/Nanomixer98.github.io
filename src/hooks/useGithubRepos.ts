import { useCallback, useEffect, useState } from 'react'
import { githubConfig } from '../data/portfolioData'
import type { GithubRepo } from '../types'

export default function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${githubConfig.username}/repos?per_page=100&sort=updated`
        )
        if (!res.ok) throw new Error('Failed to fetch repos')

        const data = await res.json()

        const filtered = data
          .filter((repo: GithubRepo) => {
            if (githubConfig.exclude.archived && repo.archived) return false
            if (githubConfig.exclude.forks && repo.fork) return false
            if (githubConfig.exclude.projects.includes(repo.name)) return false
            return true
          })
          .sort((a: GithubRepo, b: GithubRepo) => b.stargazers_count - a.stargazers_count)

        setRepos(filtered)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [attempt])

  const retry = useCallback(() => {
    setRepos([])
    setError(null)
    setLoading(true)
    setAttempt((value) => value + 1)
  }, [])

  return { repos, loading, error, retry }
}
