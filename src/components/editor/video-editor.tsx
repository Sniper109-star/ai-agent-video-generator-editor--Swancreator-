'use client'

import { useState, useRef, useEffect } from 'react'
import { useEditorStore } from '@/stores/editor-store'
import { Timeline } from '@/components/editor/timeline'
import { Preview } from '@/components/editor/preview'
import { Inspector } from '@/components/editor/inspector'
import { AiToolsPanel } from '@/components/editor/ai-tools-panel'
import { Toolbar } from '@/components/editor/toolbar'
import { CanvasOverlay } from '@/components/editor/canvas-overlay'

export function VideoEditor() {
  const { activePanel, setTool, selectedTool, setPanel } = useEditorStore()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (selectedTool === 'ai-generate') setPanel('ai-tools')
    if (selectedTool === 'face-editor') setPanel('ai-tools')
    if (selectedTool === 'body-editor') setPanel('ai-tools')
  }, [selectedTool, setPanel])

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-neutral-100">
      <header className="h-14 border-b border-neutral-800 flex items-center px-4 bg-neutral-900">
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          AI Video Studio
        </h1>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <main className="flex-1 flex flex-col p-2 md:p-4 gap-2 md:gap-4">
          <Toolbar />
          <div className="flex-1 relative bg-black rounded-lg overflow-hidden">
            <Preview />
            <CanvasOverlay />
          </div>
          <Timeline />
        </main>

        <aside className={`
          ${isMobile ? 'h-64' : 'w-80'} 
          border-t md:border-t-0 md:border-l border-neutral-800 
          bg-neutral-900 overflow-y-auto
        `}>
          {activePanel === 'inspector' && <Inspector />}
          {activePanel === 'ai-tools' && <AiToolsPanel />}
        </aside>
      </div>
    </div>
  )
}