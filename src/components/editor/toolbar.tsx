'use client'

import { useEditorStore } from '@/stores/editor-store'
import { Play, Pause, Scissors, Split, Crop, Type, Bot, Download, Undo, Redo } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Toolbar() {
  const { isPlaying, setPlaying, selectedTool, setTool, zoom, setZoom, exportSettings, updateExportSettings } = useEditorStore()

  const tools = [
    { id: 'select', label: 'Select', icon: null },
    { id: 'trim', label: 'Trim', icon: Scissors },
    { id: 'split', label: 'Split', icon: Split },
    { id: 'crop', label: 'Crop', icon: Crop },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'ai-generate', label: 'AI Generate', icon: Bot },
    { id: 'face-editor', label: 'Face Editor', icon: Bot },
    { id: 'body-editor', label: 'Body Editor', icon: Bot },
  ]

  return (
    <div className="flex items-center justify-between p-2 bg-neutral-900 rounded-lg">
      <div className="flex items-center gap-1">
        <button
          onClick={() => setPlaying(!isPlaying)}
          className="p-2 rounded hover:bg-neutral-800 transition-colors"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <div className="w-px h-6 bg-neutral-700 mx-1" />
        <button className="p-2 rounded hover:bg-neutral-800 transition-colors" title="Undo">
          <Undo size={18} />
        </button>
        <button className="p-2 rounded hover:bg-neutral-800 transition-colors" title="Redo">
          <Redo size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1">
        {tools.map((tool) => {
          const Icon = tool.icon
          return (
            <button
              key={tool.id}
              onClick={() => setTool(tool.id as any)}
              className={cn(
                "px-3 py-1.5 rounded text-sm flex items-center gap-1.5 transition-colors",
                selectedTool === tool.id
                  ? "bg-purple-600 text-white"
                  : "hover:bg-neutral-800"
              )}
            >
              {Icon && <Icon size={16} />}
              <span className="hidden sm:inline">{tool.label}</span>
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-neutral-800 rounded px-2 py-1">
          <button onClick={() => setZoom(Math.max(0.25, zoom - 0.25))} className="p-1">-</button>
          <span className="text-xs w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(Math.min(4, zoom + 0.25))} className="p-1">+</button>
        </div>
        <select
          value={exportSettings.resolution}
          onChange={(e) => updateExportSettings({ resolution: e.target.value as any })}
          className="px-2 py-1 bg-neutral-800 rounded text-sm"
        >
          <option value="4k">4K</option>
          <option value="1080p">1080p</option>
          <option value="720p">720p</option>
          <option value="480p">480p</option>
        </select>
        <button className="px-3 py-1.5 bg-purple-600 rounded flex items-center gap-1.5 hover:bg-purple-700 transition-colors">
          <Download size={16} />
          <span>Export</span>
        </button>
      </div>
    </div>
  )
}