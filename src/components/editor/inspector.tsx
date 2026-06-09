'use client'

import { useEditorStore } from '@/stores/editor-store'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Inspector() {
  const { selectedClipId, clips, updateClip } = useEditorStore()
  const selectedClip = clips.find(c => c.id === selectedClipId)

  if (!selectedClip) {
    return (
      <div className="p-4 text-center text-neutral-500">
        <p>Select a clip to edit its properties</p>
      </div>
    )
  }

  const updateTransformations = (key: string, value: number) => {
    updateClip(selectedClip.id, {
      transformations: {
        ...selectedClip.transformations,
        [key]: value
      }
    })
  }

  const updateFilters = (key: string, value: number) => {
    updateClip(selectedClip.id, {
      filters: {
        ...selectedClip.filters,
        [key]: value
      }
    })
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="font-semibold text-lg">Inspector</h2>
      
      <Tabs defaultValue="transform" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="transform">Transform</TabsTrigger>
          <TabsTrigger value="filters">Filters</TabsTrigger>
          <TabsTrigger value="effects">Effects</TabsTrigger>
        </TabsList>
        
        <TabsContent value="transform" className="space-y-4 mt-4">
          <div>
            <label className="text-sm font-medium block mb-2">Position X</label>
            <Slider
              value={[selectedClip.transformations.x]}
              min={-1000}
              max={1000}
              step={1}
              onValueChange={([v]) => updateTransformations('x', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Position Y</label>
            <Slider
              value={[selectedClip.transformations.y]}
              min={-1000}
              max={1000}
              step={1}
              onValueChange={([v]) => updateTransformations('y', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Scale</label>
            <Slider
              value={[selectedClip.transformations.scale]}
              min={0}
              max={200}
              step={1}
              onValueChange={([v]) => updateTransformations('scale', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Rotation</label>
            <Slider
              value={[selectedClip.transformations.rotation]}
              min={0}
              max={360}
              step={1}
              onValueChange={([v]) => updateTransformations('rotation', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Opacity</label>
            <Slider
              value={[selectedClip.transformations.opacity]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => updateTransformations('opacity', v)}
            />
          </div>
        </TabsContent>
        
        <TabsContent value="filters" className="space-y-4 mt-4">
          <div>
            <label className="text-sm font-medium block mb-2">Brightness</label>
            <Slider
              value={[selectedClip.filters.brightness]}
              min={-100}
              max={100}
              step={1}
              onValueChange={([v]) => updateFilters('brightness', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Contrast</label>
            <Slider
              value={[selectedClip.filters.contrast]}
              min={-100}
              max={100}
              step={1}
              onValueChange={([v]) => updateFilters('contrast', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Saturation</label>
            <Slider
              value={[selectedClip.filters.saturation]}
              min={-100}
              max={100}
              step={1}
              onValueChange={([v]) => updateFilters('saturation', v)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Hue</label>
            <Slider
              value={[selectedClip.filters.hue]}
              min={0}
              max={360}
              step={1}
              onValueChange={([v]) => updateFilters('hue', v)}
            />
          </div>
        </TabsContent>
        
        <TabsContent value="effects" className="space-y-4 mt-4">
          <div className="space-y-2">
            {['blur', 'sharpen', 'glow', 'vignette', 'chroma-key'].map(effect => (
              <label key={effect} className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm capitalize">{effect.replace('-', ' ')}</span>
              </label>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}