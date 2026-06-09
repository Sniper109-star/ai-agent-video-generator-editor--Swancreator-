'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SliderProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value?: number[]
  onValueChange?: (value: number[]) => void
}

export function Slider({ className, value, onValueChange, ...props }: SliderProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value)
    onValueChange?.([val])
  }

  return (
    <input
      type="range"
      className={cn(
        'w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer',
        className
      )}
      value={value?.[0] ?? 0}
      onChange={handleChange}
      {...props}
    />
  )
}