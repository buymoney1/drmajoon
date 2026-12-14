import { prisma } from '@/lib/prisma'
import NewCategoryForm from './NewCategoryForm'

export default async function NewCategoryPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, url: true, originalName: true },
  })

  return <NewCategoryForm media={media} />
}
