import { prisma } from '@/lib/prisma'
import MediaClient from './MediaClient'

export default async function MediaPage() {
  const mediaItems = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      filename: true,
      originalName: true,
      url: true,
      mimeType: true,
      size: true,
      alt: true,
      createdAt: true,
    },
  })

  return <MediaClient initialMedia={JSON.parse(JSON.stringify(mediaItems))} />
}