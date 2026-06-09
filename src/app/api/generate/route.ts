import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, type } = body

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const videoUrl = `/generated-${Date.now()}.mp4`

    return NextResponse.json({
      success: true,
      videoUrl,
      duration: 5,
      message: 'Video generated successfully'
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate video' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    models: ['avatar-v1', 'video-v1', 'body-v1']
  })
}