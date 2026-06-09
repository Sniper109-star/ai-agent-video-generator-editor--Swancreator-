'use client'

import { useEditorStore } from '@/stores/editor-store'
import { Send, Sparkles, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export function AiToolsPanel() {
  const { aiAgents, aiPrompt, setAiPrompt, aiGeneratedClips, addAiGeneratedClip } = useEditorStore()
  const [selectedAgent, setSelectedAgent] = useState(aiAgents[0]?.id || '')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!aiPrompt.trim()) return
    setIsGenerating(true)
    
    setTimeout(() => {
      const newClip = {
        id: `ai-${Date.now()}`,
        name: aiPrompt.substring(0, 30),
        duration: 5,
        startTime: 0,
        endTime: 5,
        src: '/generated-video.mp4',
        type: 'video' as const,
        transformations: { x: 0, y: 0, scale: 100, rotation: 0, opacity: 100 },
        effects: [],
        filters: { brightness: 0, contrast: 0, saturation: 0, hue: 0 }
      }
      addAiGeneratedClip(newClip)
      setAiPrompt('')
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="text-purple-500" />
        <h2 className="font-semibold text-lg">AI Generator</h2>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Select AI Model</label>
        <select
          value={selectedAgent}
          onChange={(e) => setSelectedAgent(e.target.value)}
          className="w-full px-3 py-2 bg-neutral-800 rounded"
        >
          {aiAgents.map(agent => (
            <option key={agent.id} value={agent.id}>{agent.name}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Prompt</label>
        <textarea
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          placeholder="Describe the video you want to generate..."
          className="w-full h-24 px-3 py-2 bg-neutral-800 rounded resize-none"
        />
        <button
          onClick={handleGenerate}
          disabled={!aiPrompt.trim() || isGenerating}
          className="w-full px-4 py-2 bg-purple-600 rounded flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? <RefreshCw className="animate-spin" size={16} /> : <Send size={16} />}
          {isGenerating ? 'Generating...' : 'Generate Video'}
        </button>
      </div>

      {aiGeneratedClips.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium">Generated Videos</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {aiGeneratedClips.map(clip => (
              <div key={clip.id} className="p-2 bg-neutral-800 rounded">
                <p className="text-sm truncate">{clip.name}</p>
                <p className="text-xs text-neutral-400">Duration: {clip.duration}s</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}