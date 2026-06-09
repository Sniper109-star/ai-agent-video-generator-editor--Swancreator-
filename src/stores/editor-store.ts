import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface VideoClip {
  id: string
  name: string
  duration: number
  startTime: number
  endTime: number
  src: string
  type: 'video' | 'image' | 'audio' | 'text'
  transformations: {
    x: number
    y: number
    scale: number
    rotation: number
    opacity: number
  }
  effects: string[]
  filters: {
    brightness: number
    contrast: number
    saturation: number
    hue: number
  }
}

export interface TextTrack {
  id: string
  content: string
  startTime: number
  duration: number
  style: {
    fontSize: number
    color: string
    fontWeight: string
    textAlign: string
  }
  position: {
    x: number
    y: number
  }
}

export interface AIAgent {
  id: string
  name: string
  description: string
  capabilities: string[]
  model: string
}

export interface EditorState {
  // Timeline
  clips: VideoClip[]
  textTracks: TextTrack[]
  duration: number
  currentTime: number
  isPlaying: boolean
  zoom: number

  // Editor tools
  selectedClipId: string | null
  selectedTool: 'select' | 'trim' | 'split' | 'crop' | 'text' | 'ai-generate' | 'face-editor' | 'body-editor'
  activePanel: 'timeline' | 'preview' | 'inspector' | 'ai-tools'

  // AI Generation
  aiAgents: AIAgent[]
  aiPrompt: string
  aiGeneratedClips: VideoClip[]

  // Export settings
  exportSettings: {
    format: 'mp4' | 'webm' | 'prores'
    resolution: '4k' | '1080p' | '720p' | '480p'
    fps: number
    quality: number
  }

// Actions
   addClip: (clip: VideoClip) => void
   removeClip: (id: string) => void
   updateClip: (id: string, updates: Partial<VideoClip>) => void
   setCurrentTime: (time: number) => void
   setPlaying: (playing: boolean) => void
   setZoom: (zoom: number) => void
   setSelectedClip: (id: string | null) => void
   setTool: (tool: EditorState['selectedTool']) => void
   setPanel: (panel: EditorState['activePanel']) => void
   setAiPrompt: (prompt: string) => void
   addAiGeneratedClip: (clip: VideoClip) => void
   updateExportSettings: (settings: Partial<EditorState['exportSettings']>) => void
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set, get) => ({
      clips: [],
      textTracks: [],
      duration: 60,
      currentTime: 0,
      isPlaying: false,
      zoom: 1,
      selectedClipId: null,
      selectedTool: 'select',
      activePanel: 'timeline',
      aiAgents: [
        {
          id: 'avatar-generator',
          name: 'Avatar Generator',
          description: 'Generate realistic AI avatars for videos',
          capabilities: ['face-generation', 'face-editing', 'expression-transfer'],
          model: 'avatar-v1'
        },
        {
          id: 'video-generator',
          name: 'Video Generator',
          description: 'Generate cinematic video content from text prompts',
          capabilities: ['text-to-video', 'style-transfer', 'motion-control'],
          model: 'video-v1'
        },
        {
          id: 'body-morph',
          name: 'Body Morph',
          description: 'Full body editing and morphing',
          capabilities: ['body-editing', 'pose-transfer', 'clothing-swap'],
          model: 'body-v1'
        }
      ],
      aiPrompt: '',
      aiGeneratedClips: [],
      exportSettings: {
        format: 'mp4',
        resolution: '1080p',
        fps: 30,
        quality: 90
      },

      addClip: (clip) => set((state) => ({
        clips: [...state.clips, clip],
        duration: Math.max(state.duration, clip.endTime)
      })),

      removeClip: (id) => set((state) => ({
        clips: state.clips.filter(c => c.id !== id),
        selectedClipId: state.selectedClipId === id ? null : state.selectedClipId
      })),

      updateClip: (id, updates) => set((state) => ({
        clips: state.clips.map(c => c.id === id ? { ...c, ...updates } : c)
      })),

      setCurrentTime: (time) => set({ currentTime: time }),
      setPlaying: (playing) => set({ isPlaying: playing }),
      setZoom: (zoom) => set({ zoom }),
setSelectedClip: (id) => set({ selectedClipId: id }),
       setTool: (tool) => set({ selectedTool: tool }),
       setPanel: (panel) => set({ activePanel: panel }),
       setAiPrompt: (prompt) => set({ aiPrompt: prompt }),
      addAiGeneratedClip: (clip) => set((state) => ({
        aiGeneratedClips: [...state.aiGeneratedClips, clip],
        clips: [...state.clips, clip]
      })),
      updateExportSettings: (settings) => set((state) => ({
        exportSettings: { ...state.exportSettings, ...settings }
      }))
    }),
    {
      name: 'ai-video-editor-storage'
    }
  )
)