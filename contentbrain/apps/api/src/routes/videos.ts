import { Router } from 'express'
import { prisma } from '../services/prisma'
import { AuthedRequest } from '../middleware/requireAuth'
import { generateScript } from '../services/gpt'
import { renderVideo } from '../services/videoRenderer'
import { uploadToDrive } from '../services/drive'
import { maybePostToInstagram } from '../services/instagram'

const router = Router()

router.get('/', async (req: AuthedRequest, res) => {
  const videos = await prisma.videoRequest.findMany({ where: { userId: req.user!.id }, orderBy: { createdAt: 'desc' } })
  res.json(videos.map(v => ({ id: v.id, title: v.title, status: v.status as any, downloadUrl: v.downloadUrl || undefined })))
})

router.post('/', async (req: AuthedRequest, res) => {
  const { title, audience, tone, platform } = req.body as { title: string; audience: string; tone: string; platform: 'instagram' | 'download' }
  if (!title) return res.status(400).json({ error: 'Missing title' })

  const created = await prisma.videoRequest.create({ data: { title, audience, tone, platform, status: 'PROCESSING', userId: req.user!.id } })

  // async pipeline without blocking response
  ;(async () => {
    try {
      const script = await generateScript({ title, audience, tone })
      const localPath = await renderVideo({ title, script })
      const { url } = await uploadToDrive(localPath, `${created.id}.mp4`)
      const updated = await prisma.videoRequest.update({ where: { id: created.id }, data: { downloadUrl: url, status: 'READY' } })
      if (platform === 'instagram') {
        const posted = await maybePostToInstagram(url, updated.title, req.user!.id)
        if (posted) {
          await prisma.videoRequest.update({ where: { id: created.id }, data: { status: 'POSTED' } })
        }
      }
    } catch (e) {
      await prisma.videoRequest.update({ where: { id: created.id }, data: { status: 'ERROR' } })
      console.error(e)
    }
  })()

  res.json({ id: created.id })
})

export default router