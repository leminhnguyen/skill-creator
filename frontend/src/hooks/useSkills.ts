import { useEffect, useState, useCallback } from 'react'
import type { SkillMeta, SkillDetail } from '../types'

export function useSkills() {
  const [skills, setSkills] = useState<SkillMeta[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = useCallback(async () => {
    try {
      const res = await fetch('/api/skills')
      const data = await res.json()
      setSkills(data)
    } catch (e) {
      console.error('Failed to fetch skills', e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { skills, loading, refetch }
}

export async function fetchSkillDetail(name: string): Promise<SkillDetail | null> {
  try {
    const res = await fetch(`/api/skills/${name}`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function deleteSkill(name: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/skills/${name}`, { method: 'DELETE' })
    return res.ok
  } catch {
    return false
  }
}
