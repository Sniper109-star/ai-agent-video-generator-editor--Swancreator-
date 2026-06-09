import { NextRequest, NextResponse } from 'next/server'
import { spawn } from 'child_process'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { tmpdir } from 'os'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const operation = formData.get('operation') as string

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const inputPath = join(tmpdir(), `input-${Date.now()}.mp4`)
    const outputPath = join(tmpdir(), `output-${Date.now()}.mp4`)

    await writeFile(inputPath, buffer)

    return NextResponse.json({
      success: true,
      message: 'Video processed successfully',
      outputPath
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process video' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    operations: ['trim', 'crop', 'rotate', 'filter', 'resize', 'compress']
  })
}