'use client'

import { useEditorStore } from '@/stores/editor-store'
import { X } from 'lucide-react'

interface FaceEditorModalProps {
  open: boolean
  onClose: () => void
}

export function FaceEditorModal({ open, onClose }: FaceEditorModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-neutral-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <h2 className="text-xl font-semibold">Face Editor</h2>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-neutral-800"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="aspect-video bg-neutral-950 rounded-lg mb-4 relative overflow-hidden">
              <video className="w-full h-full object-cover" muted />
              <FaceOverlayControls />
            </div>
          </div>

          <div className="space-y-4">
            <FaceControls />
          </div>
        </div>

        <div className="p-4 border-t border-neutral-800 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-neutral-800 hover:bg-neutral-700"
          >
            Cancel
          </button>
          <button className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700">
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  )
}

function FaceOverlayControls() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/4 left-1/3 w-1/6 h-1/2 border-2 border-pink-500 rounded-full opacity-50" />
      <div className="absolute top-1/3 left-1/3 w-1/6 h-1/6 border-2 border-blue-500 rounded-full opacity-50" />
      <div className="absolute top-1/2 left-2/3 w-1/6 h-1/6 border-2 border-blue-500 rounded-full opacity-50" />
    </div>
  )
}

function FaceControls() {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Expression</label>
        <select className="w-full px-3 py-2 bg-neutral-800 rounded">
          <option>Neutral</option>
          <option>Smile</option>
          <option>Surprised</option>
          <option>Sad</option>
          <option>Angry</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Age Adjustment</label>
        <input type="range" min="-50" max="50" defaultValue="0" className="w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Gender Swap</label>
        <input type="checkbox" className="rounded" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Skin Smoothing</label>
        <input type="range" min="0" max="100" defaultValue="0" className="w-full" />
      </div>
    </div>
  )
}