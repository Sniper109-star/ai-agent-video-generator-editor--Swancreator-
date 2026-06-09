'use client'

import { useEditorStore, VideoClip } from '@/stores/editor-store'
import { GripVertical, Volume2, Type } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Timeline() {
  const { clips, duration, currentTime, setCurrentTime, zoom, selectedClipId, setSelectedClip } = useEditorStore()

  const pixelsPerSecond = 100 * zoom
  const timelineWidth = duration * pixelsPerSecond

  return (
    <div className="bg-neutral-900 rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">Timeline</span>
        <span className="text-xs text-neutral-400">{formatTime(currentTime)} / {formatTime(duration)}</span>
      </div>
      
      <div className="relative h-20 bg-neutral-950 rounded overflow-x-auto">
        <div className="relative h-full" style={{ width: `${timelineWidth}px`, minWidth: '100%' }}>
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-purple-500 z-10 pointer-events-none"
            style={{ left: `${currentTime * pixelsPerSecond}px` }}
          />
          
          {clips.map((clip) => (
            <div
              key={clip.id}
              className={cn(
                "absolute top-2 h-12 bg-neutral-800 rounded border-2 cursor-pointer transition-all",
                selectedClipId === clip.id ? "border-purple-500" : "border-neutral-700 hover:border-neutral-600"
              )}
              style={{
                left: `${clip.startTime * pixelsPerSecond}px`,
                width: `${clip.duration * pixelsPerSecond}px`
              }}
              onClick={() => setSelectedClip(clip.id)}
            >
              <div className="flex items-center justify-between h-full px-2">
                <span className="text-xs truncate">{clip.name}</span>
                {clip.type === 'audio' && <Volume2 size={12} className="text-neutral-400" />}
                {clip.type === 'text' && <Type size={12} className="text-neutral-400" />}
              </div>
              <GripVertical size={12} className="absolute right-1 top-1/2 -translate-y-1/2 text-neutral-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}