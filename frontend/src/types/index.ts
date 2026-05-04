export interface SkillMeta {
  name: string
  description: string
  display_name?: string
  short_description?: string
  default_prompt?: string
  brand_color?: string
}

export interface FileNode {
  name: string
  path: string
  type: 'file' | 'directory'
  content?: string
  children?: FileNode[]
}

export interface SkillDetail {
  meta: SkillMeta
  tree: FileNode
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  skillEvent?: SkillEvent
  isStreaming?: boolean
}

export interface SkillEvent {
  type: 'skill_created' | 'skill_updated'
  name: string
  summary: string
}

export type ChatMode = 'create' | 'edit' | 'use'

export interface MentionInfo {
  skill: string
  mode: ChatMode
}
