import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import EditCategoryForm from './EditCategoryForm'

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [category, media] = await Promise.all([
    prisma.category.findUnique({ where: { id } }),
    prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
      select: { id: true, url: true, originalName: true },
    }),
  ])

  if (!category) notFound()

  return <EditCategoryForm category={category} media={media} />
}
