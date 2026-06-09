'use client'

import { X } from 'lucide-react'

interface BodyEditorModalProps {
  open: boolean
  onClose: () => void
}

export function BodyEditorModal({ open, onClose }: BodyEditorModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-neutral-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <h2 className="text-xl font-semibold">Body Editor</h2>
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
              <BodyOverlayControls />
            </div>
          </div>

          <div className="space-y-4">
            <BodyControls />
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

function BodyOverlayControls() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/4 left-1/4 w-1/2 h-3/4 border-2 border-green-500 rounded-lg opacity-50" />
      <div className="absolute top-1/3 left-1/3 w-1/6 h-1/6 border-2 border-yellow-500 rounded opacity-50" />
      <div className="absolute top-5/6 left-1/3 w-1/6 h-1/12 border-2 border-red-500 rounded opacity-50" />
    </div>
  )
}

function BodyControls() {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Pose Transfer</label>
        <select className="w-full px-3 py-2 bg-neutral-800 rounded">
          <option>Select pose template</option>
          <option>Standing</option>
          <option>Sitting</option>
          <option>Walking</option>
          <option>Dancing</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Body Shape</label>
        <input type="range" min="-100" max="100" defaultValue="0" className="w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Clothing Swap</label>
        <select className="w-full px-3 py-2 bg-neutral-800 rounded">
          <option>Keep original</option>
          <option>Business suit</option>
          <option>Casual wear</option>
          <option>Formal dress</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Height Adjustment</label>
        <input type="range" min="-50" max="50" defaultValue="0" className="w-full" />
      </div>
    </div>
  )
}