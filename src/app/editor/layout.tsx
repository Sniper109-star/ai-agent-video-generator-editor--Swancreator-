import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Video Editor',
  description: 'Professional AI-powered video editor'
}

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}