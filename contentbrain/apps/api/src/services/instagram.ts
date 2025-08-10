import axios from 'axios'
import { prisma } from './prisma'

export async function maybePostToInstagram(videoUrl: string, caption: string, userId: string): Promise<boolean> {
  // Allow only if user has an active subscription
  const sub = await prisma.subscription.findUnique({ where: { userId } })
  const active = sub && ['active', 'trialing'].includes(sub.status)
  if (!active) return false

  const accessToken = process.env.META_ACCESS_TOKEN
  const igId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID
  if (!accessToken || !igId) return false

  try {
    const container = await axios.post(`https://graph.facebook.com/v18.0/${igId}/media`, null, {
      params: { video_url: videoUrl, caption, media_type: 'VIDEO', access_token: accessToken }
    })
    const containerId = container.data.id

    const publish = await axios.post(`https://graph.facebook.com/v18.0/${igId}/media_publish`, null, {
      params: { creation_id: containerId, access_token: accessToken }
    })

    return !!publish.data.id
  } catch (e) {
    console.error('Instagram publish error', e)
    return false
  }
}