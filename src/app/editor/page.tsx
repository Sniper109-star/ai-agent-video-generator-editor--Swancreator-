'use client'

import { VideoEditor } from '@/components/editor/video-editor'
import { FaceEditorModal } from '@/components/editor/face-editor-modal'
import { BodyEditorModal } from '@/components/editor/body-editor-modal'
import { useEditorStore } from '@/stores/editor-store'

export default function EditorPage() {
  const { selectedTool, setTool } = useEditorStore()

  return (
    <>
      <VideoEditor />
      <FaceEditorModal
        open={selectedTool === 'face-editor'}
        onClose={() => setTool('select')}
      />
      <BodyEditorModal
        open={selectedTool === 'body-editor'}
        onClose={() => setTool('select')}
      />
    </>
  )
}