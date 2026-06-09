'use client'

import { useRef, useEffect } from 'react'
import { useEditorStore, VideoClip } from '@/stores/editor-store'

export function Preview() {
  const { clips, currentTime, selectedClipId } = useEditorStore()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      ctx.fillStyle = '#1a1a1a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.fillStyle = '#333'
      ctx.fillRect(50, 50, canvas.width - 100, canvas.height - 100)
      
      ctx.fillStyle = '#888'
      ctx.font = '16px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Video Preview', canvas.width / 2, canvas.height / 2)
    }

    draw()
  }, [clips, currentTime])

  return (
    <canvas
      ref={canvasRef}
      width={1280}
      height={720}
      className="w-full h-full object-contain"
    />
  )
}