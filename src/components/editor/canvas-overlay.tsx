'use client'

import { useEditorStore } from '@/stores/editor-store'

export function CanvasOverlay() {
  const { selectedTool } = useEditorStore()

  if (selectedTool === 'face-editor') {
    return (
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-1/6 h-1/2 border-2 border-pink-500 rounded-full opacity-50">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-pink-600 px-2 py-1 rounded text-xs whitespace-nowrap">
            Face Region
          </div>
        </div>
        <div className="absolute top-1/3 left-1/3 w-1/6 h-1/6 border-2 border-blue-500 rounded-full opacity-50">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 px-2 py-1 rounded text-xs whitespace-nowrap">
            Eyes
          </div>
        </div>
      </div>
    )
  }

  if (selectedTool === 'body-editor') {
    return (
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1/2 h-3/4 border-2 border-green-500 rounded-lg opacity-50">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-green-600 px-2 py-1 rounded text-xs whitespace-nowrap">
            Body Region
          </div>
        </div>
        <div className="absolute top-1/3 left-1/3 w-1/6 h-1/6 border-2 border-yellow-500 rounded opacity-50">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-600 px-2 py-1 rounded text-xs whitespace-nowrap">
            Torso
          </div>
        </div>
      </div>
    )
  }

  return null
}