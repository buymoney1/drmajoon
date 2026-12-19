import { prisma } from '@/lib/prisma'

// سرو کردن تصاویر ذخیره‌شده در دیتابیس
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const media = await prisma.media.findUnique({
      where: { id },
      select: { data: true, mimeType: true },
    })

    if (!media || !media.data) {
      return new Response('Not found', { status: 404 })
    }

    const body = new Uint8Array(media.data)

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': media.mimeType || 'application/octet-stream',
        'Content-Length': String(body.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (error) {
    console.error('Media serve error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
