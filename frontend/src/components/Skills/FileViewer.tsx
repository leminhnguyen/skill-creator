import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { FileNode } from '../../types'

interface Props {
  file: FileNode | null
}

function isMarkdown(name: string) {
  return name.endsWith('.md')
}

function getLanguage(name: string): string {
  if (name.endsWith('.py')) return 'python'
  if (name.endsWith('.yaml') || name.endsWith('.yml')) return 'yaml'
  if (name.endsWith('.sh')) return 'bash'
  if (name.endsWith('.js') || name.endsWith('.ts')) return 'typescript'
  if (name.endsWith('.json')) return 'json'
  return 'text'
}

export default function FileViewer({ file }: Props) {
  if (!file) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
        Select a file to view its content
      </div>
    )
  }

  if (file.type === 'directory') {
    return (
      <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
        Select a file to view its content
      </div>
    )
  }

  const content = file.content || ''

  if (isMarkdown(file.name)) {
    return (
      <div className="h-full flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 shrink-0">
          <span className="text-xs text-zinc-500 font-mono">{file.path}</span>
          <span className="text-xs text-zinc-600 uppercase">markdown</span>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-auto">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 shrink-0">
        <span className="text-xs text-zinc-500 font-mono">{file.path}</span>
        <span className="text-xs text-zinc-600 uppercase">{getLanguage(file.name)}</span>
      </div>
      <pre className="p-4 text-xs text-zinc-300 font-mono leading-relaxed overflow-auto">
        <code>{content}</code>
      </pre>
    </div>
  )
}
